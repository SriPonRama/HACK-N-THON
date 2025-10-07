import React, { useState } from 'react'

const AdminPortal = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [users] = useState([
    { id: 1, name: 'John Doe', email: 'john@university.edu', role: 'student', status: 'active', joinDate: '2024-01-15' },
    { id: 2, name: 'Dr. Smith', email: 'smith@university.edu', role: 'faculty', status: 'pending', joinDate: '2024-01-10' },
    { id: 3, name: 'Alice Alumni', email: 'alice@company.com', role: 'alumni', status: 'pending', joinDate: '2024-01-12' }
  ])
  const [events, setEvents] = useState([])
  const [notifications, setNotifications] = useState([])
  const [surveys, setSurveys] = useState([])
  const [campaigns, setCampaigns] = useState([])
  const [moderationQueue] = useState([
    { id: 1, type: 'post', content: 'Looking for study partners...', author: 'Student A', flagged: 'spam', date: '2024-01-15' },
    { id: 2, type: 'message', content: 'Check out this amazing offer...', author: 'User B', flagged: 'promotional', date: '2024-01-14' }
  ])

  const DashboardTab = () => (
    <div style={{ padding: '1rem' }}>
      <h3>📊 Analytics Dashboard</h3>
      
      {/* Key Metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        <div style={{ padding: '1rem', background: '#f0f9ff', borderRadius: '8px', textAlign: 'center' }}>
          <h3 style={{ color: '#0369a1', margin: 0 }}>1,247</h3>
          <p>Total Users</p>
        </div>
        <div style={{ padding: '1rem', background: '#f0fdf4', borderRadius: '8px', textAlign: 'center' }}>
          <h3 style={{ color: '#166534', margin: 0 }}>89%</h3>
          <p>Active Users</p>
        </div>
        <div style={{ padding: '1rem', background: '#fefce8', borderRadius: '8px', textAlign: 'center' }}>
          <h3 style={{ color: '#a16207', margin: 0 }}>156</h3>
          <p>Events This Month</p>
        </div>
        <div style={{ padding: '1rem', background: '#fef2f2', borderRadius: '8px', textAlign: 'center' }}>
          <h3 style={{ color: '#dc2626', margin: 0 }}>$45,230</h3>
          <p>Donations Raised</p>
        </div>
      </div>

      {/* Engagement Heatmap */}
      <div style={{ marginBottom: '2rem', padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
        <h4>📈 Weekly Engagement Heatmap</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '0.5rem', textAlign: 'center' }}>
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
            <div key={day}>
              <div style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>{day}</div>
              {[9, 12, 15, 18, 21].map(hour => (
                <div key={hour} style={{ 
                  height: '20px', 
                  background: Math.random() > 0.5 ? '#10b981' : '#f3f4f6', 
                  marginBottom: '2px', 
                  borderRadius: '2px',
                  opacity: Math.random() * 0.8 + 0.2
                }}></div>
              ))}
            </div>
          ))}
        </div>
        <p style={{ fontSize: '0.8rem', color: '#666' }}>Peak hours: 12-2 PM and 6-8 PM | Best event times: Tuesday-Thursday evenings</p>
      </div>

      {/* Top Performers */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
        <div style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
          <h4>🏆 Top Mentors</h4>
          <div style={{ display: 'grid', gap: '0.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Dr. Sarah Johnson</span><span>45 mentees</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Mike Chen (Alumni)</span><span>32 mentees</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Prof. David Smith</span><span>28 mentees</span>
            </div>
          </div>
        </div>

        <div style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
          <h4>🎉 Most Attended Events</h4>
          <div style={{ display: 'grid', gap: '0.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>AI Workshop</span><span>234 attendees</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Career Fair 2024</span><span>189 attendees</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Alumni Networking</span><span>156 attendees</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const UserManagementTab = () => (
    <div style={{ padding: '1rem' }}>
      <h3>👥 User Management</h3>
      
      <div style={{ marginBottom: '2rem' }}>
        <h4>Pending Approvals</h4>
        <div style={{ display: 'grid', gap: '1rem' }}>
          {users.filter(u => u.status === 'pending').map(user => (
            <div key={user.id} style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h4>{user.name}</h4>
                <p>Email: {user.email} | Role: {user.role} | Joined: {user.joinDate}</p>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button 
                  onClick={() => alert(`Approved ${user.name}`)}
                  style={{ padding: '0.5rem 1rem', background: '#10b981', color: 'white', border: 'none', borderRadius: '5px' }}
                >
                  Approve
                </button>
                <button 
                  onClick={() => alert(`Rejected ${user.name}`)}
                  style={{ padding: '0.5rem 1rem', background: '#ef4444', color: 'white', border: 'none', borderRadius: '5px' }}
                >
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h4>All Users</h4>
        <div style={{ display: 'grid', gap: '0.5rem' }}>
          {users.map(user => (
            <div key={user.id} style={{ padding: '0.5rem', border: '1px solid #eee', borderRadius: '4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span>{user.name} - {user.role} - {user.status}</span>
              <div style={{ display: 'flex', gap: '0.25rem' }}>
                <button style={{ padding: '0.25rem 0.5rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '3px', fontSize: '0.8rem' }}>
                  Edit
                </button>
                <button style={{ padding: '0.25rem 0.5rem', background: '#f59e0b', color: 'white', border: 'none', borderRadius: '3px', fontSize: '0.8rem' }}>
                  Suspend
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const EventManagementTab = () => (
    <div style={{ padding: '1rem' }}>
      <h3>📅 Event Management</h3>
      
      <div style={{ marginBottom: '2rem' }}>
        <button 
          onClick={() => {
            const title = prompt('Event Title:')
            const date = prompt('Date (YYYY-MM-DD):')
            const time = prompt('Time:')
            const location = prompt('Location:')
            const description = prompt('Description:')
            if (title && date) {
              setEvents([...events, {
                id: Date.now(),
                title,
                date,
                time: time || 'TBD',
                location: location || 'TBD',
                description: description || 'Event description',
                status: 'draft',
                registrations: 0
              }])
            }
          }}
          style={{ padding: '0.5rem 1rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '5px' }}
        >
          + Create Event
        </button>
      </div>
      
      <div style={{ display: 'grid', gap: '1rem' }}>
        {events.map(event => (
          <div key={event.id} style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
            <h4>{event.title}</h4>
            <p><strong>Date:</strong> {event.date} at {event.time}</p>
            <p><strong>Location:</strong> {event.location}</p>
            <p><strong>Description:</strong> {event.description}</p>
            <p><strong>Status:</strong> {event.status} | <strong>Registrations:</strong> {event.registrations}</p>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button 
                onClick={() => {
                  const updatedEvents = events.map(e => 
                    e.id === event.id ? { ...e, status: 'published' } : e
                  )
                  setEvents(updatedEvents)
                  alert('Event published!')
                }}
                style={{ padding: '0.25rem 0.5rem', background: '#10b981', color: 'white', border: 'none', borderRadius: '3px' }}
              >
                Publish
              </button>
              <button style={{ padding: '0.25rem 0.5rem', background: '#f59e0b', color: 'white', border: 'none', borderRadius: '3px' }}>
                Edit
              </button>
              <button style={{ padding: '0.25rem 0.5rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '3px' }}>
                Analytics
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  const NotificationsTab = () => (
    <div style={{ padding: '1rem' }}>
      <h3>🔔 Push Notifications & Campaigns</h3>
      
      <div style={{ marginBottom: '2rem' }}>
        <button 
          onClick={() => {
            const title = prompt('Notification Title:')
            const message = prompt('Message:')
            const target = prompt('Target Group (all/students/faculty/alumni):')
            if (title && message) {
              setNotifications([...notifications, {
                id: Date.now(),
                title,
                message,
                target: target || 'all',
                sent: new Date().toLocaleString(),
                delivered: Math.floor(Math.random() * 1000) + 500
              }])
              alert('Notification sent!')
            }
          }}
          style={{ padding: '0.5rem 1rem', background: '#ef4444', color: 'white', border: 'none', borderRadius: '5px' }}
        >
          + Send Push Notification
        </button>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <h4>Bulk Campaign Tools</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
          <button 
            onClick={() => {
              const subject = prompt('Email Subject:')
              const content = prompt('Email Content:')
              const target = prompt('Target (final-year-students/new-alumni/all-faculty):')
              if (subject && content) {
                setCampaigns([...campaigns, {
                  id: Date.now(),
                  type: 'email',
                  subject,
                  content,
                  target: target || 'all',
                  sent: new Date().toLocaleString(),
                  recipients: Math.floor(Math.random() * 500) + 100
                }])
                alert('Email campaign sent!')
              }
            }}
            style={{ padding: '1rem', background: '#10b981', color: 'white', border: 'none', borderRadius: '8px' }}
          >
            📧 Send Bulk Email
          </button>
          <button 
            onClick={() => {
              const message = prompt('SMS Message (160 chars max):')
              const target = prompt('Target Group:')
              if (message) {
                setCampaigns([...campaigns, {
                  id: Date.now(),
                  type: 'sms',
                  subject: 'SMS Campaign',
                  content: message,
                  target: target || 'all',
                  sent: new Date().toLocaleString(),
                  recipients: Math.floor(Math.random() * 300) + 50
                }])
                alert('SMS campaign sent!')
              }
            }}
            style={{ padding: '1rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '8px' }}
          >
            📱 Send Bulk SMS
          </button>
        </div>
      </div>
      
      <div>
        <h4>Recent Campaigns</h4>
        <div style={{ display: 'grid', gap: '0.5rem' }}>
          {campaigns.map(campaign => (
            <div key={campaign.id} style={{ padding: '0.5rem', border: '1px solid #eee', borderRadius: '4px' }}>
              <strong>{campaign.type.toUpperCase()}: {campaign.subject}</strong><br/>
              <small>Target: {campaign.target} | Recipients: {campaign.recipients} | Sent: {campaign.sent}</small>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const ModerationTab = () => (
    <div style={{ padding: '1rem' }}>
      <h3>🛡️ Content Moderation</h3>
      
      <div style={{ marginBottom: '2rem' }}>
        <h4>Spam Detection Queue</h4>
        <div style={{ display: 'grid', gap: '1rem' }}>
          {moderationQueue.map(item => (
            <div key={item.id} style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <div style={{ flex: 1 }}>
                  <h5>{item.type.toUpperCase()} - Flagged as: {item.flagged}</h5>
                  <p>"{item.content}"</p>
                  <small>By: {item.author} | Date: {item.date}</small>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button 
                    onClick={() => alert('Content approved')}
                    style={{ padding: '0.25rem 0.5rem', background: '#10b981', color: 'white', border: 'none', borderRadius: '3px' }}
                  >
                    Approve
                  </button>
                  <button 
                    onClick={() => alert('Content removed')}
                    style={{ padding: '0.25rem 0.5rem', background: '#ef4444', color: 'white', border: 'none', borderRadius: '3px' }}
                  >
                    Remove
                  </button>
                  <button 
                    onClick={() => alert('User warned')}
                    style={{ padding: '0.25rem 0.5rem', background: '#f59e0b', color: 'white', border: 'none', borderRadius: '3px' }}
                  >
                    Warn User
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h4>Moderation Settings</h4>
        <div style={{ display: 'grid', gap: '1rem' }}>
          <div style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
            <h5>Auto-moderation Rules</h5>
            <label style={{ display: 'block', marginBottom: '0.5rem' }}>
              <input type="checkbox" defaultChecked /> Auto-flag posts with external links
            </label>
            <label style={{ display: 'block', marginBottom: '0.5rem' }}>
              <input type="checkbox" defaultChecked /> Auto-flag messages with promotional keywords
            </label>
            <label style={{ display: 'block', marginBottom: '0.5rem' }}>
              <input type="checkbox" /> Auto-remove posts with profanity
            </label>
          </div>
        </div>
      </div>
    </div>
  )

  const FinancialTab = () => (
    <div style={{ padding: '1rem' }}>
      <h3>💰 Financial Dashboard</h3>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        <div style={{ padding: '1rem', background: '#f0fdf4', borderRadius: '8px' }}>
          <h4>💝 Total Donations</h4>
          <h2 style={{ color: '#166534', margin: 0 }}>$45,230</h2>
          <p>+12% from last month</p>
        </div>
        <div style={{ padding: '1rem', background: '#f0f9ff', borderRadius: '8px' }}>
          <h4>🎫 Event Revenue</h4>
          <h2 style={{ color: '#0369a1', margin: 0 }}>$12,450</h2>
          <p>From 8 ticketed events</p>
        </div>
        <div style={{ padding: '1rem', background: '#fefce8', borderRadius: '8px' }}>
          <h4>🏢 Sponsorships</h4>
          <h2 style={{ color: '#a16207', margin: 0 }}>$28,900</h2>
          <p>5 active sponsors</p>
        </div>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <h4>🏆 Top Alumni Contributors</h4>
        <div style={{ display: 'grid', gap: '0.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem', border: '1px solid #eee', borderRadius: '4px' }}>
            <span>🥇 John Smith (Class of 2015)</span><span>$5,000</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem', border: '1px solid #eee', borderRadius: '4px' }}>
            <span>🥈 Sarah Johnson (Class of 2018)</span><span>$3,500</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem', border: '1px solid #eee', borderRadius: '4px' }}>
            <span>🥉 Mike Chen (Class of 2020)</span><span>$2,800</span>
          </div>
        </div>
      </div>

      <div>
        <h4>📊 Funding Breakdown</h4>
        <div style={{ display: 'grid', gap: '1rem' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span>Scholarships</span><span>$32,000 (64%)</span>
            </div>
            <div style={{ background: '#ddd', borderRadius: '10px', height: '10px' }}>
              <div style={{ background: '#10b981', borderRadius: '10px', height: '10px', width: '64%' }}></div>
            </div>
          </div>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span>Lab Equipment</span><span>$18,500 (37%)</span>
            </div>
            <div style={{ background: '#ddd', borderRadius: '10px', height: '10px' }}>
              <div style={{ background: '#667eea', borderRadius: '10px', height: '10px', width: '37%' }}></div>
            </div>
          </div>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span>Events</span><span>$8,200 (16%)</span>
            </div>
            <div style={{ background: '#ddd', borderRadius: '10px', height: '10px' }}>
              <div style={{ background: '#f59e0b', borderRadius: '10px', height: '10px', width: '16%' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const SurveysTab = () => (
    <div style={{ padding: '1rem' }}>
      <h3>📋 Surveys & Polls</h3>
      
      <div style={{ marginBottom: '2rem' }}>
        <button 
          onClick={() => {
            const title = prompt('Survey Title:')
            const questions = prompt('Questions (comma separated):')
            const target = prompt('Target Group:')
            if (title && questions) {
              setSurveys([...surveys, {
                id: Date.now(),
                title,
                questions: questions.split(',').map(q => q.trim()),
                target: target || 'all',
                responses: 0,
                created: new Date().toLocaleDateString()
              }])
            }
          }}
          style={{ padding: '0.5rem 1rem', background: '#8b5cf6', color: 'white', border: 'none', borderRadius: '5px' }}
        >
          + Create Survey
        </button>
      </div>
      
      <div style={{ display: 'grid', gap: '1rem' }}>
        {surveys.map(survey => (
          <div key={survey.id} style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
            <h4>{survey.title}</h4>
            <p><strong>Target:</strong> {survey.target}</p>
            <p><strong>Questions:</strong> {survey.questions.length}</p>
            <p><strong>Responses:</strong> {survey.responses} | <strong>Created:</strong> {survey.created}</p>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button style={{ padding: '0.25rem 0.5rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '3px' }}>
                View Results
              </button>
              <button style={{ padding: '0.25rem 0.5rem', background: '#10b981', color: 'white', border: 'none', borderRadius: '3px' }}>
                Send Reminder
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  const GamificationTab = () => (
    <div style={{ padding: '1rem' }}>
      <h3>🎮 Gamified Engagement</h3>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        <div style={{ padding: '1rem', background: '#f0f9ff', borderRadius: '8px', textAlign: 'center' }}>
          <h3 style={{ color: '#0369a1', margin: 0 }}>847</h3>
          <p>Active Students</p>
          <small>Daily active users</small>
        </div>
        <div style={{ padding: '1rem', background: '#f0fdf4', borderRadius: '8px', textAlign: 'center' }}>
          <h3 style={{ color: '#166534', margin: 0 }}>156</h3>
          <p>Active Mentors</p>
          <small>Currently mentoring</small>
        </div>
        <div style={{ padding: '1rem', background: '#fefce8', borderRadius: '8px', textAlign: 'center' }}>
          <h3 style={{ color: '#a16207', margin: 0 }}>234</h3>
          <p>Active Alumni</p>
          <small>Monthly contributors</small>
        </div>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <h4>🏆 Leaderboards</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
          <div style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
            <h5>Most Active Students</h5>
            <div style={{ display: 'grid', gap: '0.25rem' }}>
              <div>🥇 Alice Johnson - 450 points</div>
              <div>🥈 Bob Smith - 380 points</div>
              <div>🥉 Carol Davis - 320 points</div>
            </div>
          </div>
          <div style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
            <h5>Top Mentors</h5>
            <div style={{ display: 'grid', gap: '0.25rem' }}>
              <div>🥇 Dr. Sarah Johnson - 45 mentees</div>
              <div>🥈 Mike Chen - 32 mentees</div>
              <div>🥉 Prof. Smith - 28 mentees</div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h4>📈 Engagement Trends</h4>
        <div style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
          <p>📊 Posts per day: 156 (+23% from last week)</p>
          <p>💬 Messages sent: 2,340 (+15% from last week)</p>
          <p>🎯 Mentorship requests: 45 (+8% from last week)</p>
          <p>📅 Event registrations: 234 (+31% from last week)</p>
        </div>
      </div>
    </div>
  )

  const ReportsTab = () => (
    <div style={{ padding: '1rem' }}>
      <h3>📊 Data Export & Reporting</h3>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
        <button 
          onClick={() => alert('Exporting user engagement report...')}
          style={{ padding: '1rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '8px' }}
        >
          📈 Export User Engagement Report
        </button>
        <button 
          onClick={() => alert('Exporting financial summary...')}
          style={{ padding: '1rem', background: '#10b981', color: 'white', border: 'none', borderRadius: '8px' }}
        >
          💰 Export Financial Summary
        </button>
        <button 
          onClick={() => alert('Exporting event analytics...')}
          style={{ padding: '1rem', background: '#f59e0b', color: 'white', border: 'none', borderRadius: '8px' }}
        >
          📅 Export Event Analytics
        </button>
        <button 
          onClick={() => alert('Exporting mentorship data...')}
          style={{ padding: '1rem', background: '#8b5cf6', color: 'white', border: 'none', borderRadius: '8px' }}
        >
          🎯 Export Mentorship Data
        </button>
        <button 
          onClick={() => alert('Exporting alumni contributions...')}
          style={{ padding: '1rem', background: '#ef4444', color: 'white', border: 'none', borderRadius: '8px' }}
        >
          🏆 Export Alumni Contributions
        </button>
        <button 
          onClick={() => alert('Generating comprehensive report...')}
          style={{ padding: '1rem', background: '#06b6d4', color: 'white', border: 'none', borderRadius: '8px' }}
        >
          📋 Generate Full Platform Report
        </button>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <h4>📅 Automated Reports</h4>
        <div style={{ display: 'grid', gap: '1rem' }}>
          <div style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
            <h5>Weekly Engagement Summary</h5>
            <p>Automatically sent every Monday to university administration</p>
            <label>
              <input type="checkbox" defaultChecked /> Enable weekly reports
            </label>
          </div>
          <div style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
            <h5>Monthly Financial Report</h5>
            <p>Comprehensive financial summary sent monthly</p>
            <label>
              <input type="checkbox" defaultChecked /> Enable monthly reports
            </label>
          </div>
        </div>
      </div>
    </div>
  )

  const tabs = [
    { id: 'dashboard', label: '📊 Dashboard', component: DashboardTab },
    { id: 'users', label: '👥 User Management', component: UserManagementTab },
    { id: 'events', label: '📅 Event Management', component: EventManagementTab },
    { id: 'notifications', label: '🔔 Notifications', component: NotificationsTab },
    { id: 'moderation', label: '🛡️ Moderation', component: ModerationTab },
    { id: 'financial', label: '💰 Financial', component: FinancialTab },
    { id: 'surveys', label: '📋 Surveys', component: SurveysTab },
    { id: 'gamification', label: '🎮 Gamification', component: GamificationTab },
    { id: 'reports', label: '📊 Reports', component: ReportsTab }
  ]

  const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component || DashboardTab

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc' }}>
      <div style={{ background: 'white', padding: '1rem', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ margin: 0 }}>⚙️ Admin Portal - {user.name}</h1>
        <button onClick={onLogout} style={{ padding: '0.5rem 1rem', background: '#ef4444', color: 'white', border: 'none', borderRadius: '5px' }}>
          Logout
        </button>
      </div>

      <div style={{ display: 'flex' }}>
        <div style={{ width: '250px', background: 'white', minHeight: 'calc(100vh - 80px)', borderRight: '1px solid #e2e8f0' }}>
          {tabs.map(tab => (
            <div
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: '1rem',
                cursor: 'pointer',
                background: activeTab === tab.id ? '#ef4444' : 'transparent',
                color: activeTab === tab.id ? 'white' : '#374151',
                borderBottom: '1px solid #e2e8f0'
              }}
            >
              {tab.label}
            </div>
          ))}
        </div>

        <div style={{ flex: 1, background: 'white', margin: '1rem' }}>
          <ActiveComponent />
        </div>
      </div>
    </div>
  )
}

export default AdminPortal