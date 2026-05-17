import { chapterArcs, chapterIndex } from './chapterIndex.js'
import { characters } from './characters.js'
import { classicalQuotes } from './classicalQuotes.js'
import { factionProfileMap } from './factionProfiles.js'
import { keyQuotes } from './keyQuotes.js'
import { majorEvents } from './majorEvents.js'
import { objectArchive } from './objectArchive.js'
import { places } from './placeArchive.js'
import { timelineRecords } from './timelineRecords.js'

const typeOrder = ['人物', '地点', '大事件', '章节', '名物', '语录', '时间线', '势力']

const toText = (value) => {
  if (Array.isArray(value)) return value.map(toText).join(' ')
  if (value && typeof value === 'object') return Object.values(value).map(toText).join(' ')
  return value == null ? '' : String(value)
}

const normalize = (value) => toText(value).toLowerCase()
const chapterArcMap = new Map(chapterArcs.map((arc) => [arc.name, arc]))

const createEntry = ({ type, title, subtitle, summary, to, tags = [], payload = [] }) => ({
  type,
  title,
  subtitle,
  summary,
  to,
  tags,
  searchText: normalize([type, title, subtitle, summary, tags, payload]),
})

export const searchTypeOrder = typeOrder

export const searchIndex = [
  ...characters.map((character) =>
    createEntry({
      type: '人物',
      title: character.name,
      subtitle: `${character.faction} / ${character.role}`,
      summary: character.summary,
      to: `/characters/${character.slug}`,
      tags: character.keywords,
      payload: [
        character.title,
        character.subtitle,
        character.homeland,
        character.status,
        character.archiveEntries,
        character.highlights,
        character.relationships,
      ],
    }),
  ),
  ...places.map((place) =>
    createEntry({
      type: '地点',
      title: place.name,
      subtitle: `${place.category} / ${place.region}`,
      summary: place.summary,
      to: `/geography?place=${encodeURIComponent(place.slug)}`,
      tags: place.tags,
      payload: [place.significance, place.relatedCharacters, place.relatedEvents],
    }),
  ),
  ...majorEvents.map((event) =>
    createEntry({
      type: '大事件',
      title: event.name,
      subtitle: `${event.stage} / ${event.locations}`,
      summary: event.summary,
      to: `/events/${event.slug}`,
      tags: event.keywords,
      payload: [event.title, event.scope, event.cast, event.timeline, event.aftermath],
    }),
  ),
  ...chapterIndex.map((chapter) =>
    createEntry({
      type: '章节',
      title: chapter.title,
      subtitle: `${chapter.arc} / 第 ${chapter.order} 章`,
      summary: `高频人物：${chapter.keyCharacters.map((item) => item.name).join('、')}`,
      to: '/chapters',
      tags: [
        chapter.arc,
        ...(chapterArcMap.get(chapter.arc)?.keywords ?? []),
        ...chapter.keyCharacters.map((item) => item.name),
      ],
      payload: [chapterArcMap.get(chapter.arc)?.summary, chapter.keyCharacters, chapter.totalCharacterMentions],
    }),
  ),
  ...objectArchive.map((item) =>
    createEntry({
      type: '名物',
      title: item.name,
      subtitle: item.category,
      summary: item.summary,
      to: '/objects',
      tags: item.tags,
      payload: [item.meaning, item.relatedCharacters, item.relatedEvents],
    }),
  ),
  ...keyQuotes.map((item) =>
    createEntry({
      type: '语录',
      title: item.quote,
      subtitle: `${item.category} / ${item.speaker}`,
      summary: item.scene,
      to: '/key-quotes',
      tags: item.tags,
      payload: [item.quoteType, item.interpretation, item.chapterHint, item.relatedSlugs],
    }),
  ),
  ...classicalQuotes.map((item) =>
    createEntry({
      type: '语录',
      title: item.quote,
      subtitle: `${item.category} / ${item.source}`,
      summary: item.jianlaiReading,
      to: '/knowledge',
      tags: item.tags,
      payload: [item.plain, item.insight, item.terms, item.related],
    }),
  ),
  ...timelineRecords.map((record) =>
    createEntry({
      type: '时间线',
      title: record.title,
      subtitle: `${record.phase} / ${record.marker}`,
      summary: record.summary,
      to: '/timeline',
      tags: record.tags,
      payload: [record.relatedCharacters, record.relatedEvents],
    }),
  ),
  ...Object.entries(factionProfileMap).map(([name, profile]) =>
    createEntry({
      type: '势力',
      title: name,
      subtitle: profile.category,
      summary: profile.summary,
      to: '/factions',
      tags: profile.tags,
      payload: profile.focus,
    }),
  ),
]

export function searchArchive(query, activeType = '全部') {
  const keyword = query.trim().toLowerCase()
  const matchesType = (entry) => activeType === '全部' || entry.type === activeType

  if (!keyword) return searchIndex.filter(matchesType).slice(0, 24)

  return searchIndex
    .filter((entry) => matchesType(entry) && entry.searchText.includes(keyword))
    .sort((a, b) => {
      const aTitle = a.title.toLowerCase().includes(keyword) ? 0 : 1
      const bTitle = b.title.toLowerCase().includes(keyword) ? 0 : 1
      if (aTitle !== bTitle) return aTitle - bTitle
      return typeOrder.indexOf(a.type) - typeOrder.indexOf(b.type)
    })
}
