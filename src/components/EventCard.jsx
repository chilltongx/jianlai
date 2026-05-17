import { Link } from 'react-router-dom'

function EventCard({ event }) {
  return (
    <Link
      className="card card--link event-card"
      to={`/events/${event.slug}`}
      aria-label={`查看事件 ${event.name} 的详细讲述`}
    >
      <div className="event-card__header">
        <div>
          <span className="tag">{event.stage}</span>
          <h3 className="event-card__title">{event.name}</h3>
          <p className="card__subtitle">{event.title}</p>
        </div>
        <div className="event-card__meta">
          <span className="tag tag--outline">{event.scope}</span>
          <span className="tag tag--outline">{event.locations}</span>
        </div>
      </div>

      <p className="event-card__summary">{event.summary}</p>

      <div className="tag-row" aria-label={`${event.name} 关键词`}>
        {event.keywords.slice(0, 3).map((keyword) => (
          <span key={keyword}>{keyword}</span>
        ))}
      </div>

      <div className="event-card__footer">
        <span className="event-card__note">{event.framing}</span>
        <span className="card__link">查看事件全档案</span>
      </div>
    </Link>
  )
}

export default EventCard
