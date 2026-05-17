import { getCharacterMedia } from '../data/characterMedia.js'

function CharacterAvatar({ character, size = 'relation', decorative = false }) {
  const media = getCharacterMedia(character.slug)
  const label = `${character.name}头像`

  return (
    <div
      className={`portrait-medallion portrait-medallion--${size} ${media ? '' : 'portrait-medallion--fallback'}`.trim()}
      aria-hidden={decorative ? 'true' : undefined}
    >
      {media ? (
        <img className="portrait-medallion__image" src={media.portrait} alt={decorative ? '' : label} />
      ) : (
        <span className="portrait-medallion__fallback">{character.name.slice(0, 1)}</span>
      )}
    </div>
  )
}

export default CharacterAvatar
