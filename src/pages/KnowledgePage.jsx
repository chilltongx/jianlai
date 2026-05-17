import { useState } from 'react'
import { classicalQuotes, quoteCategoryOrder } from '../data/classicalQuotes.js'
import { getQuoteChapterReferences } from '../data/quoteChapterReferences.js'

function KnowledgePage() {
  const [keyword, setKeyword] = useState('')
  const [activeCategory, setActiveCategory] = useState('全部')

  const categories = ['全部', ...quoteCategoryOrder]
  const visibleQuotes = classicalQuotes.filter((item) => {
    const matchesCategory = activeCategory === '全部' || item.category === activeCategory
    const searchText = [
      item.quote,
      item.source,
      item.category,
      item.plain,
      item.insight,
      item.jianlaiReading,
      ...item.tags,
      ...item.related,
      ...getQuoteChapterReferences(item.related).flatMap((reference) => [
        reference.subject,
        ...reference.chapters.flatMap((chapter) => [chapter.title, chapter.focus]),
      ]),
    ]
      .join(' ')
      .toLowerCase()

    return matchesCategory && searchText.includes(keyword.trim().toLowerCase())
  })

  return (
    <>
      <section className="hero">
        <article className="hero__intro">
          <span className="hero-panel__eyebrow">Classical Notes</span>
          <h1 className="hero__title">把《剑来》里牵出的古籍名句，做成能读懂的小知识。</h1>
          <p className="hero__lead">
            这个模块先从“名句原文、古籍出处、白话解释、逐词拆解、放回《剑来》的读法”五层来写。
            后续如果继续补章节索引，就可以把它升级成真正能查原文、查典故、查人物关系的读书笔记库。
          </p>
          <div className="hero__actions">
            <a className="button-link" href="#quote-archive">
              进入名句库
            </a>
            <a className="ghost-link" href="#quote-method">
              查看写法说明
            </a>
          </div>
        </article>

        <aside className="hero-panel" id="quote-method">
          <span className="hero-panel__eyebrow">Reading Method</span>
          <ul className="hero-panel__list">
            <li className="hero-panel__item">
              <span className="hero-panel__label">第一层</span>
              <span>先确认出处，避免只凭印象解释一句话。</span>
            </li>
            <li className="hero-panel__item">
              <span className="hero-panel__label">第二层</span>
              <span>把难词拆开，让没读过古籍的人也能看明白。</span>
            </li>
            <li className="hero-panel__item">
              <span className="hero-panel__label">第三层</span>
              <span>再放回《剑来》的人物、规矩、修身和江湖语境里读。</span>
            </li>
          </ul>
        </aside>
      </section>

      <section className="hero-stats" aria-label="小知识模块统计">
        <article className="stat-card">
          <strong className="stat-card__value">{classicalQuotes.length}</strong>
          <span className="stat-card__label">首批古籍名句</span>
        </article>
        <article className="stat-card">
          <strong className="stat-card__value">{quoteCategoryOrder.length}</strong>
          <span className="stat-card__label">释义分类</span>
        </article>
        <article className="stat-card">
          <strong className="stat-card__value">5</strong>
          <span className="stat-card__label">单条解释层次</span>
        </article>
      </section>

      <section className="section" id="quote-archive">
        <div className="section__header">
          <div>
            <div className="section__eyebrow">Knowledge Archive</div>
            <h2 className="section__title">古籍名句小知识</h2>
          </div>
          <p className="section__lead">
            先收录一批和修身、礼法、读书、担当有关的名句。你给的“君子当坐如尸，立如齐，礼从宜，使从俗”已经作为首条样例。
          </p>
        </div>

        <div className="search-panel">
          <input
            className="search-panel__input"
            type="search"
            placeholder="搜索名句、出处、人物或关键词，例如：礼记 / 陈平安 / 分寸"
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
          />

          <div className="filter-row" role="toolbar" aria-label="名句分类筛选">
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
        </div>
      </section>

      {visibleQuotes.length > 0 ? (
        <section className="knowledge-list" aria-label="古籍名句列表">
          {visibleQuotes.map((item) => {
            const chapterReferences = getQuoteChapterReferences(item.related)

            return (
              <article key={item.slug} className="knowledge-card">
              <div className="knowledge-card__header">
                <div>
                  <span className="tag">{item.category}</span>
                  <h3 className="knowledge-card__quote">{item.quote}</h3>
                </div>
                <span className="tag tag--outline">{item.source}</span>
              </div>

              <div className="knowledge-card__body">
                <section className="knowledge-card__block">
                  <h4>白话解释</h4>
                  <p>{item.plain}</p>
                </section>
                <section className="knowledge-card__block">
                  <h4>这句话真正讲什么</h4>
                  <p>{item.insight}</p>
                </section>
                <section className="knowledge-card__block knowledge-card__block--accent">
                  <h4>放回《剑来》怎么读</h4>
                  <p>{item.jianlaiReading}</p>
                </section>
              </div>

              <dl className="term-grid">
                {item.terms.map((term) => (
                  <div key={term.label} className="term-card">
                    <dt>{term.label}</dt>
                    <dd>{term.meaning}</dd>
                  </div>
                ))}
              </dl>

              {chapterReferences.length > 0 ? (
                <section className="chapter-reference">
                  <div className="chapter-reference__header">
                    <span className="hero-panel__label">关联人物章节</span>
                    <p>以下为按人物名从本地 EPUB 章节中整理的代表章节，方便后续回书里继续细查。</p>
                  </div>
                  <div className="chapter-reference-grid">
                    {chapterReferences.map((reference) => (
                      <article key={reference.subject} className="chapter-reference-card">
                        <h4>{reference.subject}</h4>
                        <ul>
                          {reference.chapters.map((chapter) => (
                            <li key={`${reference.subject}-${chapter.title}`}>
                              <strong>{chapter.title}</strong>
                              <span>{chapter.focus}</span>
                            </li>
                          ))}
                        </ul>
                      </article>
                    ))}
                  </div>
                </section>
              ) : null}

              <div className="knowledge-card__footer">
                <div className="tag-row" aria-label={`${item.quote} 关键词`}>
                  {item.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <p className="knowledge-card__hint">{item.chapterHint}</p>
              </div>
            </article>
            )
          })}
        </section>
      ) : (
        <section className="empty-state">
          <h2 className="empty-state__title">没有匹配的名句</h2>
          <p className="empty-state__text">可以换个关键词，或者切回“全部”分类查看。</p>
        </section>
      )}
    </>
  )
}

export default KnowledgePage
