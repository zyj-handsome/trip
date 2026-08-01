import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'

function ScrollManager() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
    document.getElementById('main-content')?.focus({ preventScroll: true })
  }, [pathname])
  return null
}

export function AppLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [showTop, setShowTop] = useState(false)
  const location = useLocation()

  useEffect(() => setMenuOpen(false), [location.pathname])
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > window.innerHeight * 0.8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <a className="skip-link" href="#main-content">跳到主要内容</a>
      <header className="site-header">
        <div className="nav-shell">
          <Link className="brand" to="/" aria-label="山河入册首页">
            <span className="brand-mark" aria-hidden="true">山</span>
            <span><strong>山河入册</strong><small>TRAVEL NOTES · CHINA</small></span>
          </Link>
          <button className="menu-button" type="button" aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => setMenuOpen((value) => !value)}>
            <span className="sr-only">{menuOpen ? '收起导航' : '展开导航'}</span>
            <span/><span/><span/>
          </button>
          <nav id="main-nav" className={menuOpen ? 'main-nav open' : 'main-nav'} aria-label="主导航">
            <NavLink to="/" end>首页</NavLink>
            <NavLink to="/attractions">景点攻略</NavLink>
            <a href="/#travel-map">山河路线</a>
          </nav>
        </div>
      </header>
      <ScrollManager />
      <main id="main-content" tabIndex={-1}><Outlet /></main>
      <footer className="site-footer">
        <div className="footer-grid">
          <div><span className="footer-seal">游</span><h2>把辽阔，读成一页页路书。</h2></div>
          <div><p className="footer-label">快速抵达</p><Link to="/">首页</Link><Link to="/attractions">全部攻略</Link></div>
          <div><p className="footer-label">出行提示</p><p>本站为旅行信息展示网站。票价、开放时间及预约政策可能调整，出行前请以景区官方最新公告为准。</p></div>
        </div>
        <div className="footer-bottom"><span>© 2026 山河入册</span><span>内容核对日期：2026-08-01</span></div>
      </footer>
      {showTop && <button type="button" className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="返回顶部">↑</button>}
    </>
  )
}
