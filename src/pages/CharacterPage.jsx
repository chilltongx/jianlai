import { Link, useParams } from 'react-router-dom'
import CharacterAvatar from '../components/CharacterAvatar.jsx'
import { getCharacterGrowthProfile } from '../data/characterGrowth.js'
import { characterMap } from '../data/characters.js'

function CharacterPage() {
  const { slug } = useParams()
  const character = characterMap.get(slug)
  const growthProfile = character ? getCharacterGrowthProfile(character) : null
  const relatedCharacters = (character?.relationships ?? [])
    .map((relationship) => ({
      relationship,
      target: relationship.slug ? characterMap.get(relationship.slug) : null,
    }))
    .filter((item) => item.target)

  if (!character) {
    return (
      <section className="empty-state">
        <h1 className="empty-state__title">人物档案不存在</h1>
        <p className="empty-state__text">这个角色还没有录入，或者链接地址不正确。</p>
        <Link className="button-link" to="/">
          返回人物总览
        </Link>
      </section>
    )
  }

  return (
    <>
      <section className="detail-hero">
        <div className="detail-hero__header">
          <div className="detail-hero__identity">
            <CharacterAvatar character={character} size="detail" />
            <div className="detail-hero__stack">
              <span className="detail-hero__eyebrow">Character Profile</span>
              <h1 className="detail-hero__title">{character.name}</h1>
              <span className="detail-hero__subtitle">{character.title}</span>
              <p className="detail-hero__summary">{character.subtitle}</p>
            </div>
          </div>
          <Link className="ghost-link" to="/">
            返回人物总览
          </Link>
        </div>

        <div className="detail-meta">
          <article className="detail-meta__card">
            <span className="hero-panel__label">所属势力</span>
            <div>{character.faction}</div>
          </article>
          <article className="detail-meta__card">
            <span className="hero-panel__label">人物身份</span>
            <div>{character.role}</div>
          </article>
          <article className="detail-meta__card">
            <span className="hero-panel__label">出身地点</span>
            <div>{character.homeland}</div>
          </article>
          <article className="detail-meta__card">
            <span className="hero-panel__label">当前状态</span>
            <div>{character.status}</div>
          </article>
        </div>
      </section>

      <section className="detail-grid">
        <article className="detail-grid__panel">
          <h2>人物概述</h2>
          <p className="detail-hero__summary">{character.summary}</p>

          {character.biography?.length ? (
            <>
              <h3>人物生平</h3>
              <div className="detail-prose">
                {character.biography.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </>
          ) : null}

          {growthProfile ? (
            <>
              <h3>人物成长曲线</h3>
              <section className="growth-curve" aria-label={`${character.name}人物成长曲线`}>
                <p className="growth-curve__thesis">{growthProfile.thesis}</p>
                <div className="growth-curve__track">
                  {growthProfile.stages.map((stage, index) => (
                    <article
                      key={`${stage.phase}-${stage.title}`}
                      className="growth-stage"
                      style={{ '--growth-level': stage.intensity }}
                    >
                      <div className="growth-stage__rail" aria-hidden="true">
                        <span className="growth-stage__dot">{index + 1}</span>
                        <span className="growth-stage__bar" />
                      </div>
                      <div className="growth-stage__body">
                        <div className="growth-stage__head">
                          <span className="tag">{stage.phase}</span>
                          <strong>{stage.intensity}</strong>
                        </div>
                        <span className="growth-stage__meter" aria-hidden="true">
                          <span style={{ width: `${stage.intensity}%` }} />
                        </span>
                        <h4>{stage.title}</h4>
                        <p>{stage.detail}</p>
                        <div className="growth-stage__footer">
                          <span>{stage.keyword}</span>
                          <em>{stage.gain}</em>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            </>
          ) : null}

          <h3>人物亮点</h3>
          <ul className="detail-list">
            {character.highlights.map((highlight) => (
              <li key={highlight} className="detail-list__item">
                <span className="detail-list__value">{highlight}</span>
              </li>
            ))}
          </ul>

          <h3>成长时间线</h3>
          <ul className="timeline">
            {character.timeline.map((item) => (
              <li key={item.label} className="timeline__item">
                <span className="timeline__label">{item.label}</span>
                <span className="timeline__detail">{item.detail}</span>
              </li>
            ))}
          </ul>
        </article>

        <aside className="detail-grid__panel">
          <h2>基础档案</h2>
          <ul className="detail-list">
            {character.archiveEntries.map((entry) => (
              <li key={entry.label} className="detail-list__item">
                <span className="detail-list__label">{entry.label}</span>
                <span className="detail-list__value">{entry.value}</span>
              </li>
            ))}
          </ul>

          <h3>关系人物</h3>
          <div className="relation-card-grid">
            {relatedCharacters.map(({ relationship, target }) => (
              <Link
                key={`${relationship.name}-${relationship.type}`}
                className="relation-card"
                to={`/characters/${target.slug}`}
                aria-label={`查看${target.name}的人物档案，当前关系为${relationship.type}`}
              >
                <CharacterAvatar character={target} size="relation" decorative />
                <div className="relation-card__body">
                  <span className="relation-card__name">{target.name}</span>
                  <span className="relation-card__type">{relationship.type}</span>
                  <span className="relation-card__note">{relationship.note}</span>
                </div>
              </Link>
            ))}
          </div>

          <h3>关键词</h3>
          <div className="tag-row">
            {character.keywords.map((keyword) => (
              <span key={keyword}>{keyword}</span>
            ))}
          </div>
        </aside>
      </section>
    </>
  )
}

export default CharacterPage
