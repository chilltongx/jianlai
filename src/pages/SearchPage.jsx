import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { searchArchive, searchIndex, searchTypeOrder } from '../data/searchIndex.js'

const allTypesLabel = '全部'

function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialQuery = searchParams.get('q') ?? ''
  const [keyword, setKeyword] = useState(initialQuery)
  const [activeType, setActiveType] = useState(allTypesLabel)
  const results = useMemo(() => searchArchive(keyword, activeType), [keyword, activeType])
  const typeCounts = useMemo(() => {
    const counts = new Map(searchTypeOrder.map((type) => [type, 0]))
    searchIndex.forEach((entry) => counts.set(entry.type, (counts.get(entry.type) ?? 0) + 1))
    return counts
  }, [])

  useEffect(() => {
    setKeyword(initialQuery)
  }, [initialQuery])

  const updateKeyword = (value) => {
    setKeyword(value)
    const nextParams = new URLSearchParams(searchParams)
    if (value.trim()) {
      nextParams.set('q', value)
    } else {
      nextParams.delete('q')
    }
    setSearchParams(nextParams, { replace: true })
  }

  return (
    <>
      <section className="detail-hero">
        <div className="detail-hero__header">
          <div className="detail-hero__stack">
            <span className="detail-hero__eyebrow">Global Search</span>
            <h1 className="detail-hero__title">全站搜索</h1>
            <p className="detail-hero__summary">
              一次检索人物、地点、大事件、章节、名物、语录、时间线和势力档案。适合查“陈平安”“落魄山”“书简湖”“问剑”这类跨模块线索。
            </p>
          </div>
          <Link className="ghost-link" to="/">
            返回首页
          </Link>
        </div>

        <div className="detail-meta">
          <article className="detail-meta__card">
            <span className="hero-panel__label">索引总量</span>
            <div>{searchIndex.length}</div>
          </article>
          <article className="detail-meta__card">
            <span className="hero-panel__label">结果数量</span>
            <div>{results.length}</div>
          </article>
          <article className="detail-meta__card">
            <span className="hero-panel__label">当前范围</span>
            <div>{activeType}</div>
          </article>
          <article className="detail-meta__card">
            <span className="hero-panel__label">关键词</span>
            <div>{keyword.trim() || '未输入'}</div>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="search-panel search-panel--global">
          <input
            className="search-panel__input"
            type="search"
            placeholder="搜索人物、地点、章节、事件、名物、语录、势力..."
            value={keyword}
            onChange={(event) => updateKeyword(event.target.value)}
            autoFocus
          />

          <div className="filter-row" role="toolbar" aria-label="搜索范围">
            {[allTypesLabel, ...searchTypeOrder].map((type) => (
              <button
                key={type}
                className={`filter-chip ${activeType === type ? 'filter-chip--active' : ''}`.trim()}
                type="button"
                onClick={() => setActiveType(type)}
              >
                {type}
                {type !== allTypesLabel ? ` ${typeCounts.get(type) ?? 0}` : ''}
              </button>
            ))}
          </div>
        </div>
      </section>

      {results.length > 0 ? (
        <section className="search-result-grid" aria-label="搜索结果">
          {results.map((entry) => (
            <Link
              key={`${entry.type}-${entry.title}-${entry.subtitle}`}
              className="search-result-card"
              to={entry.to}
            >
              <div className="search-result-card__header">
                <span className="tag">{entry.type}</span>
                <span className="search-result-card__subtitle">{entry.subtitle}</span>
              </div>
              <h2>{entry.title}</h2>
              <p>{entry.summary}</p>
              <div className="tag-row">
                {entry.tags.slice(0, 4).map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </Link>
          ))}
        </section>
      ) : (
        <section className="empty-state">
          <h2 className="empty-state__title">没有匹配结果</h2>
          <p className="empty-state__text">换一个人物名、地点名、事件名或关键词试试。</p>
        </section>
      )}
    </>
  )
}

export default SearchPage
