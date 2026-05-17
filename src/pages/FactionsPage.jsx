import { useState } from 'react'
import { Link } from 'react-router-dom'
import CharacterAvatar from '../components/CharacterAvatar.jsx'
import { characters } from '../data/characters.js'
import { factionProfileMap, getFactionProfile } from '../data/factionProfiles.js'

function FactionsPage() {
  const [keyword, setKeyword] = useState('')
  const trimmedKeyword = keyword.trim().toLowerCase()

  const characterFactionGroups = characters.reduce((result, character) => {
      result[character.faction] ??= {
        name: character.faction,
        members: [],
      }
      result[character.faction].members.push(character)
      return result
    }, {})

  const factionGroups = Array.from(
    new Set([...Object.keys(characterFactionGroups), ...Object.keys(factionProfileMap)]),
  )
    .map((name) => ({
      name,
      members: characterFactionGroups[name]?.members ?? [],
    }))
    .map((group) => ({
      ...group,
      profile: getFactionProfile(group.name),
    }))
    .sort((a, b) => b.members.length - a.members.length || a.name.localeCompare(b.name, 'zh-Hans-CN'))

  const visibleGroups = factionGroups.filter((group) => {
    const searchText = [
      group.name,
      group.profile.category,
      group.profile.summary,
      ...group.profile.tags,
      ...group.profile.focus,
      ...group.members.flatMap((member) => [member.name, member.title, member.role]),
    ]
      .join(' ')
      .toLowerCase()

    return searchText.includes(trimmedKeyword)
  })

  return (
    <>
      <section className="detail-hero">
        <div className="detail-hero__header">
          <div className="detail-hero__stack">
            <span className="detail-hero__eyebrow">Faction Files</span>
            <h1 className="detail-hero__title">势力档案</h1>
            <p className="detail-hero__summary">
              把人物所属阵营整理成独立档案：看代表人物、阵营气质、叙事功能，也方便以后继续补地盘、宗门、王朝和关键事件。
            </p>
          </div>
          <Link className="ghost-link" to="/">
            返回首页
          </Link>
        </div>

        <div className="detail-meta">
          <article className="detail-meta__card">
            <span className="hero-panel__label">阵营数量</span>
            <div>{factionGroups.length}</div>
          </article>
          <article className="detail-meta__card">
            <span className="hero-panel__label">独立势力档案</span>
            <div>{Object.keys(factionProfileMap).length}</div>
          </article>
          <article className="detail-meta__card">
            <span className="hero-panel__label">人物总数</span>
            <div>{characters.length}</div>
          </article>
          <article className="detail-meta__card">
            <span className="hero-panel__label">最大阵营</span>
            <div>{factionGroups[0]?.name}</div>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="section__header">
          <div>
            <div className="section__eyebrow">Search</div>
            <h2 className="section__title">检索势力、人物或标签</h2>
          </div>
          <p className="section__lead">阵营档案会随着人物档案继续扩充，先把骨架搭稳，后面就能像账本一样慢慢添。</p>
        </div>

        <input
          className="search-panel__input"
          type="search"
          placeholder="搜索：落魄山 / 剑气长城 / 陈平安 / 书院"
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
        />
      </section>

      {visibleGroups.length > 0 ? (
        <section className="faction-grid" aria-label="势力档案列表">
          {visibleGroups.map((group) => (
            <article key={group.name} className="faction-card">
              <div className="faction-card__header">
                <div>
                  <span className="tag">{group.profile.category}</span>
                  <h2>{group.name}</h2>
                </div>
                <strong>{group.members.length ? `${group.members.length} 人` : '资料条目'}</strong>
              </div>

              <p>{group.profile.summary}</p>

              <div className="tag-row">
                {group.profile.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <div className="faction-card__focus">
                <span className="hero-panel__label">后续补档重点</span>
                <ul>
                  {group.profile.focus.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              {group.members.length > 0 ? (
                <div className="faction-member-grid">
                  {group.members.map((member) => (
                    <Link key={member.slug} className="faction-member" to={`/characters/${member.slug}`}>
                      <CharacterAvatar character={member} decorative />
                      <span>
                        <strong>{member.name}</strong>
                        <small>{member.title}</small>
                      </span>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="faction-card__empty">此势力先作为原著地点、宗门或王朝线索入库，后续可继续补代表人物。</p>
              )}
            </article>
          ))}
        </section>
      ) : (
        <section className="empty-state">
          <h2 className="empty-state__title">没有匹配势力</h2>
          <p className="empty-state__text">换一个阵营名、人物名或标签试试。</p>
        </section>
      )}
    </>
  )
}

export default FactionsPage
