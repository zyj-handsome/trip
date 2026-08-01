import { Link } from 'react-router'
import { AttractionCard } from '../components/AttractionCard'
import { PageMeta } from '../components/PageMeta'
import { attractions, attractionTypes } from '../data/attractions'

const typeDescriptions: Record<string, string> = {
  历史人文: '从宫城、关隘与考古现场，靠近时间留下的纹理。',
  山岳风光: '沿峰林与云海向上，在步履之间重获辽阔。',
  湖泊园林: '把速度交给水岸，读一座城最舒展的呼吸。',
  湖泊森林: '在海子与彩林间，让颜色成为旅程的线索。',
  山水风光: '顺水进入喀斯特峰林，观看流动的中国画。',
  海滨度假: '放慢到潮汐的节奏，留时间给日光与海风。',
}

export function HomePage() {
  const featured = attractions.filter((item) => item.featured).slice(0, 6)
  return (
    <>
      <PageMeta title="山河入册｜中国十大热门景点旅行攻略" description="从故宫到亚龙湾，用十份完整攻略规划下一次中国旅行。" />
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">十处山河 · 十种抵达</p>
          <h1>中国很大，<br/><em>从这一页出发。</em></h1>
          <p className="hero-lead">我们把十处代表性目的地写成可执行的路书：什么时候去、怎么走、住哪里、要花多少，一页看明白。</p>
          <div className="hero-actions"><Link className="button primary" to="/attractions">探索热门景点</Link><a className="button ghost" href="#travel-map">沿山河看一圈</a></div>
          <div className="hero-note"><span>10</span><p>处代表性景点<br/>覆盖中国 6 大区域</p></div>
        </div>
        <div className="hero-art" aria-label="中国山河旅行主题插画">
          <div className="sun-disc" />
          <div className="hero-mountain back"/><div className="hero-mountain mid"/><div className="hero-mountain front"/>
          <div className="hero-river"/>
          <div className="hero-stamp">山河<br/>入册</div>
          <p>在路上<br/>重新认识辽阔</p>
        </div>
      </section>

      <section className="marquee" aria-label="景点列表滚动展示"><div>{attractions.map((item) => <span key={item.slug}>{item.name}<i>◆</i></span>)}</div></section>

      <section className="section-shell intro-section">
        <div className="section-heading"><div><p className="eyebrow">本季精选 · EDITOR'S ROUTE</p><h2>先从六处经典开始</h2></div><p>不追逐即时榜单，我们在历史、山水与地域之间做了平衡。每一处，都值得慢下来读。</p></div>
        <div className="cards-grid featured-grid">{featured.map((item, index) => <AttractionCard key={item.slug} attraction={item} index={index} />)}</div>
        <div className="center-action"><Link className="button outlined" to="/attractions">查看全部 10 份攻略 <span aria-hidden="true">→</span></Link></div>
      </section>

      <section className="route-section" id="travel-map">
        <div className="section-shell">
          <div className="section-heading light"><div><p className="eyebrow">山河路线 · ACROSS CHINA</p><h2>一张横跨中国的旅行折页</h2></div><p>从华北宫城到华南海岸，十个坐标连成一条可以自由折叠的路线。</p></div>
          <div className="route-scroll" tabIndex={0} aria-label="十大景点路线图">
            <div className="route-line"/>
            {attractions.map((item, index) => <Link key={item.slug} className={`route-stop ${index % 2 ? 'low' : 'high'}`} to={`/attractions/${item.slug}`}><span>{String(index + 1).padStart(2, '0')}</span><strong>{item.name}</strong><small>{item.region} · {item.city}</small></Link>)}
          </div>
        </div>
      </section>

      <section className="section-shell types-section">
        <div className="section-heading"><div><p className="eyebrow">按心情出发 · TRAVEL BY MOOD</p><h2>今天想看怎样的风景？</h2></div></div>
        <div className="type-list">{attractionTypes.map((type, index) => <Link key={type} to={`/attractions?type=${encodeURIComponent(type)}`}><span>{String(index + 1).padStart(2, '0')}</span><div><h3>{type}</h3><p>{typeDescriptions[type]}</p></div><b aria-hidden="true">↗</b></Link>)}</div>
      </section>

      <section className="closing-cta"><div><p className="eyebrow">下一站，由你落笔</p><h2>不必一次走遍中国。<br/>先选一个方向。</h2><Link className="button paper" to="/attractions">打开全部攻略</Link></div></section>
    </>
  )
}
