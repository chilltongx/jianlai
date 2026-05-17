import { Link } from 'react-router-dom'
import { getCharacterMedia } from '../data/characterMedia.js'

function CharacterCard({ character }) {
  const media = getCharacterMedia(character.slug)

  return (
    <Link
      className="card card--link"
      to={`/characters/${character.slug}`}
      aria-label={`查看 ${character.name} 的人物档案`}
    >
      <div className="card__head">
        <div className="card__identity">
          {media ? (
            <div className="portrait-medallion portrait-medallion--card" aria-hidden="true">
              <img className="portrait-medallion__image" src={media.portrait} alt="" />
            </div>
          ) : null}

          <div className="card__name">
            <span className="tag">{character.faction}</span>
            <h3 className="card__title">{character.name}</h3>
            <span className="card__subtitle">{character.title}</span>
          </div>
        </div>
        <span className="tag tag--outline">{character.role}</span>
      </div>

      <p className="card__summary">{character.summary}</p>

      <div className="meta-list">
        <div className="meta-list__item">
          <span className="meta-list__label">出身</span>
          <span className="meta-list__value">{character.homeland}</span>
        </div>
        <div className="meta-list__item">
          <span className="meta-list__label">状态</span>
          <span className="meta-list__value">{character.status}</span>
        </div>
        <div className="meta-list__item">
          <span className="meta-list__label">关键词</span>
          <span className="meta-list__value">{character.keywords.slice(0, 3).join(' / ')}</span>
        </div>
      </div>

      <div className="card__footer">
        <div className="tag-row" aria-label={`${character.name} 关键词`}>
          {character.keywords.slice(0, 2).map((keyword) => (
            <span key={keyword}>{keyword}</span>
          ))}
        </div>
        <span className="card__link">
          查看人物档案
        </span>
      </div>
    </Link>
  )
}

export default CharacterCard
