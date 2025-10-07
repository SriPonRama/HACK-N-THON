import React, { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import { mentorshipAPI, eventsAPI } from '../services/api'

const FacultyHome: React.FC = () => {
  const [mentorshipRequests, setMentorshipRequests] = useState<any>(null)
  const [myEvents, setMyEvents] = useState<any>(null)

  useEffect(() => {
    mentorshipAPI.getMentorships().then(setMentorshipRequests)
    eventsAPI.getEvents().then(setMyEvents)
  }, [])

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="card">
          <h3>Faculty Tools</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <button className="btn btn-primary">
              📚 Create Course
            </button>
            <button className="btn btn-outline">
              📅 Schedule Event
            </button>
            <button className="btn btn-outline">
              👥 Manage Students
            </button>
          </div>
        </div>

        <div className="card">
          <h3>Mentorship Requests</h3>
          {mentorshipRequests?.data?.slice(0, 3).map((request: any) => (
            <div key={request.id} style={{ 
              padding: '0.75rem 0',
              borderBottom: '1px solid var(--border-color)'
            }}>
              <div style={{ fontWeight: '500', fontSize: '0.875rem' }}>
                {request.mentee || 'Student Request'}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                {request.status}
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button className="btn btn-primary" style={{ fontSize: '0.75rem', padding: '0.25rem 0.5rem' }}>
                  Accept
                </button>
                <button className="btn btn-outline" style={{ fontSize: '0.75rem', padding: '0.25rem 0.5rem' }}>
                  Decline
                </button>
              </div>
            </div>
          ))}
        </div>
      </aside>

      <main className="main-content">
        <div className="card">
          <h2>Faculty Dashboard</h2>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: '1rem',
            marginTop: '1rem'
          }}>
            <div style={{ 
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              padding: '1.5rem',
              borderRadius: '0.5rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontSize: '1.5rem' }}>📚</span>
                <div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>5</div>
                  <div style={{ fontSize: '0.875rem', opacity: 0.9 }}>Courses</div>
                </div>
              </div>
            </div>

            <div style={{ 
              background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
              color: 'white',
              padding: '1.5rem',
              borderRadius: '0.5rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontSize: '1.5rem' }}>👥</span>
                <div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>120</div>
                  <div style={{ fontSize: '0.875rem', opacity: 0.9 }}>Students</div>
                </div>
              </div>
            </div>

            <div style={{ 
              background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
              color: 'white',
              padding: '1.5rem',
              borderRadius: '0.5rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontSize: '1.5rem' }}>📅</span>
                <div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>8</div>
                  <div style={{ fontSize: '0.875rem', opacity: 0.9 }}>Events</div>
                </div>
              </div>
            </div>

            <div style={{ 
              background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
              color: 'white',
              padding: '1.5rem',
              borderRadius: '0.5rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontSize: '1.5rem' }}>🏆</span>
                <div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>15</div>
                  <div style={{ fontSize: '0.875rem', opacity: 0.9 }}>Mentees</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <h3>Recent Research & Publications</h3>
          <div className="feed-item">
            <h4>Machine Learning in Education</h4>
            <p>Published in International Journal of Educational Technology</p>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>2 days ago</span>
          </div>
          <div className="feed-item">
            <h4>Student Performance Analytics</h4>
            <p>Presented at EdTech Conference 2024</p>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>1 week ago</span>
          </div>
        </div>
      </main>
    </div>
  )
}

const FacultyDashboard: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<FacultyHome />} />
      <Route path="/courses" element={<div>My Courses</div>} />
      <Route path="/research" element={<div>Research Hub</div>} />
      <Route path="/mentorship" element={<div>Mentorship Management</div>} />
    </Routes>
  )
}

export default FacultyDashboard