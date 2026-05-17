import { useState } from 'react'
import { Link } from 'react-router-dom'
import { characterMap } from '../data/characters.js'
import { majorEventMap } from '../data/majorEvents.js'
import { objectArchive, objectCategoryOrder } from '../data/objectArchive.js'

const allCategoriesLabel = '全部名物'

function ObjectsPage() {
  const [keyword, setKeyword] = useState('')
  const [activeCategory, setActiveCategory] = useState(allCategoriesLabel)
  const trimmedKeyword = keyword.trim().toLowerCase()

  const visibleObjects = objectArchive.filter((item) => {
    const matchesCategory = activeCategory === allCategoriesLabel || item.category === activeCategory
    const searchText = [item.name, item.category, item.summary, item.meaning, ...item.tags]
      .join(' ')
      .toLowerCase()

    return matchesCategory && searchText.includes(trimmedKeyword)
  })

  const relatedCharacterCount = new Set(objectArchive.flatMap((item) => item.relatedCharacters)).size

  return (
    <>
      <section className="detail-hero">
        <div className="detail-hero__header">
          <div className="detail-hero__stack">
            <span className="detail-hero__eyebrow">Object Archive</span>
            <h1 className="detail-hero__title">名物志</h1>
            <p className="detail-hero__summary">
              收集书里常被提到的器物、制度、资源和建筑概念。它们看似细碎，但很多人物命运和山上规矩都藏在这些名物里。
            </p>
          </div>
          <Link className="ghost-link" to="/">
            返回首页
          </Link>
        </div>

        <div className="detail-meta">
          <article className="detail-meta__card">
            <span className="hero-panel__label">名物条目</span>
            <div>{objectArchive.length}</div>
          </article>
          <article className="detail-meta__card">
            <span className="hero-panel__label">类型分组</span>
            <div>{objectCategoryOrder.length}</div>
          </article>
          <article className="detail-meta__card">
            <span className="hero-panel__label">关联人物</span>
            <div>{relatedCharacterCount}</div>
          </article>
          <article className="detail-meta__card">
            <span className="hero-panel__label">当前显示</span>
            <div>{visibleObjects.length}</div>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="section__header">
          <div>
            <div className="section__eyebrow">Search</div>
            <h2 className="section__title">按名物、类型或关键词检索</h2>
          </div>
          <p className="section__lead">例如搜“本命”“飞剑”“账本”“渡口”，会比翻人物传记更快。</p>
        </div>

        <div className="search-panel">
          <input
            className="search-panel__input"
            type="search"
            placeholder="搜索名物、概念、人物线索"
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
          />

          <div className="filter-row" role="toolbar" aria-label="名物类型筛选">
            {[allCategoriesLabel, ...objectCategoryOrder].map((category) => (
              <button
                key={category}
                className={`filter-chip ${activeCategory === category ? 'filter-chip--active' : ''}`.trim()}
                type="button"
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {visibleObjects.length > 0 ? (
        <section className="object-grid" aria-label="名物志条目">
          {visibleObjects.map((item) => (
            <article key={item.slug} className="object-card">
              <div className="object-card__header">
                <span className="tag">{item.category}</span>
                <h2>{item.name}</h2>
              </div>

              <p>{item.summary}</p>

              <div className="object-card__meaning">
                <span className="hero-panel__label">为什么重要</span>
                <p>{item.meaning}</p>
              </div>

              <div className="tag-row">
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <div className="object-card__links">
                <div className="lore-link-block">
                  <span className="hero-panel__label">关联人物</span>
                  <div className="lore-link-row">
                    {item.relatedCharacters.map((slug) => {
                      const character = characterMap.get(slug)
                      return character ? (
                        <Link key={slug} to={`/characters/${slug}`}>
                          {character.name}
                        </Link>
                      ) : null
                    })}
                  </div>
                </div>

                {item.relatedEvents.length ? (
                  <div className="lore-link-block">
                    <span className="hero-panel__label">关联事件</span>
                    <div className="lore-link-row">
                      {item.relatedEvents.map((slug) => {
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
            </article>
          ))}
        </section>
      ) : (
        <section className="empty-state">
          <h2 className="empty-state__title">没有匹配名物</h2>
          <p className="empty-state__text">换一个器物、制度或关键词试试。</p>
        </section>
      )}
    </>
  )
}

export default ObjectsPage
