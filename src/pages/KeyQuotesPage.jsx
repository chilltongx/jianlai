import { useState } from 'react'
import { Link } from 'react-router-dom'
import CharacterAvatar from '../components/CharacterAvatar.jsx'
import { characterMap } from '../data/characters.js'
import { keyQuoteCategories, keyQuoteTypeOrder, keyQuotes } from '../data/keyQuotes.js'

function KeyQuotesPage() {
  const [keyword, setKeyword] = useState('')
  const [activeCategory, setActiveCategory] = useState('全部')
  const [activeType, setActiveType] = useState('全部')
  const trimmedKeyword = keyword.trim().toLowerCase()

  const categories = ['全部', ...keyQuoteCategories]
  const quoteTypes = ['全部', ...keyQuoteTypeOrder]
  const relatedCharacterCount = new Set(keyQuotes.flatMap((item) => item.relatedSlugs)).size

  const visibleQuotes = keyQuotes.filter((item) => {
    const relatedCharacters = item.relatedSlugs
      .map((slug) => characterMap.get(slug))
      .filter(Boolean)
    const matchesCategory = activeCategory === '全部' || item.category === activeCategory
    const matchesType = activeType === '全部' || item.quoteType === activeType
    const searchText = [
      item.quote,
      item.quoteType,
      item.category,
      item.speaker,
      item.scene,
      item.interpretation,
      item.chapterHint,
      ...item.tags,
      ...relatedCharacters.flatMap((character) => [
        character.name,
        character.title,
        character.role,
        character.faction,
      ]),
    ]
      .join(' ')
      .toLowerCase()

    return matchesCategory && matchesType && searchText.includes(trimmedKeyword)
  })

  return (
    <>
      <section className="detail-hero">
        <div className="detail-hero__header">
          <div className="detail-hero__stack">
            <span className="detail-hero__eyebrow">Key Quote Archive</span>
            <h1 className="detail-hero__title">关键语录库</h1>
            <p className="detail-hero__summary">
              这里收录《剑来》的短句摘记、章节题眼和人物语境句。每条只做短句索引，不搬长段正文，重点记录：它为什么关键、关联哪些人物、适合回看哪条故事线。
            </p>
          </div>
          <Link className="ghost-link" to="/">
            返回首页
          </Link>
        </div>

        <div className="detail-meta">
          <article className="detail-meta__card">
            <span className="hero-panel__label">语录条目</span>
            <div>{keyQuotes.length}</div>
          </article>
          <article className="detail-meta__card">
            <span className="hero-panel__label">主题分类</span>
            <div>{keyQuoteCategories.length}</div>
          </article>
          <article className="detail-meta__card">
            <span className="hero-panel__label">摘记类型</span>
            <div>{keyQuoteTypeOrder.length}</div>
          </article>
          <article className="detail-meta__card">
            <span className="hero-panel__label">关联人物</span>
            <div>{relatedCharacterCount}</div>
          </article>
        </div>
      </section>

      <section className="section" id="key-quote-archive">
        <div className="section__header">
          <div>
            <div className="section__eyebrow">Quote Search</div>
            <h2 className="section__title">检索短句、人物与主题</h2>
          </div>
          <p className="section__lead">
            可以搜“陈平安、剑修、问剑、落魄山、书简湖、先生”等关键词。后续如果你继续指定某个人物，我可以把相关语录补得更细。
          </p>
        </div>

        <div className="search-panel">
          <input
            className="search-panel__input"
            type="search"
            placeholder="搜索语录、人物、主题或标签，例如：平安 / 问剑 / 裴钱 / 剑气长城"
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
          />

          <div className="filter-row" role="toolbar" aria-label="语录主题筛选">
            {categories.map((category) => (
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

          <div className="filter-row" role="toolbar" aria-label="语录类型筛选">
            {quoteTypes.map((type) => (
              <button
                key={type}
                className={`filter-chip ${activeType === type ? 'filter-chip--active' : ''}`.trim()}
                type="button"
                onClick={() => setActiveType(type)}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </section>

      {visibleQuotes.length > 0 ? (
        <section className="key-quote-grid" aria-label="关键语录列表">
          {visibleQuotes.map((item) => {
            const relatedCharacters = item.relatedSlugs
              .map((slug) => characterMap.get(slug))
              .filter(Boolean)

            return (
              <article key={item.slug} className="key-quote-card">
                <div className="key-quote-card__header">
                  <span className="tag">{item.category}</span>
                  <span className="tag tag--outline">{item.quoteType}</span>
                </div>

                <blockquote>{item.quote}</blockquote>

                <div className="key-quote-card__meta">
                  <span>关联语境：{item.speaker}</span>
                  <span>{item.chapterHint}</span>
                </div>

                <div className="key-quote-card__body">
                  <section>
                    <h3>场景</h3>
                    <p>{item.scene}</p>
                  </section>
                  <section>
                    <h3>为什么关键</h3>
                    <p>{item.interpretation}</p>
                  </section>
                </div>

                <div className="key-quote-card__characters" aria-label={`${item.quote}关联人物`}>
                  {relatedCharacters.map((character) => (
                    <Link
                      key={character.slug}
                      className="key-quote-character"
                      to={`/characters/${character.slug}`}
                    >
                      <CharacterAvatar character={character} decorative />
                      <span>
                        <strong>{character.name}</strong>
                        <small>{character.title}</small>
                      </span>
                    </Link>
                  ))}
                </div>

                <div className="tag-row" aria-label={`${item.quote}标签`}>
                  {item.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            )
          })}
        </section>
      ) : (
        <section className="empty-state">
          <h2 className="empty-state__title">没有匹配的语录</h2>
          <p className="empty-state__text">换一个关键词，或把主题、类型都切回“全部”。</p>
        </section>
      )}
    </>
  )
}

export default KeyQuotesPage
