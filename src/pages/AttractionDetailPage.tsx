import { Link, useParams } from 'react-router'
import { AttractionCard } from '../components/AttractionCard'
import { PageMeta } from '../components/PageMeta'
import { attractions, getAttractionBySlug } from '../data/attractions'
import { NotFoundPage } from './NotFoundPage'

const notice = '票价、开放时间及预约政策可能调整，请在出行前以景区官方最新公告为准。'

export function AttractionDetailPage() {
  const { slug } = useParams()
  const attraction = getAttractionBySlug(slug)
  if (!attraction) return <NotFoundPage />
  const related = attraction.relatedSlugs.map(getAttractionBySlug).filter((item) => item !== undefined)

  return (
    <>
      <PageMeta title={`${attraction.name}旅行攻略｜最佳时间、交通与游览路线`} description={attraction.summary} />
      <article className="detail-page">
        <header className="detail-hero">
          <img src={attraction.coverImage.src} alt={attraction.coverImage.alt} width="1600" height="900" />
          <div className="detail-overlay"/>
          <div className="detail-heading">
            <Link to="/attractions" className="back-link">← 返回全部攻略</Link>
            <p className="eyebrow">{attraction.region} · {attraction.city} / {attraction.type}</p>
            <h1>{attraction.name}</h1>
            <p>{attraction.summary}</p>
            <dl><div><dt>最佳季节</dt><dd>{attraction.bestSeasons.join(' / ')}</dd></div><div><dt>建议时长</dt><dd>{attraction.recommendedDuration}</dd></div><div><dt>攻略更新</dt><dd>{attraction.updatedAt}</dd></div></dl>
          </div>
          {attraction.coverImage.sourceUrl
            ? <a className="image-credit" href={attraction.coverImage.sourceUrl} target="_blank" rel="noreferrer">摄影：{attraction.coverImage.credit} ↗</a>
            : <span className="image-credit">摄影：{attraction.coverImage.credit}</span>}
        </header>

        <div className="detail-layout section-shell">
          <aside className="detail-toc"><p className="eyebrow">本页路书</p><nav aria-label="页内目录"><a href="#overview">景点印象</a><a href="#practical">行前信息</a><a href="#route">游览路线</a><a href="#stay">食宿与预算</a><a href="#tips">注意事项</a></nav><div className="toc-stamp">行<br/>路</div></aside>
          <div className="detail-content">
            <section id="overview" className="content-section"><p className="section-number">壹 · OVERVIEW</p><h2>景点印象</h2>{attraction.description.map((paragraph) => <p className="lead-paragraph" key={paragraph}>{paragraph}</p>)}<div className="highlight-grid">{attraction.highlights.map((item, index) => <div key={item}><span>{String(index + 1).padStart(2, '0')}</span><p>{item}</p></div>)}</div></section>

            <section id="practical" className="content-section"><p className="section-number">贰 · BEFORE YOU GO</p><h2>出发前，把这些装进行囊</h2><div className="practical-grid"><InfoBlock icon="⌖" title="地址与抵达" items={[attraction.address, ...attraction.transportation]} /><InfoBlock icon="◷" title="开放时间" items={attraction.openingHours} /><InfoBlock icon="券" title="门票预约" items={attraction.ticketInfo} /><InfoBlock icon="季" title="适合季节" items={[...attraction.bestSeasons, `建议安排 ${attraction.recommendedDuration}`]} /></div><div className="notice"><span>!</span><p>{notice}<small>本页信息核对于 {attraction.updatedAt}</small></p></div></section>

            <section id="route" className="content-section"><p className="section-number">叁 · WALK THE ROUTE</p><h2>沿这条路线，慢慢走</h2>{attraction.routes.map((route) => <div className="travel-route" key={route.title}><div className="route-title"><h3>{route.title}</h3><span>{route.duration}</span></div><ol>{route.stops.map((stop) => <li key={stop.name}><div><strong>{stop.name}</strong>{stop.duration && <span>{stop.duration}</span>}</div><p>{stop.description}</p></li>)}</ol></div>)}</section>

            <section id="stay" className="content-section"><p className="section-number">肆 · EAT & STAY</p><h2>吃住有着落，旅程才松弛</h2><div className="two-column-notes"><div><h3>当地味道</h3><div className="tag-cloud">{attraction.foods.map((item) => <span key={item}>{item}</span>)}</div></div><div><h3>住在哪里</h3><ul>{attraction.accommodation.map((item) => <li key={item}>{item}</li>)}</ul></div></div><div className="budget-board"><div><p className="eyebrow">单人参考预算</p><h3>把钱花在风景里</h3><p>不含往返目的地的大交通，按普通自由行标准估算。</p></div><div className="budget-items">{attraction.budget.map((item) => <div key={item.category}><span>{item.category}</span><strong>{item.range}</strong>{item.note && <small>{item.note}</small>}</div>)}</div></div></section>

            <section id="tips" className="content-section"><p className="section-number">伍 · FIELD NOTES</p><h2>在路上，多留意一点</h2><ul className="tips-list">{attraction.tips.map((tip, index) => <li key={tip}><span>{String(index + 1).padStart(2, '0')}</span><p>{tip}</p></li>)}</ul></section>
          </div>
        </div>
      </article>

      <section className="related-section"><div className="section-shell"><div className="section-heading"><div><p className="eyebrow">顺路再看 · KEEP GOING</p><h2>下一页山河</h2></div><Link className="text-link" to="/attractions">查看全部攻略 ↗</Link></div><div className="cards-grid related-grid">{related.map((item) => <AttractionCard key={item.slug} attraction={item} />)}</div></div></section>
    </>
  )
}

function InfoBlock({ icon, title, items }: { icon: string; title: string; items: string[] }) {
  return <section className="info-block"><span className="info-icon" aria-hidden="true">{icon}</span><h3>{title}</h3><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></section>
}
