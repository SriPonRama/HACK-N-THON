import React from 'react'
import { Routes, Route } from 'react-router-dom'

const AlumniHome: React.FC = () => {
  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="card">
          <h3>Alumni Network</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <button className="btn btn-primary">
              💼 Post Job Opening
            </button>
            <button className="btn btn-outline">
              👥 Offer Mentorship
            </button>
            <button className="btn btn-outline">
              📅 Host Event
            </button>
          </div>
        </div>

        <div className="card">
          <h3>Career Opportunities</h3>
          <div className="feed-item">
            <h4>Software Engineer</h4>
            <p>Google • Remote</p>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Posted 2 days ago</span>
          </div>
          <div className="feed-item">
            <h4>Product Manager</h4>
            <p>Microsoft • Seattle</p>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Posted 1 week ago</span>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <div className="card">
          <h2>Alumni Dashboard</h2>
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
                <span style={{ fontSize: '1.5rem' }}>👥</span>
                <div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>25</div>
                  <div style={{ fontSize: '0.875rem', opacity: 0.9 }}>Mentees</div>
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
                <span style={{ fontSize: '1.5rem' }}>💼</span>
                <div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>12</div>
                  <div style={{ fontSize: '0.875rem', opacity: 0.9 }}>Job Posts</div>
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
                  <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>6</div>
                  <div style={{ fontSize: '0.875rem', opacity: 0.9 }}>Events Hosted</div>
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
                <span style={{ fontSize: '1.5rem' }}>📈</span>
                <div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>89%</div>
                  <div style={{ fontSize: '0.875rem', opacity: 0.9 }}>Network Growth</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <h3>Alumni Spotlight</h3>
          <div className="feed-item">
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <div className="avatar">JS</div>
              <div>
                <h4>John Smith (Class of 2018)</h4>
                <p>Just got promoted to Senior Software Engineer at Apple! Grateful for the foundation I got at our university.</p>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>3 hours ago</span>
              </div>
            </div>
          </div>
          <div className="feed-item">
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <div className="avatar">MJ</div>
              <div>
                <h4>Maria Johnson (Class of 2020)</h4>
                <p>Excited to announce that I'm starting my own tech startup! Looking for talented graduates to join our team.</p>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>1 day ago</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

const AlumniDashboard: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<AlumniHome />} />
      <Route path="/directory" element={<div>Alumni Directory</div>} />
      <Route path="/jobs" element={<div>Job Board</div>} />
      <Route path="/mentorship" element={<div>Mentorship Program</div>} />
    </Routes>
  )
}

export default AlumniDashboard