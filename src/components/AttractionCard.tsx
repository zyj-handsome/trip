import { Link } from 'react-router'
import type { Attraction } from '../data/attractions'

export function AttractionCard({ attraction, index }: { attraction: Attraction; index?: number }) {
  return (
    <article className="attraction-card">
      <Link className="card-image" to={`/attractions/${attraction.slug}`} aria-label={`查看${attraction.name}攻略`}>
        <img src={attraction.coverImage.src} alt={attraction.coverImage.alt} loading="lazy" width="800" height="600" />
        {typeof index === 'number' && <span className="card-index">{String(index + 1).padStart(2, '0')}</span>}
      </Link>
      <div className="card-body">
        <div className="card-meta"><span>{attraction.region} · {attraction.city}</span><span>{attraction.type}</span></div>
        <h3><Link to={`/attractions/${attraction.slug}`}>{attraction.name}</Link></h3>
        <p>{attraction.summary}</p>
        <div className="card-facts"><span>宜 {attraction.bestSeasons.join(' / ')}</span><span>{attraction.recommendedDuration}</span></div>
        <Link className="text-link" to={`/attractions/${attraction.slug}`}>展开攻略 <span aria-hidden="true">↗</span></Link>
      </div>
    </article>
  )
}
