import { useState } from 'react'
import { Link } from 'react-router-dom'
import CharacterAvatar from '../components/CharacterAvatar.jsx'
import { characterMap } from '../data/characters.js'
import {
  characterCombatProfiles,
  combatFactors,
  combatLaneOptions,
  combatTiers,
  getRealmSystem,
  realmSystems,
} from '../data/combatDatabase.js'

function CombatDatabasePage() {
  const [activeSystemSlug, setActiveSystemSlug] = useState(realmSystems[0].slug)
  const [activeLane, setActiveLane] = useState('全部')
  const [keyword, setKeyword] = useState('')
  const activeSystem = getRealmSystem(activeSystemSlug)
  const trimmedKeyword = keyword.trim().toLowerCase()
  const totalRealmCount = realmSystems.reduce((count, system) => count + system.realms.length, 0)

  const visibleProfiles = characterCombatProfiles.filter((profile) => {
    const character = characterMap.get(profile.slug)
    const matchesLane = activeLane === '全部' || profile.lane.startsWith(activeLane)
    const searchText = [
      character?.name,
      character?.role,
      profile.lane,
      profile.tier,
      profile.realmSummary,
      profile.combatStyle,
      ...profile.strengths,
      ...profile.constraints,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()

    return matchesLane && searchText.includes(trimmedKeyword)
  })

  return (
    <>
      <section className="detail-hero">
        <div className="detail-hero__header">
          <div className="detail-hero__stack">
            <span className="detail-hero__eyebrow">Realm & Combat Database</span>
            <h1 className="detail-hero__title">境界与战力数据库</h1>
            <p className="detail-hero__summary">
              把境界、体系、战力分档、影响因素和人物战力定位拆成可检索资料。这里先做站内第一版骨架：能查练气士、武夫、剑修、神道位格，也能按人物查看大致战力标签。
            </p>
          </div>
          <Link className="ghost-link" to="/">
            返回首页
          </Link>
        </div>

        <div className="detail-meta">
          <article className="detail-meta__card">
            <span className="hero-panel__label">境界体系</span>
            <div>{realmSystems.length}</div>
          </article>
          <article className="detail-meta__card">
            <span className="hero-panel__label">境界 / 位格条目</span>
            <div>{totalRealmCount}</div>
          </article>
          <article className="detail-meta__card">
            <span className="hero-panel__label">战力分档</span>
            <div>{combatTiers.length}</div>
          </article>
          <article className="detail-meta__card">
            <span className="hero-panel__label">人物索引</span>
            <div>{characterCombatProfiles.length}</div>
          </article>
        </div>
      </section>

      <section className="section" id="realm-database">
        <div className="section__header">
          <div>
            <div className="section__eyebrow">Realm Ladder</div>
            <h2 className="section__title">境界阶梯</h2>
          </div>
          <p className="section__lead">
            先按体系看名称、层级、强度信号和实战备注。剑修与神道单独列出，是因为它们的战力判断不能只套普通境界数字。
          </p>
        </div>

        <div className="realm-tab-row" role="tablist" aria-label="境界体系">
          {realmSystems.map((system) => (
            <button
              key={system.slug}
              className={`realm-tab ${activeSystemSlug === system.slug ? 'realm-tab--active' : ''}`.trim()}
              type="button"
              onClick={() => setActiveSystemSlug(system.slug)}
            >
              <span>{system.englishName}</span>
              <strong>{system.name}</strong>
            </button>
          ))}
        </div>

        <article className="realm-database-panel">
          <div className="realm-database-panel__header">
            <div>
              <span className="tag">{activeSystem.englishName}</span>
              <h3>{activeSystem.name}</h3>
            </div>
            <p>{activeSystem.summary}</p>
          </div>

          <div className="realm-database-list">
            {activeSystem.realms.map((realm) => (
              <article key={`${activeSystem.slug}-${realm.rank}-${realm.name}`} className="realm-database-card">
                <div className="realm-database-card__rank">{realm.rank}</div>
                <div className="realm-database-card__body">
                  <div className="realm-database-card__head">
                    <h4>{realm.name}</h4>
                    <span>{realm.band}</span>
                  </div>
                  <p>{realm.signal}</p>
                  <small>{realm.combatNote}</small>
                </div>
              </article>
            ))}
          </div>

          <p className="realm-database-panel__caveat">{activeSystem.caveat}</p>
        </article>
      </section>

      <section className="section">
        <div className="section__header">
          <div>
            <div className="section__eyebrow">Combat Tiers</div>
            <h2 className="section__title">战力分档</h2>
          </div>
          <p className="section__lead">
            这里不是绝对排行榜，而是给后续人物档案一个统一标尺：同一档内仍然会因为地利、法宝、飞剑、拳意和谋局产生巨大差异。
          </p>
        </div>

        <div className="combat-tier-grid">
          {combatTiers.map((tier) => (
            <article key={tier.tier} className="combat-tier-card">
              <div className="combat-tier-card__header">
                <strong>{tier.tier}</strong>
                <div>
                  <h3>{tier.title}</h3>
                  <p>{tier.summary}</p>
                </div>
              </div>

              <div className="combat-tier-card__columns">
                <div>
                  <span className="hero-panel__label">判断信号</span>
                  <ul>
                    {tier.indicators.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <span className="hero-panel__label">示例</span>
                  <div className="combat-example-row">
                    {tier.examples.map((example) => (
                      <span key={example}>{example}</span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section__header">
          <div>
            <div className="section__eyebrow">Combat Factors</div>
            <h2 className="section__title">影响战力的八个变量</h2>
          </div>
          <p className="section__lead">
            《剑来》的胜负经常不只是“谁境界高”。这个模块后续可以继续接战例，解释为什么同境之间也会差出天壤之别。
          </p>
        </div>

        <div className="combat-factor-grid">
          {combatFactors.map((factor) => (
            <article key={factor.name} className="combat-factor-card">
              <span>{factor.weight}</span>
              <h3>{factor.name}</h3>
              <p>{factor.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section__header">
          <div>
            <div className="section__eyebrow">Character Combat Index</div>
            <h2 className="section__title">人物战力索引</h2>
          </div>
          <p className="section__lead">
            先给站内 31 位人物补一个可搜索的战力定位。分数只是阅读辅助，真正的判断以后会继续补“章节证据”和“战例卡片”。
          </p>
        </div>

        <div className="search-panel combat-search-panel">
          <input
            className="search-panel__input"
            type="search"
            placeholder="搜索人物、体系、战力档位或关键词，例如：剑修 / 武夫 / T2 / 飞剑"
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
          />

          <div className="filter-row" role="toolbar" aria-label="战力体系筛选">
            {combatLaneOptions.map((lane) => (
              <button
                key={lane}
                className={`filter-chip ${activeLane === lane ? 'filter-chip--active' : ''}`.trim()}
                type="button"
                onClick={() => setActiveLane(lane)}
              >
                {lane}
              </button>
            ))}
          </div>
        </div>
      </section>

      {visibleProfiles.length > 0 ? (
        <section className="combat-profile-grid" aria-label="人物战力索引列表">
          {visibleProfiles.map((profile) => {
            const character = characterMap.get(profile.slug)

            return (
              <Link
                key={profile.slug}
                className="combat-profile-card"
                to={`/characters/${profile.slug}`}
                aria-label={`查看${character?.name ?? profile.slug}的人物档案`}
              >
                <div className="combat-profile-card__top">
                  {character ? <CharacterAvatar character={character} decorative /> : null}
                  <div>
                    <span className="tag">{profile.tier}</span>
                    <h3>{character?.name ?? profile.slug}</h3>
                    <small>{profile.lane}</small>
                  </div>
                  <strong>{profile.score}</strong>
                </div>

                <span className="combat-profile-card__meter" aria-hidden="true">
                  <span style={{ width: `${profile.score}%` }} />
                </span>

                <p>{profile.realmSummary}</p>
                <p>{profile.combatStyle}</p>

                <div className="combat-profile-card__split">
                  <div>
                    <span className="hero-panel__label">优势</span>
                    <ul>
                      {profile.strengths.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <span className="hero-panel__label">限制</span>
                    <ul>
                      {profile.constraints.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <em>{profile.note}</em>
              </Link>
            )
          })}
        </section>
      ) : (
        <section className="empty-state">
          <h2 className="empty-state__title">没有匹配的战力档案</h2>
          <p className="empty-state__text">换一个关键词，或先切回“全部”体系。</p>
        </section>
      )}
    </>
  )
}

export default CombatDatabasePage
