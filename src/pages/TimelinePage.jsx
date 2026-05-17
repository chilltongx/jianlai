import { useState } from 'react'
import { Link } from 'react-router-dom'
import { characterMap } from '../data/characters.js'
import { majorEventMap } from '../data/majorEvents.js'
import { timelinePhaseOrder, timelineRecords } from '../data/timelineRecords.js'

const allPhasesLabel = '全部阶段'

function TimelinePage() {
  const [keyword, setKeyword] = useState('')
  const [activePhase, setActivePhase] = useState(allPhasesLabel)
  const trimmedKeyword = keyword.trim().toLowerCase()

  const visibleRecords = timelineRecords.filter((record) => {
    const matchesPhase = activePhase === allPhasesLabel || record.phase === activePhase
    const searchText = [record.title, record.phase, record.marker, record.summary, ...record.tags]
      .join(' ')
      .toLowerCase()

    return matchesPhase && searchText.includes(trimmedKeyword)
  })

  const relatedCharacterCount = new Set(timelineRecords.flatMap((record) => record.relatedCharacters)).size
  const relatedEventCount = new Set(timelineRecords.flatMap((record) => record.relatedEvents)).size

  return (
    <>
      <section className="detail-hero">
        <div className="detail-hero__header">
          <div className="detail-hero__stack">
            <span className="detail-hero__eyebrow">Chronology</span>
            <h1 className="detail-hero__title">时间线</h1>
            <p className="detail-hero__summary">
              把人物成长、事件转折和天下大势按阶段串起来。它不是严格编年表，而是方便读者抓住“故事为什么走到这里”的脉络图。
            </p>
          </div>
          <Link className="ghost-link" to="/">
            返回首页
          </Link>
        </div>

        <div className="detail-meta">
          <article className="detail-meta__card">
            <span className="hero-panel__label">时间节点</span>
            <div>{timelineRecords.length}</div>
          </article>
          <article className="detail-meta__card">
            <span className="hero-panel__label">阶段分组</span>
            <div>{timelinePhaseOrder.length}</div>
          </article>
          <article className="detail-meta__card">
            <span className="hero-panel__label">关联人物</span>
            <div>{relatedCharacterCount}</div>
          </article>
          <article className="detail-meta__card">
            <span className="hero-panel__label">关联事件</span>
            <div>{relatedEventCount}</div>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="section__header">
          <div>
            <div className="section__eyebrow">Search</div>
            <h2 className="section__title">按阶段、事件或人物线索检索</h2>
          </div>
          <p className="section__lead">时间线先做主干，后面可以继续把每个人的生平节点接进来。</p>
        </div>

        <div className="search-panel">
          <input
            className="search-panel__input"
            type="search"
            placeholder="搜索：小镇 / 书简湖 / 隐官 / 正阳山"
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
          />

          <div className="filter-row" role="toolbar" aria-label="时间阶段筛选">
            {[allPhasesLabel, ...timelinePhaseOrder].map((phase) => (
              <button
                key={phase}
                className={`filter-chip ${activePhase === phase ? 'filter-chip--active' : ''}`.trim()}
                type="button"
                onClick={() => setActivePhase(phase)}
              >
                {phase}
              </button>
            ))}
          </div>
        </div>
      </section>

      {visibleRecords.length > 0 ? (
        <section className="timeline-board" aria-label="主线时间线">
          {visibleRecords.map((record) => (
            <article key={record.slug} className="timeline-record">
              <div className="timeline-record__marker">
                <span>{String(record.order).padStart(2, '0')}</span>
              </div>
              <div className="timeline-record__body">
                <div className="timeline-record__header">
                  <div>
                    <span className="tag">{record.phase}</span>
                    <h2>{record.title}</h2>
                    <small>{record.marker}</small>
                  </div>
                </div>

                <p>{record.summary}</p>

                <div className="tag-row">
                  {record.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <div className="timeline-record__links">
                  <div className="lore-link-block">
                    <span className="hero-panel__label">关联人物</span>
                    <div className="lore-link-row">
                      {record.relatedCharacters.map((slug) => {
                        const character = characterMap.get(slug)
                        return character ? (
                          <Link key={slug} to={`/characters/${slug}`}>
                            {character.name}
                          </Link>
                        ) : null
                      })}
                    </div>
                  </div>

                  {record.relatedEvents.length ? (
                    <div className="lore-link-block">
                      <span className="hero-panel__label">关联事件</span>
                      <div className="lore-link-row">
                        {record.relatedEvents.map((slug) => {
                          const event = majorEventMap.get(slug)
                          return event ? (
                            <Link key={slug} to={`/events/${slug}`}>
                              {event.name}
                            </Link>
                          ) : null
                        })}
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </section>
      ) : (
        <section className="empty-state">
          <h2 className="empty-state__title">没有匹配节点</h2>
          <p className="empty-state__text">换一个阶段、事件名或关键词试试。</p>
        </section>
      )}
    </>
  )
}

export default TimelinePage
