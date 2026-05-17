import { Link } from 'react-router-dom'
import { useState } from 'react'
import CharacterCard from '../components/CharacterCard.jsx'
import { characters } from '../data/characters.js'
import { classicalQuotes } from '../data/classicalQuotes.js'
import { characterCombatProfiles, realmSystems } from '../data/combatDatabase.js'
import { keyQuotes } from '../data/keyQuotes.js'
import { majorEvents } from '../data/majorEvents.js'
import { objectArchive } from '../data/objectArchive.js'
import { places } from '../data/placeArchive.js'
import { timelineRecords } from '../data/timelineRecords.js'

function HomePage() {
  const [keyword, setKeyword] = useState('')
  const [activeFaction, setActiveFaction] = useState('全部')
  const chapterCount = 483

  const factions = ['全部', ...new Set(characters.map((character) => character.faction))]
  const visibleCharacters = characters.filter((character) => {
    const matchesFaction = activeFaction === '全部' || character.faction === activeFaction
    const searchText = [
      character.name,
      character.title,
      character.summary,
      character.role,
      ...character.keywords,
    ]
      .join(' ')
      .toLowerCase()

    return matchesFaction && searchText.includes(keyword.trim().toLowerCase())
  })

  const relationCount = characters.reduce(
    (count, character) => count + character.relationships.length,
    0,
  )
  const featuredQuotes = classicalQuotes.slice(0, 3)
  const readingPaths = [
    {
      eyebrow: 'New Reader',
      title: '先抓主线',
      description: '从时间线进入，按“小镇开篇、远游、问心、长城、清算”顺序建立整体骨架。',
      primaryTo: '/timeline',
      primaryLabel: '看时间线',
      secondaryTo: '/major-events',
      secondaryLabel: '看大事件',
    },
    {
      eyebrow: 'Character Study',
      title: '查一个人',
      description: '从人物总览搜索姓名或阵营，再顺着关系图谱看师友、同门、知己和旧怨。',
      primaryTo: '#character-archive',
      primaryLabel: '搜人物',
      secondaryTo: '/relations',
      secondaryLabel: '看关系',
    },
    {
      eyebrow: 'Lore Dive',
      title: '补世界观',
      description: '从地理、名物和境界系统切入，适合回看某个地点、器物或战力位格。',
      primaryTo: '/geography',
      primaryLabel: '看地理',
      secondaryTo: '/objects',
      secondaryLabel: '看名物',
    },
  ]
  const systemFeatures = [
    {
      eyebrow: 'Chapter Index',
      title: '章节索引',
      description: `已整理 ${chapterCount} 条章节入口，按阶段、标题和高频人物检索，不收录正文，只做考据路标。`,
      to: '/chapters',
    },
    {
      eyebrow: 'Faction Files',
      title: '势力档案',
      description: `把 ${factions.length - 1} 个阵营做成独立卡片，查看代表人物、阵营气质和后续补档重点。`,
      to: '/factions',
    },
    {
      eyebrow: 'Relationship Map',
      title: '关系图谱',
      description: `围绕 ${relationCount} 条已录入关系边切换中心人物，快速看清师友、同门、知己和旧怨。`,
      to: '/relations',
    },
    {
      eyebrow: 'World Atlas',
      title: '地理志',
      description: `已整理 ${places.length} 个地点档案，把小镇、山头、城池、天下和战场放到同一张地图里。`,
      to: '/geography',
    },
    {
      eyebrow: 'Chronology',
      title: '时间线',
      description: `用 ${timelineRecords.length} 个主线节点串起小镇开篇、远游、问心、长城和后期清算。`,
      to: '/timeline',
    },
    {
      eyebrow: 'Object Archive',
      title: '名物志',
      description: `收录 ${objectArchive.length} 个器物、制度和资源概念，解释它们为什么会牵动人物命运。`,
      to: '/objects',
    },
    {
      eyebrow: 'Combat Database',
      title: '境界战力',
      description: `整理 ${realmSystems.length} 套境界/位格体系，并给 ${characterCombatProfiles.length} 位人物建立战力索引。`,
      to: '/combat-database',
    },
    {
      eyebrow: 'Key Quotes',
      title: '关键语录',
      description: `收录 ${keyQuotes.length} 条短句摘记、章节题眼和人物语境句，按主题与人物快速回看。`,
      to: '/key-quotes',
    },
  ]

  return (
    <>
      <section className="hero">
        <article className="hero__intro">
          <span className="hero-panel__eyebrow">Character Chronicle</span>
          <h1 className="hero__title">把《剑来》人物，做成一部可检索的人物志。</h1>
          <p className="hero__lead">
            这个站点按照“每个角色一份独立传记”的思路组织内容。首页负责检索、筛选与总览，详情页负责沉淀人物经历、关系网、性格底色与叙事位置。
          </p>
          <div className="hero__actions">
            <a className="button-link" href="#character-archive">
              进入人物库
            </a>
            <Link className="ghost-link" to="/major-events">
              进入大事件志
            </Link>
            <Link className="ghost-link" to="/combat-database">
              进入境界战力库
            </Link>
          </div>
        </article>

        <aside className="hero-panel">
          <span className="hero-panel__eyebrow">Archive Focus</span>
          <ul className="hero-panel__list">
            <li className="hero-panel__item">
              <span className="hero-panel__label">核心目标</span>
              <span>把角色资料整理成稳定、可扩展、后续便于持续补全的数据档案。</span>
            </li>
            <li className="hero-panel__item">
              <span className="hero-panel__label">适合补充的内容</span>
              <span>人物关系、关键节点、境界变化、所属势力、经典片段与章节索引。</span>
            </li>
            <li className="hero-panel__item">
              <span className="hero-panel__label">当前状态</span>
              <span>已放入第一批核心人物样板，站点结构已经可以继续扩容。</span>
            </li>
          </ul>
        </aside>
      </section>

      <section className="hero-stats" aria-label="档案统计">
        <article className="stat-card">
          <strong className="stat-card__value">{characters.length}</strong>
          <span className="stat-card__label">首批已收录人物</span>
        </article>
        <article className="stat-card">
          <strong className="stat-card__value">{factions.length - 1}</strong>
          <span className="stat-card__label">人物所属阵营</span>
        </article>
        <article className="stat-card">
          <strong className="stat-card__value">{relationCount}</strong>
          <span className="stat-card__label">已建立关系节点</span>
        </article>
        <article className="stat-card">
          <strong className="stat-card__value">{chapterCount}</strong>
          <span className="stat-card__label">章节路标索引</span>
        </article>
      </section>

      <section className="section section--compact">
        <div className="section__header">
          <div>
            <div className="section__eyebrow">Reading Paths</div>
            <h2 className="section__title">从哪里开始看</h2>
          </div>
          <p className="section__lead">
            资料很多时，入口比数量更重要。按你的目的选一条线，会比从导航逐个点开轻松。
          </p>
        </div>

        <div className="reader-path-grid">
          {readingPaths.map((path) => (
            <article className="reader-path-card" key={path.title}>
              <span className="reader-path-card__eyebrow">{path.eyebrow}</span>
              <h3>{path.title}</h3>
              <p>{path.description}</p>
              <div className="reader-path-card__actions">
                {path.primaryTo.startsWith('#') ? (
                  <a className="button-link" href={path.primaryTo}>
                    {path.primaryLabel}
                  </a>
                ) : (
                  <Link className="button-link" to={path.primaryTo}>
                    {path.primaryLabel}
                  </Link>
                )}
                <Link className="ghost-link" to={path.secondaryTo}>
                  {path.secondaryLabel}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section__header">
          <div>
            <div className="section__eyebrow">Archive Systems</div>
            <h2 className="section__title">资料系统</h2>
          </div>
          <p className="section__lead">
            人物传记之外，先把“查章节、看阵营、理关系”三条工具线立起来，后面补资料会快很多。
          </p>
        </div>

        <div className="system-feature-grid">
          {systemFeatures.map((feature) => (
            <Link key={feature.to} className="system-feature-card" to={feature.to}>
              <span>{feature.eyebrow}</span>
              <strong>{feature.title}</strong>
              <p>{feature.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section__header">
          <div>
            <div className="section__eyebrow">Major Events</div>
            <h2 className="section__title">大事件模块</h2>
          </div>
          <p className="section__lead">
            先把六个关键事件做成独立事件志，便于后续继续扩成更长的长篇档案。
          </p>
        </div>

        <div className="event-name-grid" aria-label="首页大事件名称索引">
          {majorEvents.map((event) => (
            <Link key={event.slug} className="event-name-link" to={`/events/${event.slug}`}>
              {event.name}
            </Link>
          ))}
        </div>

        <div className="section__actions">
          <Link className="ghost-link" to="/major-events">
            查看完整大事件志
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="section__header">
          <div>
            <div className="section__eyebrow">Classical Notes</div>
            <h2 className="section__title">小知识模块</h2>
          </div>
          <p className="section__lead">
            把《剑来》里牵出的古籍名句拆开讲清楚：先看出处，再看白话，再放回人物和修身语境里读。
          </p>
        </div>

        <div className="quote-preview-grid">
          {featuredQuotes.map((item) => (
            <Link key={item.slug} className="quote-preview-card" to="/knowledge">
              <span className="tag">{item.category}</span>
              <strong>{item.quote}</strong>
              <span>{item.source}</span>
            </Link>
          ))}
        </div>

        <div className="section__actions">
          <Link className="ghost-link" to="/knowledge">
            进入小知识库
          </Link>
          <Link className="ghost-link" to="/key-quotes">
            进入关键语录库
          </Link>
        </div>
      </section>

      <section className="section" id="character-archive">
        <div className="section__header">
          <div>
            <div className="section__eyebrow">Archive Index</div>
            <h2 className="section__title">人物总览</h2>
          </div>
          <p className="section__lead">按人物名、身份、关键词搜索，也可以按阵营筛选。</p>
        </div>

        <div className="search-panel">
          <input
            className="search-panel__input"
            type="search"
            placeholder="搜索人物名、身份、关键词，例如：陈平安 / 剑气长城 / 落魄山"
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
          />

          <div className="filter-row" role="toolbar" aria-label="阵营筛选">
            {factions.map((faction) => (
              <button
                key={faction}
                className={`filter-chip ${activeFaction === faction ? 'filter-chip--active' : ''}`.trim()}
                type="button"
                onClick={() => setActiveFaction(faction)}
              >
                {faction}
              </button>
            ))}
          </div>
        </div>
      </section>

      {visibleCharacters.length > 0 ? (
        <section className="archive-grid archive-grid--cards" aria-label="人物卡片">
          {visibleCharacters.map((character) => (
            <CharacterCard key={character.slug} character={character} />
          ))}
        </section>
      ) : (
        <section className="empty-state">
          <h2 className="empty-state__title">没有匹配的人物</h2>
          <p className="empty-state__text">可以换个关键词，或者先切回“全部”阵营查看已收录角色。</p>
        </section>
      )}
    </>
  )
}

export default HomePage
