import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

const Profile: React.FC = () => {
  const { userId } = useParams()
  const { user: currentUser } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  
  const isOwnProfile = !userId || userId === currentUser?.id
  
  const user = {
    id: '1',
    name: 'John Doe',
    email: 'john@university.edu',
    role: 'student',
    department: 'Computer Science',
    batch: '2024',
    bio: 'Passionate about technology and innovation.',
    skills: ['JavaScript', 'React', 'Python', 'Machine Learning'],
    verified: true,
    created_at: '2024-01-01'
  }

  return (
    <div className="container" style={{ paddingTop: '2rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '2rem' }}>
        {/* Profile Sidebar */}
        <div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div className="avatar avatar-lg" style={{ margin: '0 auto 1rem' }}>
              {user.name.charAt(0)}
            </div>
            <h2 style={{ marginBottom: '0.5rem' }}>{user.name}</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
              {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
            </p>
            
            {user.verified && (
              <div style={{ 
                background: '#10b981',
                color: 'white',
                padding: '0.25rem 0.5rem',
                borderRadius: '0.25rem',
                fontSize: '0.75rem',
                display: 'inline-block',
                marginBottom: '1rem'
              }}>
                ✓ Verified
              </div>
            )}

            {!isOwnProfile && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <button className="btn btn-primary">Connect</button>
                <button className="btn btn-outline">Message</button>
              </div>
            )}

            {isOwnProfile && (
              <button 
                className="btn btn-outline"
                onClick={() => setIsEditing(!isEditing)}
              >
                Edit Profile
              </button>
            )}
          </div>

          <div className="card">
            <h3>Contact Info</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div>
                <span style={{ fontSize: '0.875rem' }}>
                  Joined {new Date(user.created_at).toLocaleDateString()}
                </span>
              </div>
              
              {user.department && (
                <div>
                  <span style={{ fontSize: '0.875rem' }}>{user.department}</span>
                </div>
              )}
              
              {user.batch && (
                <div>
                  <span style={{ fontSize: '0.875rem' }}>Class of {user.batch}</span>
                </div>
              )}
            </div>
          </div>

          {user.skills && user.skills.length > 0 && (
            <div className="card">
              <h3>Skills</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {user.skills.map((skill: string, index: number) => (
                  <span
                    key={index}
                    style={{
                      background: 'var(--primary-color)',
                      color: 'white',
                      padding: '0.25rem 0.5rem',
                      borderRadius: '0.25rem',
                      fontSize: '0.75rem'
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Main Content */}
        <div>
          <div className="card">
            <h3>About</h3>
            {isEditing ? (
              <div>
                <textarea
                  className="form-input"
                  rows={4}
                  placeholder="Tell us about yourself..."
                  defaultValue={user.bio || ''}
                  style={{ marginBottom: '1rem' }}
                />
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button className="btn btn-primary">Save</button>
                  <button 
                    className="btn btn-outline"
                    onClick={() => setIsEditing(false)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <p style={{ color: 'var(--text-secondary)' }}>
                {user.bio || 'No bio available.'}
              </p>
            )}
          </div>

          <div className="card">
            <h3>Activity</h3>
            <div className="feed-item">
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <div className="avatar">{user.name.charAt(0)}</div>
                <div>
                  <p><strong>{user.name}</strong> updated their profile</p>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    2 days ago
                  </span>
                </div>
              </div>
            </div>
            <div className="feed-item">
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <div className="avatar">{user.name.charAt(0)}</div>
                <div>
                  <p><strong>{user.name}</strong> joined CampusConnect</p>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    {new Date(user.created_at).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile