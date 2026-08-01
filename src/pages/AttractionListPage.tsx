import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'
import { AttractionCard } from '../components/AttractionCard'
import { PageMeta } from '../components/PageMeta'
import { attractionTypes, filterAttractions, regions } from '../data/attractions'

export function AttractionListPage() {
  const [params] = useSearchParams()
  const [query, setQuery] = useState('')
  const [region, setRegion] = useState('')
  const [type, setType] = useState(params.get('type') ?? '')
  const results = useMemo(() => filterAttractions({ query, region, type }), [query, region, type])
  const active = Boolean(query.trim() || region || type)
  const reset = () => { setQuery(''); setRegion(''); setType('') }

  return (
    <>
      <PageMeta title="全部景点攻略｜山河入册" description="搜索和筛选中国十大代表性热门景点，查看交通、路线、预算和注意事项。" />
      <section className="page-banner list-banner"><div><p className="eyebrow">DESTINATIONS · 目的地</p><h1>十处山河，<br/>等你逐一打开。</h1></div><p>按名字、地区或风景类型寻找下一站。每份攻略都包含实际可用的路线、食宿与预算信息。</p></section>
      <section className="section-shell list-section">
        <div className="filter-panel">
          <label className="search-field"><span>搜索目的地</span><div><span aria-hidden="true">⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="试试“北京”“云海”“亲子”" /></div></label>
          <label><span>地区</span><select value={region} onChange={(event) => setRegion(event.target.value)}><option value="">全部地区</option>{regions.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label><span>风景类型</span><select value={type} onChange={(event) => setType(event.target.value)}><option value="">全部类型</option>{attractionTypes.map((item) => <option key={item}>{item}</option>)}</select></label>
          <button type="button" className="reset-button" onClick={reset} disabled={!active}>重置筛选</button>
        </div>
        <div className="results-bar" aria-live="polite"><p>找到 <strong>{results.length}</strong> 处目的地</p>{active && <div>{query.trim() && <span>“{query.trim()}”</span>}{region && <span>{region}</span>}{type && <span>{type}</span>}</div>}</div>
        {results.length ? <div className="cards-grid">{results.map((item, index) => <AttractionCard key={item.slug} attraction={item} index={index} />)}</div> : <div className="empty-state"><span>○</span><p className="eyebrow">没有找到匹配路线</p><h2>换一组关键词，再看看山河。</h2><p>尝试减少筛选条件，或返回全部十处目的地。</p><button className="button primary" type="button" onClick={reset}>重置全部条件</button></div>}
      </section>
    </>
  )
}
