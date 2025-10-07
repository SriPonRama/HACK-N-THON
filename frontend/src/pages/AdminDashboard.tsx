import React, { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import { adminAPI } from '../services/api'

const AdminHome: React.FC = () => {
  const [analytics, setAnalytics] = useState<any>(null)
  const [users, setUsers] = useState<any>(null)

  useEffect(() => {
    adminAPI.getAnalytics().then(setAnalytics)
    adminAPI.getUsers().then(setUsers)
  }, [])

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="card">
          <h3>Admin Tools</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <button className="btn btn-primary">
              👥 Manage Users
            </button>
            <button className="btn btn-outline">
              📊 View Analytics
            </button>
            <button className="btn btn-outline">
              ⚙️ System Settings
            </button>
            <button className="btn btn-outline">
              🛡️ Security Logs
            </button>
          </div>
        </div>

        <div className="card">
          <h3>Recent Activity</h3>
          <div className="feed-item">
            <p style={{ fontSize: '0.875rem' }}>New user registration: John Doe</p>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>2 minutes ago</span>
          </div>
          <div className="feed-item">
            <p style={{ fontSize: '0.875rem' }}>Event created: Tech Talk 2024</p>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>1 hour ago</span>
          </div>
          <div className="feed-item">
            <p style={{ fontSize: '0.875rem' }}>System backup completed</p>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>3 hours ago</span>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <div className="card">
          <h2>Admin Dashboard</h2>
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
                  <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                    {analytics?.data?.totalUsers || 0}
                  </div>
                  <div style={{ fontSize: '0.875rem', opacity: 0.9 }}>Total Users</div>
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
                <span style={{ fontSize: '1.5rem' }}>📊</span>
                <div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                    {analytics?.data?.activeUsers || 0}
                  </div>
                  <div style={{ fontSize: '0.875rem', opacity: 0.9 }}>Active Users</div>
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
                  <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                    {analytics?.data?.totalEvents || 0}
                  </div>
                  <div style={{ fontSize: '0.875rem', opacity: 0.9 }}>Total Events</div>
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
                <span style={{ fontSize: '1.5rem' }}>📝</span>
                <div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                    {analytics?.data?.totalPosts || 0}
                  </div>
                  <div style={{ fontSize: '0.875rem', opacity: 0.9 }}>Total Posts</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <h3>User Management</h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <th style={{ textAlign: 'left', padding: '0.75rem' }}>Name</th>
                  <th style={{ textAlign: 'left', padding: '0.75rem' }}>Email</th>
                  <th style={{ textAlign: 'left', padding: '0.75rem' }}>Role</th>
                  <th style={{ textAlign: 'left', padding: '0.75rem' }}>Status</th>
                  <th style={{ textAlign: 'left', padding: '0.75rem' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users?.data?.map((user: any) => (
                  <tr key={user.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                    <td style={{ padding: '0.75rem' }}>{user.name}</td>
                    <td style={{ padding: '0.75rem' }}>{user.email}</td>
                    <td style={{ padding: '0.75rem' }}>
                      <span style={{ 
                        background: user.role === 'admin' ? '#ef4444' : '#10b981',
                        color: 'white',
                        padding: '0.25rem 0.5rem',
                        borderRadius: '0.25rem',
                        fontSize: '0.75rem'
                      }}>
                        {user.role}
                      </span>
                    </td>
                    <td style={{ padding: '0.75rem' }}>
                      <span style={{ 
                        background: user.verified ? '#10b981' : '#f59e0b',
                        color: 'white',
                        padding: '0.25rem 0.5rem',
                        borderRadius: '0.25rem',
                        fontSize: '0.75rem'
                      }}>
                        {user.verified ? 'Verified' : 'Pending'}
                      </span>
                    </td>
                    <td style={{ padding: '0.75rem' }}>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        {!user.verified && (
                          <button className="btn btn-primary" style={{ fontSize: '0.75rem', padding: '0.25rem 0.5rem' }}>
                            Verify
                          </button>
                        )}
                        <button className="btn btn-outline" style={{ fontSize: '0.75rem', padding: '0.25rem 0.5rem' }}>
                          Edit
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <h3>Platform Analytics</h3>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '1rem' 
          }}>
            <div>
              <h4>User Growth</h4>
              <div style={{ height: '200px', background: '#f8fafc', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Chart placeholder</span>
              </div>
            </div>
            <div>
              <h4>Engagement Metrics</h4>
              <div style={{ height: '200px', background: '#f8fafc', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Chart placeholder</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

const AdminDashboard: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<AdminHome />} />
      <Route path="/users" element={<div>User Management</div>} />
      <Route path="/analytics" element={<div>Analytics Dashboard</div>} />
      <Route path="/settings" element={<div>System Settings</div>} />
    </Routes>
  )
}

export default AdminDashboard