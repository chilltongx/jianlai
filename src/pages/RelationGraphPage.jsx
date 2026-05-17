import { useState } from 'react'
import { Link } from 'react-router-dom'
import CharacterAvatar from '../components/CharacterAvatar.jsx'
import { characterMap, characters } from '../data/characters.js'

function RelationGraphPage() {
  const [activeSlug, setActiveSlug] = useState('chen-ping-an')
  const [keyword, setKeyword] = useState('')
  const activeCharacter = characterMap.get(activeSlug) ?? characters[0]
  const trimmedKeyword = keyword.trim().toLowerCase()

  const outgoingConnections = activeCharacter.relationships
    .map((relationship) => ({
      relationship,
      target: relationship.slug ? characterMap.get(relationship.slug) : null,
      direction: 'outgoing',
    }))
    .filter((item) => item.target)

  const incomingConnections = characters
    .filter((character) => character.slug !== activeCharacter.slug)
    .flatMap((character) =>
      character.relationships
        .filter((relationship) => relationship.slug === activeCharacter.slug)
        .map((relationship) => ({
          relationship: {
            ...relationship,
            type: `${relationship.type} / 反向`,
            note: `${character.name} 档案中提到 ${activeCharacter.name}：${relationship.note}`,
          },
          target: character,
          direction: 'incoming',
        })),
    )

  const dedupedConnections = Object.values(
    [...outgoingConnections, ...incomingConnections].reduce((result, item) => {
      result[item.target.slug] ??= item
      return result
    }, {}),
  )

  const visibleCharacters = characters.filter((character) => {
    const searchText = [character.name, character.title, character.faction, character.role, character.summary]
      .join(' ')
      .toLowerCase()

    return searchText.includes(trimmedKeyword)
  })

  const edgeCount = characters.reduce((count, character) => count + character.relationships.length, 0)
  const relationshipTypes = Object.values(
    characters.reduce((result, character) => {
      character.relationships.forEach((relationship) => {
        result[relationship.type] ??= {
          type: relationship.type,
          count: 0,
        }
        result[relationship.type].count += 1
      })
      return result
    }, {}),
  ).sort((a, b) => b.count - a.count)

  return (
    <>
      <section className="detail-hero">
        <div className="detail-hero__header">
          <div className="detail-hero__stack">
            <span className="detail-hero__eyebrow">Relationship Map</span>
            <h1 className="detail-hero__title">关系图谱</h1>
            <p className="detail-hero__summary">
              以人物为中心查看已录入关系：谁是引路人，谁是同门、知己、旧友或对照人物。现在先做交互式图谱骨架，后续可继续扩成完整网络。
            </p>
          </div>
          <Link className="ghost-link" to="/">
            返回首页
          </Link>
        </div>

        <div className="detail-meta">
          <article className="detail-meta__card">
            <span className="hero-panel__label">人物节点</span>
            <div>{characters.length}</div>
          </article>
          <article className="detail-meta__card">
            <span className="hero-panel__label">关系边</span>
            <div>{edgeCount}</div>
          </article>
          <article className="detail-meta__card">
            <span className="hero-panel__label">当前中心</span>
            <div>{activeCharacter.name}</div>
          </article>
          <article className="detail-meta__card">
            <span className="hero-panel__label">直接关联</span>
            <div>{dedupedConnections.length}</div>
          </article>
        </div>
      </section>

      <section className="graph-layout">
        <aside className="graph-sidebar">
          <h2>选择中心人物</h2>
          <input
            className="search-panel__input"
            type="search"
            placeholder="搜索人物、阵营或身份"
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
          />
          <div className="graph-character-list">
            {visibleCharacters.map((character) => (
              <button
                key={character.slug}
                className={`graph-character ${activeCharacter.slug === character.slug ? 'graph-character--active' : ''}`.trim()}
                type="button"
                onClick={() => setActiveSlug(character.slug)}
              >
                <CharacterAvatar character={character} decorative />
                <span>
                  <strong>{character.name}</strong>
                  <small>{character.title}</small>
                </span>
              </button>
            ))}
          </div>
        </aside>

        <section className="graph-board" aria-label={`${activeCharacter.name} 的关系图谱`}>
          <article className="graph-focus-node">
            <CharacterAvatar character={activeCharacter} size="detail" />
            <div>
              <span className="tag">{activeCharacter.faction}</span>
              <h2>{activeCharacter.name}</h2>
              <p>{activeCharacter.summary}</p>
              <Link className="ghost-link" to={`/characters/${activeCharacter.slug}`}>
                打开人物档案
              </Link>
            </div>
          </article>

          <div className="relationship-spokes">
            {dedupedConnections.length ? (
              dedupedConnections.map(({ relationship, target, direction }) => (
                <Link
                  key={`${target.slug}-${direction}`}
                  className="relationship-spoke"
                  to={`/characters/${target.slug}`}
                >
                  <span className="relationship-spoke__line" aria-hidden="true" />
                  <CharacterAvatar character={target} decorative />
                  <span className="relationship-spoke__body">
                    <strong>{target.name}</strong>
                    <em>{relationship.type}</em>
                    <small>{relationship.note}</small>
                  </span>
                </Link>
              ))
            ) : (
              <p className="graph-empty">这个人物还没有录入可跳转关系，后续补档时可以继续加。</p>
            )}
          </div>
        </section>

        <aside className="graph-sidebar graph-sidebar--compact">
          <h2>关系类型</h2>
          <div className="relation-type-list">
            {relationshipTypes.slice(0, 14).map((item) => (
              <span key={item.type}>
                <strong>{item.type}</strong>
                <small>{item.count}</small>
              </span>
            ))}
          </div>
        </aside>
      </section>
    </>
  )
}

export default RelationGraphPage
