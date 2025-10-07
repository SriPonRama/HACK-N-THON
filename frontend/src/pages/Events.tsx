import React, { useState } from 'react'

const Events: React.FC = () => {
  const [filters, setFilters] = useState({
    event_type: '',
    query: ''
  })

  const events = [
    {
      id: '1',
      title: 'Tech Talk 2024',
      description: 'Annual technology conference',
      event_type: 'academic',
      start_at: '2024-06-15T10:00:00Z',
      venue: 'Main Auditorium',
      attendees_count: 45,
      user_rsvp_status: null,
      tags: ['technology', 'conference']
    },
    {
      id: '2',
      title: 'Career Fair',
      description: 'Meet with top employers',
      event_type: 'career',
      start_at: '2024-06-20T09:00:00Z',
      venue: 'Student Center',
      attendees_count: 120,
      user_rsvp_status: 'attending',
      tags: ['career', 'networking']
    }
  ]

  const handleRSVP = (eventId: string, status: string) => {
    alert(`RSVP ${status} for event ${eventId}`)
  }

  return (
    <div className="container" style={{ paddingTop: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Campus Events</h1>
        <button className="btn btn-primary">Create Event</button>
      </div>

      <div className="card" style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <input
            type="text"
            className="form-input"
            placeholder="Search events..."
            value={filters.query}
            onChange={(e) => setFilters(prev => ({ ...prev, query: e.target.value }))}
          />
          <select
            className="form-input"
            value={filters.event_type}
            onChange={(e) => setFilters(prev => ({ ...prev, event_type: e.target.value }))}
          >
            <option value="">All Categories</option>
            <option value="academic">Academic</option>
            <option value="social">Social</option>
            <option value="career">Career</option>
            <option value="sports">Sports</option>
          </select>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '1.5rem' }}>
        {events.map((event) => (
          <div key={event.id} className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <span style={{ 
                background: 'var(--primary-color)',
                color: 'white',
                padding: '0.25rem 0.5rem',
                borderRadius: '0.25rem',
                fontSize: '0.75rem'
              }}>
                {event.event_type}
              </span>
            </div>

            <h3 style={{ marginBottom: '0.5rem' }}>{event.title}</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem', fontSize: '0.875rem' }}>
              {event.description}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
              <div style={{ fontSize: '0.875rem' }}>
                📅 {new Date(event.start_at).toLocaleString()}
              </div>
              
              {event.venue && (
                <div style={{ fontSize: '0.875rem' }}>
                  📍 {event.venue}
                </div>
              )}
              
              <div style={{ fontSize: '0.875rem' }}>
                👥 {event.attendees_count} attending
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {event.user_rsvp_status ? (
                <span style={{ 
                  background: '#10b981',
                  color: 'white',
                  padding: '0.5rem 1rem',
                  borderRadius: '0.375rem',
                  fontSize: '0.875rem'
                }}>
                  {event.user_rsvp_status === 'attending' ? 'Attending' : 'Maybe'}
                </span>
              ) : (
                <>
                  <button 
                    className="btn btn-primary"
                    onClick={() => handleRSVP(event.id, 'attending')}
                  >
                    Attend
                  </button>
                  <button 
                    className="btn btn-outline"
                    onClick={() => handleRSVP(event.id, 'maybe')}
                  >
                    Maybe
                  </button>
                </>
              )}
            </div>

            {event.tags && event.tags.length > 0 && (
              <div style={{ marginTop: '1rem', display: 'flex', flexWrap: 'wrap', gap: '0.25rem' }}>
                {event.tags.map((tag: string, index: number) => (
                  <span 
                    key={index}
                    style={{ 
                      background: 'var(--background-color)',
                      color: 'var(--text-secondary)',
                      padding: '0.25rem 0.5rem',
                      borderRadius: '0.25rem',
                      fontSize: '0.75rem'
                    }}
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Events