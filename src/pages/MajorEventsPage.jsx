import { Link } from 'react-router-dom'
import EventCard from '../components/EventCard.jsx'
import { majorEvents } from '../data/majorEvents.js'

function MajorEventsPage() {
  const narrativeParagraphCount = majorEvents.reduce(
    (count, event) => count + event.retelling.length,
    0,
  )

  return (
    <>
      <section className="hero">
        <article className="hero__intro">
          <span className="hero-panel__eyebrow">Major Events</span>
          <h1 className="hero__title">把《剑来》的大事件，整理成可检索的长篇事件志。</h1>
          <p className="hero__lead">
            这一模块不走“几句话概括剧情”的路线，而是把关键事件拆成背景、引爆点、
            核心冲突、推进链条、后续影响与叙事意义六个层次来写。当前先做核心事件的首版详述，
            每篇都采用原创复述，不直接塞入大段原文摘录。
          </p>
          <div className="hero__actions">
            <a className="button-link" href="#event-archive">
              进入事件总览
            </a>
            <Link className="ghost-link" to="/">
              返回人物总览
            </Link>
          </div>
        </article>

        <aside className="hero-panel">
          <span className="hero-panel__eyebrow">Module Notes</span>
          <ul className="hero-panel__list">
            <li className="hero-panel__item">
              <span className="hero-panel__label">当前写法</span>
              <span>每个事件先给出一版完整可读的长篇复述，后续可以继续扩成更厚的事件档案。</span>
            </li>
            <li className="hero-panel__item">
              <span className="hero-panel__label">阅读方式</span>
              <span>先看总览卡片判断事件位置，再进详情页看完整讲述、关键节点与后续影响。</span>
            </li>
            <li className="hero-panel__item">
              <span className="hero-panel__label">内容边界</span>
              <span>以下内容均为基于原著的原创复述，适合继续扩写，但不直接替代原书正文。</span>
            </li>
          </ul>
        </aside>
      </section>

      <section className="hero-stats" aria-label="大事件模块统计">
        <article className="stat-card">
          <strong className="stat-card__value">{majorEvents.length}</strong>
          <span className="stat-card__label">首批已收录事件</span>
        </article>
        <article className="stat-card">
          <strong className="stat-card__value">{narrativeParagraphCount}</strong>
          <span className="stat-card__label">首版长篇讲述段落</span>
        </article>
        <article className="stat-card">
          <strong className="stat-card__value">事件志</strong>
          <span className="stat-card__label">当前模块形态</span>
        </article>
      </section>

      <section className="section" id="event-archive">
        <div className="section__header">
          <div>
            <div className="section__eyebrow">Event Archive</div>
            <h2 className="section__title">首批核心事件</h2>
          </div>
          <p className="section__lead">
            先从《剑来》里最能改写人物命运和天下格局的节点开始。
          </p>
        </div>

        <div className="archive-grid archive-grid--cards">
          {majorEvents.map((event) => (
            <EventCard key={event.slug} event={event} />
          ))}
        </div>
      </section>
    </>
  )
}

export default MajorEventsPage
