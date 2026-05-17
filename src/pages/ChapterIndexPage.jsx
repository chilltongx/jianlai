import { useState } from 'react'
import { Link } from 'react-router-dom'
import { characterMap } from '../data/characters.js'
import { chapterArcs, chapterIndex } from '../data/chapterIndex.js'

const allArcsLabel = '全部阶段'

function ChapterIndexPage() {
  const [keyword, setKeyword] = useState('')
  const [activeArc, setActiveArc] = useState(allArcsLabel)

  const trimmedKeyword = keyword.trim().toLowerCase()
  const visibleChapters = chapterIndex.filter((chapter) => {
    const matchesArc = activeArc === allArcsLabel || chapter.arc === activeArc
    const searchText = [
      chapter.title,
      chapter.arc,
      ...chapter.keyCharacters.map((character) => character.name),
    ]
      .join(' ')
      .toLowerCase()

    return matchesArc && searchText.includes(trimmedKeyword)
  })

  const indexedCharacterCount = new Set(
    chapterIndex.flatMap((chapter) => chapter.keyCharacters.map((character) => character.slug)),
  ).size
  const topMentionedCharacters = Object.values(
    chapterIndex.reduce((result, chapter) => {
      chapter.keyCharacters.forEach((character) => {
        result[character.slug] ??= {
          name: character.name,
          slug: character.slug,
          count: 0,
        }
        result[character.slug].count += character.count
      })
      return result
    }, {}),
  )
    .sort((a, b) => b.count - a.count)
    .slice(0, 8)

  return (
    <>
      <section className="detail-hero">
        <div className="detail-hero__header">
          <div className="detail-hero__stack">
            <span className="detail-hero__eyebrow">Chapter Index</span>
            <h1 className="detail-hero__title">章节索引</h1>
            <p className="detail-hero__summary">
              从本地 EPUB 缓存抽取章节标题和人物出现频率，做成可检索目录。这里不收录正文，只作为人物档案和后续事件考据的入口。
            </p>
          </div>
          <Link className="ghost-link" to="/">
            返回首页
          </Link>
        </div>

        <div className="detail-meta">
          <article className="detail-meta__card">
            <span className="hero-panel__label">已索引章节</span>
            <div>{chapterIndex.length}</div>
          </article>
          <article className="detail-meta__card">
            <span className="hero-panel__label">阶段分组</span>
            <div>{chapterArcs.length}</div>
          </article>
          <article className="detail-meta__card">
            <span className="hero-panel__label">关联人物</span>
            <div>{indexedCharacterCount}</div>
          </article>
          <article className="detail-meta__card">
            <span className="hero-panel__label">当前显示</span>
            <div>{visibleChapters.length}</div>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="section__header">
          <div>
            <div className="section__eyebrow">Search</div>
            <h2 className="section__title">按标题、阶段或人物检索</h2>
          </div>
          <p className="section__lead">比如搜“陈平安”“宁姚”“剑气长城”，就能快速定位相关章节。</p>
        </div>

        <div className="search-panel">
          <input
            className="search-panel__input"
            type="search"
            placeholder="搜索章节标题、人物名或阶段名"
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
          />

          <div className="filter-row" role="toolbar" aria-label="章节阶段筛选">
            {[allArcsLabel, ...chapterArcs.map((arc) => arc.name)].map((arcName) => (
              <button
                key={arcName}
                className={`filter-chip ${activeArc === arcName ? 'filter-chip--active' : ''}`.trim()}
                type="button"
                onClick={() => setActiveArc(arcName)}
              >
                {arcName}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="chapter-dashboard">
        <article className="chapter-dashboard__panel">
          <h2>阶段目录</h2>
          <div className="chapter-arc-list">
            {chapterArcs.map((arc) => (
              <button
                key={arc.name}
                className={`chapter-arc ${activeArc === arc.name ? 'chapter-arc--active' : ''}`.trim()}
                type="button"
                onClick={() => setActiveArc(arc.name)}
              >
                <strong>{arc.name}</strong>
                <span>
                  第 {arc.startOrder} - {arc.endOrder} 条，共 {arc.count} 章
                </span>
                <small>{arc.summary}</small>
                <em>{arc.keywords.join(' / ')}</em>
              </button>
            ))}
          </div>
        </article>

        <article className="chapter-dashboard__panel">
          <h2>人物出现热度</h2>
          <div className="mention-rank-list">
            {topMentionedCharacters.map((character, index) => (
              <Link
                key={character.slug}
                className="mention-rank"
                to={`/characters/${character.slug}`}
              >
                <span>{String(index + 1).padStart(2, '0')}</span>
                <strong>{character.name}</strong>
                <em>{character.count} 次</em>
              </Link>
            ))}
          </div>
        </article>
      </section>

      {visibleChapters.length > 0 ? (
        <section className="chapter-list" aria-label="章节索引列表">
          {visibleChapters.map((chapter) => (
            <article key={chapter.id} className="chapter-card">
              <div className="chapter-card__header">
                <span className="chapter-card__order">#{String(chapter.order).padStart(3, '0')}</span>
                <div>
                  <h2>{chapter.title}</h2>
                  <span>{chapter.arc}</span>
                </div>
              </div>

              <div className="chapter-card__body">
                <span className="hero-panel__label">高频出现人物</span>
                <div className="chapter-chip-row">
                  {chapter.keyCharacters.length ? (
                    chapter.keyCharacters.map((character) => {
                      const target = characterMap.get(character.slug)

                      return target ? (
                        <Link key={character.slug} to={`/characters/${character.slug}`}>
                          {character.name}
                          <small>{character.count}</small>
                        </Link>
                      ) : (
                        <span key={character.slug}>
                          {character.name}
                          <small>{character.count}</small>
                        </span>
                      )
                    })
                  ) : (
                    <span>暂无已收录人物命中</span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </section>
      ) : (
        <section className="empty-state">
          <h2 className="empty-state__title">没有匹配章节</h2>
          <p className="empty-state__text">换一个人物名、章节名，或者先切回“全部阶段”。</p>
        </section>
      )}
    </>
  )
}

export default ChapterIndexPage
