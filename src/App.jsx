import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import CharacterPage from './pages/CharacterPage.jsx'
import EventPage from './pages/EventPage.jsx'
import HomePage from './pages/HomePage.jsx'
import KnowledgePage from './pages/KnowledgePage.jsx'
import MajorEventsPage from './pages/MajorEventsPage.jsx'

const ChapterIndexPage = lazy(() => import('./pages/ChapterIndexPage.jsx'))
const CombatDatabasePage = lazy(() => import('./pages/CombatDatabasePage.jsx'))
const FactionsPage = lazy(() => import('./pages/FactionsPage.jsx'))
const GeographyPage = lazy(() => import('./pages/GeographyPage.jsx'))
const KeyQuotesPage = lazy(() => import('./pages/KeyQuotesPage.jsx'))
const ObjectsPage = lazy(() => import('./pages/ObjectsPage.jsx'))
const RelationGraphPage = lazy(() => import('./pages/RelationGraphPage.jsx'))
const SearchPage = lazy(() => import('./pages/SearchPage.jsx'))
const TimelinePage = lazy(() => import('./pages/TimelinePage.jsx'))

function App() {
  return (
    <Layout>
      <Suspense
        fallback={
          <section className="empty-state">
            <h1 className="empty-state__title">正在加载资料</h1>
            <p className="empty-state__text">章节、势力和关系图谱按需打开，第一次进入会稍等一下。</p>
          </section>
        }
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/knowledge" element={<KnowledgePage />} />
          <Route path="/key-quotes" element={<KeyQuotesPage />} />
          <Route path="/chapters" element={<ChapterIndexPage />} />
          <Route path="/combat-database" element={<CombatDatabasePage />} />
          <Route path="/factions" element={<FactionsPage />} />
          <Route path="/relations" element={<RelationGraphPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/geography" element={<GeographyPage />} />
          <Route path="/timeline" element={<TimelinePage />} />
          <Route path="/objects" element={<ObjectsPage />} />
          <Route path="/major-events" element={<MajorEventsPage />} />
          <Route path="/characters/:slug" element={<CharacterPage />} />
          <Route path="/events/:slug" element={<EventPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </Layout>
  )
}

export default App
