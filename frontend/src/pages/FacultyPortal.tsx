import React, { useState } from 'react'

const FacultyPortal = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('profile')
  const [courses] = useState([
    { id: 1, name: 'Data Structures & Algorithms', code: 'CS301', students: 45, semester: 'Fall 2024' },
    { id: 2, name: 'Machine Learning', code: 'CS401', students: 32, semester: 'Fall 2024' }
  ])
  const [publications] = useState([
    { id: 1, title: 'Deep Learning in Computer Vision', journal: 'IEEE Transactions', year: 2023, citations: 45 },
    { id: 2, title: 'Neural Networks for NLP', journal: 'ACM Computing', year: 2022, citations: 67 }
  ])
  const [researchAreas] = useState(['Machine Learning', 'Computer Vision', 'Natural Language Processing'])
  const [mentorshipOffers, setMentorshipOffers] = useState([])
  const [events, setEvents] = useState([])
  const [resources, setResources] = useState([])
  const [collaborationRequests, setCollaborationRequests] = useState([])
  const [facultyGroups] = useState([
    { id: 1, name: 'AI Research Lab', members: 12, description: 'Advanced AI research and development' },
    { id: 2, name: 'Robotics Club', members: 8, description: 'Robotics projects and competitions' }
  ])
  const [scholarshipNominations, setScholarshipNominations] = useState([])
  const [qnaBoards, setQnaBoards] = useState([])
  const [notifications, setNotifications] = useState([])
  const [achievements, setAchievements] = useState([])

  const ProfileTab = () => (
    <div style={{ padding: '1rem' }}>
      <h3>Faculty Profile</h3>
      <div style={{ display: 'grid', gap: '2rem' }}>
        <div style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
          <h4>👨‍🏫 Basic Information</h4>
          <div style={{ display: 'grid', gap: '0.5rem' }}>
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Department:</strong> Computer Science</p>
            <p><strong>Position:</strong> Associate Professor</p>
            <p><strong>Experience:</strong> 12 years</p>
            <p><strong>Email:</strong> {user.email}</p>
          </div>
        </div>

        <div style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
          <h4>📚 Courses Taught</h4>
          {courses.map(course => (
            <div key={course.id} style={{ padding: '0.5rem', border: '1px solid #eee', borderRadius: '4px', marginBottom: '0.5rem' }}>
              <strong>{course.name}</strong> ({course.code}) - {course.students} students - {course.semester}
            </div>
          ))}
        </div>

        <div style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
          <h4>📄 Publications</h4>
          {publications.map(pub => (
            <div key={pub.id} style={{ padding: '0.5rem', border: '1px solid #eee', borderRadius: '4px', marginBottom: '0.5rem' }}>
              <strong>{pub.title}</strong><br/>
              <small>{pub.journal} ({pub.year}) - {pub.citations} citations</small>
            </div>
          ))}
        </div>

        <div style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
          <h4>🔬 Research Areas</h4>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {researchAreas.map((area, index) => (
              <span key={index} style={{ padding: '0.25rem 0.5rem', background: '#667eea', color: 'white', borderRadius: '15px', fontSize: '0.8rem' }}>
                {area}
              </span>
            ))}
          </div>
        </div>

        <div style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
          <h4>🏆 Share Achievement</h4>
          <button 
            onClick={() => {
              const title = prompt('Achievement Title:')
              const description = prompt('Description/Insights:')
              const fileInput = document.createElement('input')
              fileInput.type = 'file'
              fileInput.accept = 'image/*'
              fileInput.onchange = (e) => {
                const file = e.target.files[0]
                if (file && title) {
                  const reader = new FileReader()
                  reader.onload = (e) => {
                    setAchievements([...achievements, {
                      id: Date.now(),
                      title,
                      description: description || '',
                      image: e.target.result,
                      author: user.name,
                      date: new Date().toLocaleDateString(),
                      likes: 0
                    }])
                  }
                  reader.readAsDataURL(file)
                }
              }
              if (title) fileInput.click()
            }}
            style={{ padding: '0.5rem 1rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '5px' }}
          >
            + Share Achievement
          </button>
        </div>
      </div>

      {achievements.length > 0 && (
        <div style={{ marginTop: '2rem' }}>
          <h4>Recent Achievements</h4>
          <div style={{ display: 'grid', gap: '1rem' }}>
            {achievements.map(achievement => (
              <div key={achievement.id} style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
                <h5>{achievement.title}</h5>
                {achievement.image && (
                  <img src={achievement.image} alt={achievement.title} style={{ width: '200px', height: '150px', objectFit: 'cover', borderRadius: '5px', marginBottom: '0.5rem' }} />
                )}
                <p>{achievement.description}</p>
                <p><strong>By:</strong> {achievement.author} | {achievement.date} | 👍 {achievement.likes}</p>
                <button 
                  onClick={() => {
                    setAchievements(achievements.map(a => 
                      a.id === achievement.id ? { ...a, likes: a.likes + 1 } : a
                    ))
                  }}
                  style={{ padding: '0.25rem 0.5rem', background: '#10b981', color: 'white', border: 'none', borderRadius: '3px' }}
                >
                  👍 Like
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
      </div>
    </div>
  )

  const MentorshipTab = () => (
    <div style={{ padding: '1rem' }}>
      <h3>🎯 Mentorship Program</h3>
      <div style={{ marginBottom: '2rem' }}>
        <button 
          onClick={() => {
            const type = prompt('Mentorship type (1:1 or Group):')
            const topic = prompt('Topic/Subject:')
            const slots = prompt('Available slots:')
            if (type && topic && slots) {
              setMentorshipOffers([...mentorshipOffers, {
                id: Date.now(),
                type,
                topic,
                slots: parseInt(slots),
                applicants: 0
              }])
            }
          }}
          style={{ padding: '0.5rem 1rem', background: '#10b981', color: 'white', border: 'none', borderRadius: '5px' }}
        >
          + Offer Mentorship
        </button>
      </div>
      
      <div style={{ display: 'grid', gap: '1rem' }}>
        {mentorshipOffers.map(offer => (
          <div key={offer.id} style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
            <h4>{offer.topic}</h4>
            <p>Type: {offer.type} | Slots: {offer.slots} | Applicants: {offer.applicants}</p>
            <button 
              onClick={() => {
                alert(`Viewing applications for ${offer.topic}\n\nApplicants: ${offer.applicants}`)
              }}
              style={{ padding: '0.25rem 0.5rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '3px' }}
            >
              View Applications
            </button>
          </div>
        ))}
      </div>
    </div>
  )

  const EventsTab = () => (
    <div style={{ padding: '1rem' }}>
      <h3>📅 Events & Lectures</h3>
      <div style={{ marginBottom: '2rem' }}>
        <button 
          onClick={() => {
            const title = prompt('Event title:')
            const date = prompt('Date (YYYY-MM-DD):')
            const time = prompt('Time:')
            const type = prompt('Type (Guest Lecture/Seminar/Workshop):')
            if (title && date && time && type) {
              setEvents([...events, {
                id: Date.now(),
                title,
                date,
                time,
                type,
                registrations: 0
              }])
            }
          }}
          style={{ padding: '0.5rem 1rem', background: '#f59e0b', color: 'white', border: 'none', borderRadius: '5px' }}
        >
          + Create Event
        </button>
      </div>
      
      <div style={{ display: 'grid', gap: '1rem' }}>
        {events.map(event => (
          <div key={event.id} style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
            <h4>{event.title}</h4>
            <p>{event.type} | {event.date} at {event.time}</p>
            <p>Registrations: {event.registrations}</p>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button 
                onClick={() => {
                  alert(`Event: ${event.title}\nDate: ${event.date}\nType: ${event.type}\nRegistrations: ${event.registrations}`)
                }}
                style={{ padding: '0.25rem 0.5rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '3px' }}
              >
                View Details
              </button>
              <button 
                onClick={() => {
                  alert(`QR Code generated for ${event.title}\n\nShare this QR code for easy check-in.`)
                }}
                style={{ padding: '0.25rem 0.5rem', background: '#10b981', color: 'white', border: 'none', borderRadius: '3px' }}
              >
                Generate QR
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  const ResourcesTab = () => (
    <div style={{ padding: '1rem' }}>
      <h3>📚 Resource Sharing</h3>
      <div style={{ marginBottom: '2rem' }}>
        <button 
          onClick={() => {
            const title = prompt('Resource title:')
            const type = prompt('Type (Lecture Notes/Article/Guide):')
            const course = prompt('Related course (optional):')
            if (title && type) {
              setResources([...resources, {
                id: Date.now(),
                title,
                type,
                course: course || 'General',
                uploadDate: new Date().toLocaleDateString(),
                downloads: 0
              }])
            }
          }}
          style={{ padding: '0.5rem 1rem', background: '#8b5cf6', color: 'white', border: 'none', borderRadius: '5px' }}
        >
          + Upload Resource
        </button>
      </div>
      
      <div style={{ display: 'grid', gap: '1rem' }}>
        {resources.map(resource => (
          <div key={resource.id} style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
            <h4>{resource.title}</h4>
            <p>Type: {resource.type} | Course: {resource.course}</p>
            <p>Uploaded: {resource.uploadDate} | Downloads: {resource.downloads}</p>
            <button style={{ padding: '0.25rem 0.5rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '3px' }}>
              View/Edit
            </button>
          </div>
        ))}
      </div>
    </div>
  )

  const ResearchHubTab = () => (
    <div style={{ padding: '1rem' }}>
      <h3>🔬 Research Hub</h3>
      <div style={{ display: 'grid', gap: '2rem' }}>
        <div style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
          <h4>Current Research Projects</h4>
          <button 
            onClick={() => {
              const title = prompt('Project title:')
              const description = prompt('Description:')
              const collaborators = prompt('Looking for (students/alumni/both):')
              if (title && description) {
                setCollaborationRequests([...collaborationRequests, {
                  id: Date.now(),
                  title,
                  description,
                  collaborators,
                  status: 'Open',
                  applications: 0
                }])
              }
            }}
            style={{ padding: '0.5rem 1rem', background: '#ef4444', color: 'white', border: 'none', borderRadius: '5px' }}
          >
            + Post Research Collaboration
          </button>
        </div>

        <div>
          <h4>Collaboration Requests</h4>
          <div style={{ display: 'grid', gap: '1rem' }}>
            {collaborationRequests.map(req => (
              <div key={req.id} style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
                <h5>{req.title}</h5>
                <p>{req.description}</p>
                <p>Looking for: {req.collaborators} | Status: {req.status} | Applications: {req.applications}</p>
                <button style={{ padding: '0.25rem 0.5rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '3px' }}>
                  Manage Applications
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )

  const StudentsTab = () => {
    const [topStudents] = useState([
      { id: 1, name: 'Alice Johnson', gpa: 3.9, skills: 'Python, ML', course: 'CS401' },
      { id: 2, name: 'Bob Smith', gpa: 3.8, skills: 'Java, Web Dev', course: 'CS301' },
      { id: 3, name: 'Carol Davis', gpa: 3.85, skills: 'AI, Research', course: 'CS401' }
    ])

    return (
      <div style={{ padding: '1rem' }}>
        <h3>👨‍🎓 Student Management</h3>
        
        <div style={{ marginBottom: '2rem' }}>
          <h4>Top Performing Students</h4>
          <div style={{ display: 'grid', gap: '1rem' }}>
            {topStudents.map(student => (
              <div key={student.id} style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <strong>{student.name}</strong><br/>
                  <small>GPA: {student.gpa} | Skills: {student.skills} | Course: {student.course}</small>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button 
                    onClick={() => {
                      const company = prompt('Recommend to which company/alumni:')
                      if (company) {
                        alert(`${student.name} recommended to ${company}`)
                        setNotifications([...notifications, {
                          id: Date.now(),
                          message: `Recommended ${student.name} for internship at ${company}`,
                          time: 'Just now'
                        }])
                      }
                    }}
                    style={{ padding: '0.25rem 0.5rem', background: '#10b981', color: 'white', border: 'none', borderRadius: '3px' }}
                  >
                    Recommend for Internship
                  </button>
                  <button 
                    onClick={() => {
                      const scholarship = prompt('Scholarship name:')
                      if (scholarship) {
                        setScholarshipNominations([...scholarshipNominations, {
                          id: Date.now(),
                          studentName: student.name,
                          scholarship,
                          nominatedDate: new Date().toLocaleDateString(),
                          status: 'Pending'
                        }])
                        alert(`${student.name} nominated for ${scholarship}`)
                      }
                    }}
                    style={{ padding: '0.25rem 0.5rem', background: '#f59e0b', color: 'white', border: 'none', borderRadius: '3px' }}
                  >
                    Nominate for Scholarship
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4>Scholarship Nominations</h4>
          <div style={{ display: 'grid', gap: '0.5rem' }}>
            {scholarshipNominations.map(nomination => (
              <div key={nomination.id} style={{ padding: '0.5rem', border: '1px solid #eee', borderRadius: '4px' }}>
                <strong>{nomination.studentName}</strong> - {nomination.scholarship} 
                <span style={{ marginLeft: '1rem', fontSize: '0.8rem', color: '#666' }}>
                  ({nomination.nominatedDate}) - {nomination.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  const GroupsTab = () => (
    <div style={{ padding: '1rem' }}>
      <h3>👥 Faculty Groups</h3>
      <div style={{ marginBottom: '2rem' }}>
        <button 
          onClick={() => {
            const name = prompt('Group name:')
            const description = prompt('Description:')
            if (name && description) {
              alert(`Group "${name}" created successfully!`)
            }
          }}
          style={{ padding: '0.5rem 1rem', background: '#6366f1', color: 'white', border: 'none', borderRadius: '5px' }}
        >
          + Create New Group
        </button>
      </div>
      
      <div style={{ display: 'grid', gap: '1rem' }}>
        {facultyGroups.map(group => (
          <div key={group.id} style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
            <h4>{group.name}</h4>
            <p>{group.description}</p>
            <p>Members: {group.members}</p>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button style={{ padding: '0.25rem 0.5rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '3px' }}>
                Enter Group
              </button>
              <button style={{ padding: '0.25rem 0.5rem', background: '#10b981', color: 'white', border: 'none', borderRadius: '3px' }}>
                Manage Members
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  const QnATab = () => (
    <div style={{ padding: '1rem' }}>
      <h3>❓ Q&A Boards</h3>
      <div style={{ marginBottom: '2rem' }}>
        <button 
          onClick={() => {
            const topic = prompt('Q&A Board topic:')
            const description = prompt('Description:')
            if (topic && description) {
              setQnaBoards([...qnaBoards, {
                id: Date.now(),
                topic,
                description,
                questions: 0,
                createdDate: new Date().toLocaleDateString()
              }])
            }
          }}
          style={{ padding: '0.5rem 1rem', background: '#06b6d4', color: 'white', border: 'none', borderRadius: '5px' }}
        >
          + Create Q&A Board
        </button>
      </div>
      
      <div style={{ display: 'grid', gap: '1rem' }}>
        {qnaBoards.map(board => (
          <div key={board.id} style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
            <h4>{board.topic}</h4>
            <p>{board.description}</p>
            <p>Questions: {board.questions} | Created: {board.createdDate}</p>
            <button style={{ padding: '0.25rem 0.5rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '3px' }}>
              Manage Q&A
            </button>
          </div>
        ))}
      </div>
    </div>
  )

  const NotificationsTab = () => (
    <div style={{ padding: '1rem' }}>
      <h3>🔔 Notifications</h3>
      <div style={{ display: 'grid', gap: '0.5rem' }}>
        {notifications.map(notification => (
          <div key={notification.id} style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '5px', background: '#f8f9fa' }}>
            <div>{notification.message}</div>
            <div style={{ fontSize: '0.8rem', color: '#666' }}>{notification.time}</div>
          </div>
        ))}
        {notifications.length === 0 && (
          <div style={{ padding: '2rem', textAlign: 'center', color: '#666' }}>No new notifications</div>
        )}
      </div>
    </div>
  )

  const tabs = [
    { id: 'profile', label: '👨‍🏫 Profile', component: ProfileTab },
    { id: 'mentorship', label: '🎯 Mentorship', component: MentorshipTab },
    { id: 'events', label: '📅 Events', component: EventsTab },
    { id: 'resources', label: '📚 Resources', component: ResourcesTab },
    { id: 'research', label: '🔬 Research Hub', component: ResearchHubTab },
    { id: 'students', label: '👨‍🎓 Students', component: StudentsTab },
    { id: 'groups', label: '👥 Groups', component: GroupsTab },
    { id: 'qna', label: '❓ Q&A Boards', component: QnATab },
    { id: 'notifications', label: `🔔 Notifications ${notifications.length > 0 ? `(${notifications.length})` : ''}`, component: NotificationsTab }
  ]

  const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component || ProfileTab

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc' }}>
      <div style={{ background: 'white', padding: '1rem', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ margin: 0 }}>🎓 Faculty Portal - {user.name}</h1>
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
                background: activeTab === tab.id ? '#667eea' : 'transparent',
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

export default FacultyPortal