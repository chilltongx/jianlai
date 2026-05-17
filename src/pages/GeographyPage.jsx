import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { chapterIndex } from '../data/chapterIndex.js'
import { characterMap } from '../data/characters.js'
import { factionProfileMap } from '../data/factionProfiles.js'
import { baopingDetailedMap, haoranDynastyMarkers, haoranWorldRegions } from '../data/haoranMap.js'
import { majorEventMap } from '../data/majorEvents.js'
import { placeCategoryOrder, placeMap, places } from '../data/placeArchive.js'

const allCategoriesLabel = '全部地域'

const getBaopingSiteIcon = (kind) => {
  if (kind.includes('山') || kind.includes('岳')) return 'mountain'
  if (kind.includes('书院')) return 'academy'
  if (kind.includes('海') || kind.includes('渡')) return 'port'
  if (kind.includes('湖')) return 'lake'
  if (kind.includes('王朝')) return 'dynasty'
  return 'town'
}

function GeographyContent({ initialPlace }) {
  const initialBaopingSite = initialPlace
    ? baopingDetailedMap.sites.find((site) => site.placeSlug === initialPlace.slug)
    : null
  const initialBaopingRegion =
    initialPlace && !initialBaopingSite
      ? baopingDetailedMap.regions.find((region) => region.relatedPlaces.includes(initialPlace.slug))
      : null
  const initialBaopingSelection = initialBaopingSite
    ? { type: 'site', slug: initialBaopingSite.slug }
    : initialBaopingRegion
      ? { type: 'region', slug: initialBaopingRegion.slug }
      : { type: 'site', slug: 'site-lizhu' }
  const [keyword, setKeyword] = useState(initialPlace?.name ?? '')
  const [activeCategory, setActiveCategory] = useState(initialPlace?.category ?? allCategoriesLabel)
  const [activeRegionSlug, setActiveRegionSlug] = useState('zhongtu-shenzhou')
  const [activeDynastySlug, setActiveDynastySlug] = useState('dali-dynasty')
  const [activeBaopingType, setActiveBaopingType] = useState(initialBaopingSelection.type)
  const [activeBaopingSlug, setActiveBaopingSlug] = useState(initialBaopingSelection.slug)
  const trimmedKeyword = keyword.trim().toLowerCase()
  const activeRegion =
    haoranWorldRegions.find((region) => region.slug === activeRegionSlug) ?? haoranWorldRegions[0]
  const activeDynasty =
    haoranDynastyMarkers.find((marker) => marker.slug === activeDynastySlug) ?? null
  const activeRegionDynasties = haoranDynastyMarkers.filter(
    (marker) => marker.regionSlug === activeRegion.slug,
  )
  const activeMapPlaces = activeRegion.relatedPlaces
    .map((slug) => placeMap.get(slug))
    .filter(Boolean)
  const activeMapCharacterSlugs = [
    ...new Set(activeDynasty?.relatedCharacters ?? activeRegion.relatedCharacters),
  ]
  const activeMapCharacters = activeMapCharacterSlugs
    .map((slug) => characterMap.get(slug))
    .filter(Boolean)
  const activeMapEvents = [
    ...new Map(
      activeMapPlaces
        .flatMap((place) => place.relatedEvents)
        .map((slug) => majorEventMap.get(slug))
        .filter(Boolean)
        .map((event) => [event.slug, event]),
    ).values(),
  ]
  const activeMapFactions = [
    ...new Map(
      activeMapCharacters
        .map((character) => [character.faction, factionProfileMap[character.faction]])
        .filter(([, profile]) => profile)
        .map(([name, profile]) => [name, profile]),
    ).entries(),
  ]
  const activeMapChapters = chapterIndex
    .filter((chapter) =>
      chapter.keyCharacters.some((character) => activeMapCharacterSlugs.includes(character.slug)),
    )
    .slice(0, 4)
  const baopingEntryCollections = {
    region: baopingDetailedMap.regions,
    site: baopingDetailedMap.sites,
    route: baopingDetailedMap.routes,
  }
  const activeBaopingEntry =
    baopingEntryCollections[activeBaopingType].find((entry) => entry.slug === activeBaopingSlug) ??
    baopingDetailedMap.sites[0]
  const activeBaopingCharacters = (activeBaopingEntry.relatedCharacters ?? [])
    .map((slug) => characterMap.get(slug))
    .filter(Boolean)
  const activeBaopingEvents = (activeBaopingEntry.relatedEvents ?? [])
    .map((slug) => majorEventMap.get(slug))
    .filter(Boolean)
  const activeBaopingPlaces = (activeBaopingEntry.relatedPlaces ?? [])
    .map((slug) => placeMap.get(slug))
    .filter(Boolean)
  const activeBaopingRegionSites =
    activeBaopingType === 'region'
      ? baopingDetailedMap.sites.filter((site) => site.regionSlug === activeBaopingEntry.slug)
      : []
  const selectBaopingEntry = (type, slug) => {
    setActiveBaopingType(type)
    setActiveBaopingSlug(slug)
  }

  const visiblePlaces = places.filter((place) => {
    const matchesCategory = activeCategory === allCategoriesLabel || place.category === activeCategory
    const searchText = [
      place.name,
      place.category,
      place.region,
      place.summary,
      place.significance,
      ...place.tags,
    ]
      .join(' ')
      .toLowerCase()

    return matchesCategory && searchText.includes(trimmedKeyword)
  })

  const relatedCharacterCount = new Set(places.flatMap((place) => place.relatedCharacters)).size
  const relatedEventCount = new Set(places.flatMap((place) => place.relatedEvents)).size

  return (
    <>
      <section className="detail-hero">
        <div className="detail-hero__header">
          <div className="detail-hero__stack">
            <span className="detail-hero__eyebrow">World Atlas</span>
            <h1 className="detail-hero__title">地理志</h1>
            <p className="detail-hero__summary">
              把《剑来》的地点按小镇、山头、城池、天下和战场整理起来。人物从哪里来，事件在哪里发生，世界格局就会清楚很多。
            </p>
          </div>
          <Link className="ghost-link" to="/">
            返回首页
          </Link>
        </div>

        <div className="detail-meta">
          <article className="detail-meta__card">
            <span className="hero-panel__label">地点档案</span>
            <div>{places.length}</div>
          </article>
          <article className="detail-meta__card">
            <span className="hero-panel__label">地域类型</span>
            <div>{placeCategoryOrder.length}</div>
          </article>
          <article className="detail-meta__card">
            <span className="hero-panel__label">关联人物</span>
            <div>{relatedCharacterCount}</div>
          </article>
          <article className="detail-meta__card">
            <span className="hero-panel__label">关联事件</span>
            <div>{relatedEventCount}</div>
          </article>
        </div>
      </section>

      <section className="section" id="baoping-map">
        <div className="section__header">
          <div>
            <div className="section__eyebrow">Baoping Continent Map</div>
            <h2 className="section__title">宝瓶洲详图</h2>
          </div>
          <p className="section__lead">
            这张图用世界地图式的分区、点位和路线，把宝瓶洲早期主线最密集的地点放在同一张图上。
            它是原创阅读示意图，不等同于官方精确地图；重点是帮助看清大骊、龙泉旧地、书院路、书简湖、朱荧东部和东南海路的相对关系。
          </p>
        </div>

        <div className="baoping-map-shell">
          <div className="baoping-map-stage">
            <svg className="baoping-map" viewBox="0 0 1100 720" role="img" aria-label="宝瓶洲详细阅读示意地图">
              <defs>
                <linearGradient id="baopingSea" x1="0" x2="1" y1="0" y2="1">
                  <stop offset="0%" stopColor="#f7efd8" />
                  <stop offset="52%" stopColor="#fff8e6" />
                  <stop offset="100%" stopColor="#eadfbd" />
                </linearGradient>
                <linearGradient id="baopingLand" x1="0" x2="1" y1="0" y2="1">
                  <stop offset="0%" stopColor="#fbf4d5" />
                  <stop offset="100%" stopColor="#dfe9bd" />
                </linearGradient>
                <pattern id="baopingPaperGrain" width="28" height="28" patternUnits="userSpaceOnUse">
                  <path d="M0 12 C7 10 12 16 20 12 S26 11 28 14" stroke="#7d6f4d" strokeOpacity="0.08" strokeWidth="1" fill="none" />
                  <circle cx="7" cy="6" r="1" fill="#7d6f4d" fillOpacity="0.07" />
                  <circle cx="22" cy="21" r="1.2" fill="#7d6f4d" fillOpacity="0.06" />
                </pattern>
                <filter id="baopingCoastShadow" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="0" dy="12" stdDeviation="10" floodColor="#8b6d3f" floodOpacity="0.18" />
                </filter>
                <symbol id="baopingIconMountain" viewBox="-18 -18 36 36">
                  <path d="M-15 10 L-4 -10 L3 3 L9 -8 L17 10 Z" />
                  <path d="M-4 -10 L-1 -2 L3 3 M9 -8 L11 0 L14 5" />
                </symbol>
                <symbol id="baopingIconDynasty" viewBox="-18 -18 36 36">
                  <path d="M-14 10 H14 V-2 L10 -2 V-8 H4 V-2 H-4 V-8 H-10 V-2 H-14 Z" />
                  <path d="M-16 10 H16 M-9 10 V2 H-3 V10 M3 10 V2 H9 V10" />
                </symbol>
                <symbol id="baopingIconAcademy" viewBox="-18 -18 36 36">
                  <path d="M-14 10 H14 V-5 L0 -13 L-14 -5 Z" />
                  <path d="M-10 10 V-3 M-3 10 V-7 M4 10 V-7 M11 10 V-3 M-16 10 H16" />
                </symbol>
                <symbol id="baopingIconPort" viewBox="-18 -18 36 36">
                  <path d="M-10 8 C-4 12 8 12 14 8 L10 14 H-12 Z" />
                  <path d="M-2 6 V-12 L10 4 Z M-2 -10 L-10 4 H-2" />
                </symbol>
                <symbol id="baopingIconLake" viewBox="-18 -18 36 36">
                  <path d="M-15 -2 C-9 -6 -5 2 1 -2 S11 -6 16 -2 M-15 7 C-9 3 -5 11 1 7 S11 3 16 7" />
                </symbol>
                <symbol id="baopingIconTown" viewBox="-18 -18 36 36">
                  <path d="M-14 8 H-4 V-4 L-9 -9 L-14 -4 Z M2 8 H14 V-2 L8 -8 L2 -2 Z" />
                  <path d="M-10 8 V2 H-7 V8 M7 8 V2 H10 V8" />
                </symbol>
              </defs>

              <rect className="baoping-map__sea" x="20" y="18" width="1060" height="684" rx="42" />
              <rect className="baoping-map__paper-grain" x="20" y="18" width="1060" height="684" rx="42" />
              <g className="baoping-map__title-card" aria-hidden="true">
                <path d="M408 34 H692 L716 72 L692 110 H408 L384 72 Z" />
                <text x="550" y="82">宝瓶洲舆图</text>
              </g>
              <g className="baoping-map__clouds" aria-hidden="true">
                <path d="M94 92 C116 70 140 92 128 110 C152 102 166 126 144 138 H84 C58 136 62 106 92 112 C82 102 84 96 94 92 Z" />
                <path d="M908 118 C930 94 960 118 946 136 C974 126 990 154 962 168 H888 C862 166 866 134 900 140 C890 130 894 122 908 118 Z" />
                <path d="M122 562 C144 540 174 562 158 582 C184 572 202 600 174 614 H104 C80 612 84 584 112 588 C102 578 108 568 122 562 Z" />
              </g>
              <g className="baoping-map__waves" aria-hidden="true">
                <path d="M74 184 C92 170 112 198 132 184 S170 170 190 184" />
                <path d="M874 234 C892 220 912 248 932 234 S970 220 990 234" />
                <path d="M842 644 C862 630 882 658 904 644 S942 630 962 644" />
                <path d="M110 410 C128 396 148 424 168 410 S206 396 226 410" />
              </g>
              <text className="baoping-map__sea-label" x="172" y="626">
                西南远游诸国
              </text>
              <text className="baoping-map__sea-label" x="880" y="624">
                东南海路
              </text>

              <path className="baoping-map__land" d={baopingDetailedMap.outline} />
              <path className="baoping-map__coastline" d={baopingDetailedMap.outline} />
              <path className="baoping-map__inner-coastline" d="M494 74 C610 92 754 150 836 274 C896 364 880 496 788 584 C692 674 506 666 366 602 C238 544 172 414 208 300 C246 178 358 96 494 74 Z" />
              <path className="baoping-map__river" d="M590 178 C560 254 578 330 536 402 C500 462 514 536 474 612" />
              <path className="baoping-map__river baoping-map__river--east" d="M650 290 C704 340 706 406 682 486 C732 520 790 532 852 512" />

              {baopingDetailedMap.regions.map((region) => (
                <g
                  key={region.slug}
                  className={`baoping-map__region ${activeBaopingType === 'region' && activeBaopingSlug === region.slug ? 'baoping-map__region--active' : ''}`.trim()}
                  role="button"
                  tabIndex="0"
                  onClick={() => selectBaopingEntry('region', region.slug)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      selectBaopingEntry('region', region.slug)
                    }
                  }}
                >
                  <polygon points={region.points} />
                  <text x={region.label.x} y={region.label.y}>
                    {region.name}
                  </text>
                </g>
              ))}

              {baopingDetailedMap.routes.map((route) => (
                <g
                  key={route.slug}
                  className={`baoping-map__route-group ${activeBaopingType === 'route' && activeBaopingSlug === route.slug ? 'baoping-map__route-group--active' : ''}`.trim()}
                  role="button"
                  tabIndex="0"
                  onClick={() => selectBaopingEntry('route', route.slug)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      selectBaopingEntry('route', route.slug)
                    }
                  }}
                >
                  <path d={route.path} />
                </g>
              ))}

              {baopingDetailedMap.sites.map((site) => (
                <g
                  key={site.slug}
                  className={`baoping-map__site baoping-map__site--${getBaopingSiteIcon(site.kind)} ${activeBaopingType === 'site' && activeBaopingSlug === site.slug ? 'baoping-map__site--active' : ''}`.trim()}
                  role="button"
                  tabIndex="0"
                  onClick={() => selectBaopingEntry('site', site.slug)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      selectBaopingEntry('site', site.slug)
                    }
                  }}
                >
                  <circle cx={site.x} cy={site.y} r="17" />
                  <use
                    href={`#baopingIcon${getBaopingSiteIcon(site.kind)[0].toUpperCase()}${getBaopingSiteIcon(site.kind).slice(1)}`}
                    x={site.x - 15}
                    y={site.y - 15}
                    width="30"
                    height="30"
                  />
                  <text x={site.label.x} y={site.label.y}>
                    {site.name}
                  </text>
                </g>
              ))}

              <g className="baoping-map__compass" aria-hidden="true">
                <circle cx="1000" cy="94" r="38" />
                <path d="M1000 50 L1010 94 L1000 138 L990 94 Z" />
                <text x="1000" y="46">
                  北
                </text>
              </g>
              <g className="baoping-map__scale" aria-hidden="true">
                <path d="M90 654 H238" />
                <path d="M90 646 V662 M164 646 V662 M238 646 V662" />
                <text x="164" y="682">
                  阅读比例尺
                </text>
              </g>
            </svg>
          </div>

          <aside className="baoping-map-panel">
            <span className="tag">
              {activeBaopingEntry.kind} / {activeBaopingType === 'route' ? '路线' : activeBaopingType === 'region' ? '分区' : '点位'}
            </span>
            <h3>{activeBaopingEntry.name}</h3>
            <p>{activeBaopingEntry.summary}</p>

            {'note' in activeBaopingEntry ? (
              <div className="place-card__note">
                <span className="hero-panel__label">制图说明</span>
                <p>{activeBaopingEntry.note}</p>
              </div>
            ) : null}

            <div className="tag-row">
              {activeBaopingEntry.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>

            {activeBaopingCharacters.length ? (
              <div className="lore-link-block">
                <span className="hero-panel__label">关联人物</span>
                <div className="lore-link-row">
                  {activeBaopingCharacters.map((character) => (
                    <Link key={character.slug} to={`/characters/${character.slug}`}>
                      {character.name}
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}

            {activeBaopingEvents.length ? (
              <div className="lore-link-block">
                <span className="hero-panel__label">关联事件</span>
                <div className="lore-link-row">
                  {activeBaopingEvents.map((event) => (
                    <Link key={event.slug} to={`/events/${event.slug}`}>
                      {event.name}
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}

            {activeBaopingPlaces.length ? (
              <div className="lore-link-block">
                <span className="hero-panel__label">地点档案</span>
                <div className="lore-link-row">
                  {activeBaopingPlaces.map((place) => (
                    <button
                      key={place.slug}
                      className="map-place-button"
                      type="button"
                      onClick={() => {
                        setKeyword(place.name)
                        setActiveCategory(place.category)
                      }}
                    >
                      {place.name}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            {activeBaopingType === 'site' && activeBaopingEntry.placeSlug ? (
              <button
                className="baoping-map-panel__primary"
                type="button"
                onClick={() => {
                  const place = placeMap.get(activeBaopingEntry.placeSlug)
                  if (!place) return
                  setKeyword(place.name)
                  setActiveCategory(place.category)
                }}
              >
                在下方地点档案中定位
              </button>
            ) : null}

            {activeBaopingRegionSites.length ? (
              <div className="lore-link-block">
                <span className="hero-panel__label">本区点位</span>
                <div className="baoping-site-list">
                  {activeBaopingRegionSites.map((site) => (
                    <button
                      key={site.slug}
                      className="baoping-site-button"
                      type="button"
                      onClick={() => selectBaopingEntry('site', site.slug)}
                    >
                      <strong>{site.name}</strong>
                      <small>{site.kind}</small>
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="baoping-map-legend" aria-label="宝瓶洲详图图例">
              <span><i className="baoping-map-legend__dot baoping-map-legend__dot--dynasty" />王朝/国家</span>
              <span><i className="baoping-map-legend__dot baoping-map-legend__dot--mountain" />山头宗门</span>
              <span><i className="baoping-map-legend__line" />远游/战线</span>
            </div>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="section__header">
          <div>
            <div className="section__eyebrow">Haoran World Map</div>
            <h2 className="section__title">浩然天下九洲示意图</h2>
          </div>
          <p className="section__lead">
            这是一张原创阅读示意图，用来帮助理解九洲和剑气长城的大致关系；不是官方地图，也不追求精确比例。
            现在加了一层王朝/国家标记，位置按原文可确认的洲域和方向关系做相对落位。
          </p>
        </div>

        <div className="haoran-map-shell">
          <div className="haoran-map-stage">
            <svg className="haoran-map" viewBox="0 0 1000 700" role="img" aria-label="浩然天下九洲示意地图">
              <defs>
                <linearGradient id="mapSea" x1="0" x2="1" y1="0" y2="1">
                  <stop offset="0%" stopColor="#d9c48f" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#2c6a63" stopOpacity="0.18" />
                </linearGradient>
                <filter id="mapShadow" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="0" dy="16" stdDeviation="14" floodColor="#463018" floodOpacity="0.18" />
                </filter>
              </defs>
              <rect className="haoran-map__sea" x="22" y="18" width="956" height="662" rx="42" />
              <path
                className="haoran-map__route"
                d="M210 238 C325 320, 445 290, 515 308 S675 390, 750 424"
              />
              <path
                className="haoran-map__route haoran-map__route--war"
                d="M750 424 C710 500, 616 574, 495 651"
              />
              {haoranWorldRegions.map((region) => (
                <g
                  key={region.slug}
                  className={`haoran-map__region ${activeRegion.slug === region.slug ? 'haoran-map__region--active' : ''}`.trim()}
                  role="button"
                  tabIndex="0"
                  onClick={() => {
                    setActiveRegionSlug(region.slug)
                    setActiveDynastySlug('')
                  }}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      setActiveRegionSlug(region.slug)
                      setActiveDynastySlug('')
                    }
                  }}
                >
                  <polygon points={region.points} />
                  <text x={region.label.x} y={region.label.y}>
                    {region.name}
                  </text>
                </g>
              ))}
              {haoranDynastyMarkers.map((marker) => (
                <g
                  key={marker.slug}
                  className={`haoran-map__marker ${activeDynasty?.slug === marker.slug ? 'haoran-map__marker--active' : ''}`.trim()}
                  role="button"
                  tabIndex="0"
                  aria-label={`查看${marker.name}落位`}
                  onClick={(event) => {
                    event.stopPropagation()
                    setActiveRegionSlug(marker.regionSlug)
                    setActiveDynastySlug(marker.slug)
                  }}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      setActiveRegionSlug(marker.regionSlug)
                      setActiveDynastySlug(marker.slug)
                    }
                  }}
                >
                  <circle cx={marker.x} cy={marker.y} r={marker.kind === '王朝' ? 7 : 5} />
                  <text x={marker.label.x} y={marker.label.y}>
                    {marker.name}
                  </text>
                </g>
              ))}
              <text className="haoran-map__wild-label" x="500" y="690">
                蛮荒天下方向
              </text>
            </svg>
          </div>

          <aside className="haoran-map-panel">
            <span className="tag">
              {activeDynasty ? `${activeRegion.name} / ${activeDynasty.kind}` : activeRegion.kind}
            </span>
            <h3>{activeDynasty?.name ?? activeRegion.name}</h3>
            <p>{activeDynasty?.summary ?? activeRegion.summary}</p>
            {activeDynasty ? (
              <>
                <div className="place-card__note">
                  <span className="hero-panel__label">落位说明</span>
                  <p>{activeDynasty.placement}</p>
                </div>
                <div className="place-card__note">
                  <span className="hero-panel__label">依据摘要</span>
                  <ul className="dynasty-evidence-list">
                    {activeDynasty.evidence.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="tag-row">
                  {activeDynasty.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </>
            ) : (
              <>
                <div className="place-card__note">
                  <span className="hero-panel__label">制图说明</span>
                  <p>{activeRegion.note}</p>
                </div>
                <div className="tag-row">
                  {activeRegion.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </>
            )}

            <div className="lore-link-block">
              <span className="hero-panel__label">关联人物</span>
              <div className="lore-link-row">
                {activeMapCharacters.map((character) => (
                  <Link key={character.slug} to={`/characters/${character.slug}`}>
                    {character.name}
                  </Link>
                ))}
              </div>
            </div>

            {activeMapEvents.length ? (
              <div className="lore-link-block">
                <span className="hero-panel__label">相关大事件</span>
                <div className="lore-link-row">
                  {activeMapEvents.map((event) => (
                    <Link key={event.slug} to={`/events/${event.slug}`}>
                      {event.name}
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}

            {activeMapFactions.length ? (
              <div className="map-insight-grid">
                {activeMapFactions.slice(0, 3).map(([name, profile]) => (
                  <article key={name} className="map-insight-card">
                    <span className="hero-panel__label">相关势力</span>
                    <strong>{name}</strong>
                    <p>{profile.category}</p>
                  </article>
                ))}
              </div>
            ) : null}

            {activeMapChapters.length ? (
              <div className="lore-link-block">
                <span className="hero-panel__label">章节入口</span>
                <div className="map-chapter-list">
                  {activeMapChapters.map((chapter) => (
                    <Link key={chapter.id} to="/chapters">
                      <strong>{chapter.title}</strong>
                      <span>{chapter.arc}</span>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="lore-link-block">
              <span className="hero-panel__label">{activeRegion.name}已落位王朝/国家</span>
              <div className="dynasty-marker-list">
                {activeRegionDynasties.length ? (
                  activeRegionDynasties.map((marker) => (
                    <button
                      key={marker.slug}
                      className={`dynasty-marker-button ${activeDynasty?.slug === marker.slug ? 'dynasty-marker-button--active' : ''}`.trim()}
                      type="button"
                      onClick={() => setActiveDynastySlug(marker.slug)}
                    >
                      <strong>{marker.name}</strong>
                      <small>{marker.kind}</small>
                    </button>
                  ))
                ) : (
                  <span className="dynasty-marker-empty">这一区域暂未放入可确认王朝标记。</span>
                )}
              </div>
            </div>

            {!activeDynasty ? (
              <div className="lore-link-block">
                <span className="hero-panel__label">网站内地点档案</span>
                <div className="lore-link-row">
                  {activeMapPlaces.map((place) => (
                    <button
                      key={place.slug}
                      className="map-place-button"
                      type="button"
                      onClick={() => {
                        setKeyword(place.name)
                        setActiveCategory(place.category)
                      }}
                    >
                      {place.name}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="section__header">
          <div>
            <div className="section__eyebrow">Search</div>
            <h2 className="section__title">按地点、地域或关键词检索</h2>
          </div>
          <p className="section__lead">比如搜“落魄山”“剑气长城”“宝瓶洲”“问心”，可以快速定位对应地点。</p>
        </div>

        <div className="search-panel">
          <input
            className="search-panel__input"
            type="search"
            placeholder="搜索地点名、地域、人物线索或关键词"
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
          />

          <div className="filter-row" role="toolbar" aria-label="地域类型筛选">
            {[allCategoriesLabel, ...placeCategoryOrder].map((category) => (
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

      <section className="atlas-layout">
        <aside className="atlas-map-panel">
          <h2>地域骨架</h2>
          <div className="atlas-region-list">
            {placeCategoryOrder.map((category) => {
              const count = places.filter((place) => place.category === category).length

              return (
                <button
                  key={category}
                  className={`atlas-region ${activeCategory === category ? 'atlas-region--active' : ''}`.trim()}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                >
                  <strong>{category}</strong>
                  <span>{count} 个地点</span>
                </button>
              )
            })}
          </div>
        </aside>

        {visiblePlaces.length > 0 ? (
          <section className="place-grid" aria-label="地点档案列表">
            {visiblePlaces.map((place) => (
              <article key={place.slug} className="place-card">
                <div className="place-card__header">
                  <div>
                    <span className="tag">{place.category}</span>
                    <h2>{place.name}</h2>
                    <small>{place.region}</small>
                  </div>
                </div>

                <p>{place.summary}</p>

                <div className="place-card__note">
                  <span className="hero-panel__label">叙事作用</span>
                  <p>{place.significance}</p>
                </div>

                <div className="tag-row">
                  {place.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <div className="lore-link-block">
                  <span className="hero-panel__label">关联人物</span>
                  <div className="lore-link-row">
                    {place.relatedCharacters.map((slug) => {
                      const character = characterMap.get(slug)
                      return character ? (
                        <Link key={slug} to={`/characters/${slug}`}>
                          {character.name}
                        </Link>
                      ) : null
                    })}
                  </div>
                </div>

                {place.relatedEvents.length ? (
                  <div className="lore-link-block">
                    <span className="hero-panel__label">关联事件</span>
                    <div className="lore-link-row">
                      {place.relatedEvents.map((slug) => {
                        const event = majorEventMap.get(slug)
                        return event ? (
                          <Link key={slug} to={`/events/${slug}`}>
                            {event.name}
                          </Link>
                        ) : null
                      })}
                    </div>
                  </div>
                ) : null}
              </article>
            ))}
          </section>
        ) : (
          <section className="empty-state">
            <h2 className="empty-state__title">没有匹配地点</h2>
            <p className="empty-state__text">换一个地点名、关键词，或者切回“全部地域”。</p>
          </section>
        )}
      </section>
    </>
  )
}

function GeographyPage() {
  const [searchParams] = useSearchParams()
  const placeSlug = searchParams.get('place') ?? ''
  const initialPlace = placeMap.get(placeSlug)

  return <GeographyContent key={placeSlug} initialPlace={initialPlace} />
}

export default GeographyPage
