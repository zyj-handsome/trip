import { Component, type ErrorInfo, type ReactNode } from 'react'
import { Route, Routes } from 'react-router'
import { AppLayout } from './components/AppLayout'
import { HomePage } from './pages/HomePage'
import { AttractionListPage } from './pages/AttractionListPage'
import { AttractionDetailPage } from './pages/AttractionDetailPage'
import { NotFoundPage } from './pages/NotFoundPage'

class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch(error: Error, info: ErrorInfo) { console.error(error, info) }
  render() {
    if (this.state.failed) {
      return <main className="fatal-error"><p className="eyebrow">页面暂时迷路了</p><h1>这段旅程需要重新出发</h1><p>刷新页面，或返回首页继续浏览。</p><a className="button primary" href="/">返回首页</a></main>
    }
    return this.props.children
  }
}

export default function App() {
  return (
    <ErrorBoundary>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/attractions" element={<AttractionListPage />} />
          <Route path="/attractions/:slug" element={<AttractionDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </ErrorBoundary>
  )
}
