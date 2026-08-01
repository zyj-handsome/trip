import { Link } from 'react-router'
import { PageMeta } from '../components/PageMeta'

export function NotFoundPage() {
  return <section className="not-found"><PageMeta title="页面未找到｜山河入册" description="这条旅行路线不存在。"/><div className="not-found-number">404</div><p className="eyebrow">ROUTE NOT FOUND</p><h1>这条路，暂时没有写进册中。</h1><p>地址可能有误，或者这处目的地还在等待我们整理。</p><div><Link className="button primary" to="/">返回首页</Link><Link className="button ghost" to="/attractions">浏览全部景点</Link></div></section>
}
