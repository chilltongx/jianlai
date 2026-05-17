import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

function Layout({ children }) {
  const location = useLocation()
  const navigate = useNavigate()
  const [siteSearch, setSiteSearch] = useState('')

  useEffect(() => {
    if (location.hash) return

    const root = document.documentElement
    const previousScrollBehavior = root.style.scrollBehavior
    root.style.scrollBehavior = 'auto'
    window.scrollTo({ top: 0, left: 0 })
    root.style.scrollBehavior = previousScrollBehavior
  }, [location.pathname, location.search, location.hash])

  const isHome = location.pathname === '/'
  const isMajorEvents =
    location.pathname.startsWith('/major-events') || location.pathname.startsWith('/events/')
  const isCombatDatabase = location.pathname.startsWith('/combat-database')
  const isKnowledge = location.pathname.startsWith('/knowledge')
  const isKeyQuotes = location.pathname.startsWith('/key-quotes')
  const isChapters = location.pathname.startsWith('/chapters')
  const isFactions = location.pathname.startsWith('/factions')
  const isRelations = location.pathname.startsWith('/relations')
  const isGeography = location.pathname.startsWith('/geography')
  const isTimeline = location.pathname.startsWith('/timeline')
  const isObjects = location.pathname.startsWith('/objects')
  const handleSiteSearch = (event) => {
    event.preventDefault()
    const query = siteSearch.trim()
    navigate(query ? `/search?q=${encodeURIComponent(query)}` : '/search')
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="site-header__inner">
          <Link className="site-brand" to="/">
            <span className="site-brand__eyebrow">Jianlai Archive</span>
            <strong className="site-brand__title">剑来人物志</strong>
          </Link>
          <form className="site-search" role="search" onSubmit={handleSiteSearch}>
            <input
              aria-label="全站搜索"
              type="search"
              placeholder="搜索全站"
              value={siteSearch}
              onChange={(event) => setSiteSearch(event.target.value)}
            />
          </form>
          <nav className="site-nav" aria-label="主导航">
            <Link
              className={`site-nav__link ${isHome ? 'site-nav__link--active' : ''}`.trim()}
              to="/"
            >
              人物总览
            </Link>
            <Link
              className={`site-nav__link ${isChapters ? 'site-nav__link--active' : ''}`.trim()}
              to="/chapters"
            >
              章节索引
            </Link>
            <Link
              className={`site-nav__link ${isFactions ? 'site-nav__link--active' : ''}`.trim()}
              to="/factions"
            >
              势力档案
            </Link>
            <Link
              className={`site-nav__link ${isRelations ? 'site-nav__link--active' : ''}`.trim()}
              to="/relations"
            >
              关系图谱
            </Link>
            <Link
              className={`site-nav__link ${isGeography ? 'site-nav__link--active' : ''}`.trim()}
              to="/geography"
            >
              地理志
            </Link>
            <Link
              className={`site-nav__link ${isTimeline ? 'site-nav__link--active' : ''}`.trim()}
              to="/timeline"
            >
              时间线
            </Link>
            <Link
              className={`site-nav__link ${isObjects ? 'site-nav__link--active' : ''}`.trim()}
              to="/objects"
            >
              名物志
            </Link>
            <Link
              className={`site-nav__link ${isMajorEvents ? 'site-nav__link--active' : ''}`.trim()}
              to="/major-events"
            >
              大事件
            </Link>
            <Link
              className={`site-nav__link ${isCombatDatabase ? 'site-nav__link--active' : ''}`.trim()}
              to="/combat-database"
            >
              境界战力
            </Link>
            <Link
              className={`site-nav__link ${isKnowledge ? 'site-nav__link--active' : ''}`.trim()}
              to="/knowledge"
            >
              小知识
            </Link>
            <Link
              className={`site-nav__link ${isKeyQuotes ? 'site-nav__link--active' : ''}`.trim()}
              to="/key-quotes"
            >
              关键语录
            </Link>
          </nav>
        </div>
      </header>

      <main className="site-main">{children}</main>
    </div>
  )
}

export default Layout
