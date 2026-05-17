import { Link, useParams } from 'react-router-dom'
import { majorEventMap } from '../data/majorEvents.js'

function EventPage() {
  const { slug } = useParams()
  const event = majorEventMap.get(slug)

  if (!event) {
    return (
      <section className="empty-state">
        <h1 className="empty-state__title">事件档案不存在</h1>
        <p className="empty-state__text">这个事件还没有录入，或者链接地址不正确。</p>
        <Link className="button-link" to="/major-events">
          返回事件总览
        </Link>
      </section>
    )
  }

  const archiveEntries = [
    { label: '事件定位', value: event.stage },
    { label: '主要舞台', value: event.locations },
    { label: '涉及卷段', value: event.scope },
    { label: '呈现方式', value: event.framing },
  ]

  return (
    <>
      <section className="detail-hero">
        <div className="detail-hero__header">
          <div className="detail-hero__stack">
            <span className="detail-hero__eyebrow">Event Chronicle</span>
            <h1 className="detail-hero__title">{event.name}</h1>
            <span className="detail-hero__subtitle">{event.title}</span>
            <p className="detail-hero__summary">{event.summary}</p>
          </div>
          <Link className="ghost-link" to="/major-events">
            返回事件总览
          </Link>
        </div>

        <div className="detail-meta">
          <article className="detail-meta__card">
            <span className="hero-panel__label">事件阶段</span>
            <div>{event.stage}</div>
          </article>
          <article className="detail-meta__card">
            <span className="hero-panel__label">涉及卷段</span>
            <div>{event.scope}</div>
          </article>
          <article className="detail-meta__card">
            <span className="hero-panel__label">主要场域</span>
            <div>{event.locations}</div>
          </article>
          <article className="detail-meta__card">
            <span className="hero-panel__label">写作方式</span>
            <div>原创复述版</div>
          </article>
        </div>
      </section>

      <section className="detail-grid">
        <article className="detail-grid__panel">
          <div className="event-note">
            当前页面采用“基于原著的原创长篇复述”方式整理事件，不包含可替代原书的大段摘录。
          </div>

          <h2>事件讲述</h2>
          <div className="detail-prose event-prose">
            {event.retelling.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <h3>关键节点</h3>
          <ul className="timeline">
            {event.timeline.map((item) => (
              <li key={item.label} className="timeline__item">
                <span className="timeline__label">{item.label}</span>
                <span className="timeline__detail">{item.detail}</span>
              </li>
            ))}
          </ul>
        </article>

        <aside className="detail-grid__panel">
          <h2>事件档案</h2>
          <ul className="detail-list">
            {archiveEntries.map((entry) => (
              <li key={entry.label} className="detail-list__item">
                <span className="detail-list__label">{entry.label}</span>
                <span className="detail-list__value">{entry.value}</span>
              </li>
            ))}
          </ul>

          <h3>核心人物</h3>
          <div className="tag-row">
            {event.cast.map((name) => (
              <span key={name}>{name}</span>
            ))}
          </div>

          <h3>后续影响</h3>
          <ul className="detail-list">
            {event.aftermath.map((item) => (
              <li key={item} className="detail-list__item">
                <span className="detail-list__value">{item}</span>
              </li>
            ))}
          </ul>

          <h3>关键词</h3>
          <div className="tag-row">
            {event.keywords.map((keyword) => (
              <span key={keyword}>{keyword}</span>
            ))}
          </div>
        </aside>
      </section>
    </>
  )
}

export default EventPage
