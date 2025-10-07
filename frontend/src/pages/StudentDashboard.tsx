import React, { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import { postsAPI, mentorshipAPI } from '../services/api'

const StudentHome: React.FC = () => {
  const [feed, setFeed] = useState<any>(null)
  const [mentorRecommendations, setMentorRecommendations] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      postsAPI.getPosts(),
      mentorshipAPI.getMentorships()
    ]).then(([feedData, mentorData]) => {
      setFeed(feedData)
      setMentorRecommendations(mentorData)
      setIsLoading(false)
    })
  }, [])

  if (isLoading) {
    return <div className="loading"><div className="spinner"></div></div>
  }

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="card">
          <h3>Quick Actions</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <button className="btn btn-primary">
              📚 Find Study Groups
            </button>
            <button className="btn btn-outline">
              👥 Connect with Peers
            </button>
            <button className="btn btn-outline">
              📅 Upcoming Events
            </button>
          </div>
        </div>

        <div className="card">
          <h3>Recommended Mentors</h3>
          {mentorRecommendations?.data?.slice(0, 3).map((mentor: any) => (
            <div key={mentor.id} style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.75rem',
              padding: '0.75rem 0',
              borderBottom: '1px solid var(--border-color)'
            }}>
              <div className="avatar">
                {mentor.mentor?.charAt(0) || 'M'}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: '500', fontSize: '0.875rem' }}>
                  {mentor.mentor || 'Faculty Member'}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                  {mentor.status}
                </div>
              </div>
              <button className="btn btn-outline" style={{ fontSize: '0.75rem', padding: '0.25rem 0.5rem' }}>
                Connect
              </button>
            </div>
          ))}
        </div>
      </aside>

      <main className="main-content">
        <div className="card">
          <h2>Student Dashboard</h2>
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
                  <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>12</div>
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
                  <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>45</div>
                  <div style={{ fontSize: '0.875rem', opacity: 0.9 }}>Connections</div>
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
                <span style={{ fontSize: '1.5rem' }}>🏆</span>
                <div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>8</div>
                  <div style={{ fontSize: '0.875rem', opacity: 0.9 }}>Achievements</div>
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
                  <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>3.8</div>
                  <div style={{ fontSize: '0.875rem', opacity: 0.9 }}>GPA</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <h3>Campus Feed</h3>
          {feed?.data?.map((post: any) => (
            <div key={post.id} className="feed-item">
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <div className="avatar">
                  {post.author?.charAt(0) || 'U'}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <span style={{ fontWeight: '500' }}>{post.author || 'User'}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      Just now
                    </span>
                  </div>
                  <p style={{ marginBottom: '0.75rem' }}>{post.content}</p>
                  <div style={{ display: 'flex', gap: '1rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                    <button style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      ❤️ {post.likes || 0}
                    </button>
                    <button style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      💬 {post.comments || 0}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}

const StudentDashboard: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<StudentHome />} />
      <Route path="/courses" element={<div>Courses Page</div>} />
      <Route path="/assignments" element={<div>Assignments Page</div>} />
      <Route path="/grades" element={<div>Grades Page</div>} />
    </Routes>
  )
}

export default StudentDashboard