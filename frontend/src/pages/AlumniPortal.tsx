import React, { useState } from 'react'

const AlumniPortal = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('profile')
  const [jobPostings, setJobPostings] = useState([])
  const [mentorshipOffers, setMentorshipOffers] = useState([])
  const [endorsements, setEndorsements] = useState([])
  const [forumPosts, setForumPosts] = useState([])
  const [industrySpotlights, setIndustrySpotlights] = useState([])
  const [projectShowcase, setProjectShowcase] = useState([])
  const [donations, setDonations] = useState([])
  const [reunionEvents, setReunionEvents] = useState([])
  const [startupShowcase, setStartupShowcase] = useState([])
  const [volunteerSignups, setVolunteerSignups] = useState([])
  const [mentorshipInsights, setMentorshipInsights] = useState([])
  const [notifications, setNotifications] = useState([])
  const [achievements, setAchievements] = useState([])

  const ProfileTab = () => (
    <div style={{ padding: '1rem' }}>
      <h3>Alumni Profile</h3>
      <div style={{ display: 'grid', gap: '2rem' }}>
        <div style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
          <h4>🎓 Graduation Details</h4>
          <div style={{ display: 'grid', gap: '0.5rem' }}>
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Graduation Year:</strong> 2020</p>
            <p><strong>Department:</strong> Computer Science</p>
            <p><strong>Degree:</strong> Bachelor of Technology</p>
            <p><strong>University:</strong> {user.university}</p>
          </div>
        </div>

        <div style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
          <h4>💼 Professional Information</h4>
          <div style={{ display: 'grid', gap: '0.5rem' }}>
            <p><strong>Current Company:</strong> Google Inc.</p>
            <p><strong>Job Title:</strong> Senior Software Engineer</p>
            <p><strong>Industry:</strong> Technology</p>
            <p><strong>Experience:</strong> 4 years</p>
            <p><strong>Location:</strong> San Francisco, CA</p>
          </div>
        </div>

        <div style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
          <h4>🏆 Professional Achievements</h4>
          <ul>
            <li>Led development of ML recommendation system</li>
            <li>Published 3 research papers in AI conferences</li>
            <li>Promoted to Senior Engineer in 2 years</li>
            <li>Mentored 15+ junior developers</li>
          </ul>
        </div>

        <div style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
          <h4>🎯 Industry Expertise</h4>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {['Machine Learning', 'Full Stack Development', 'System Design', 'Team Leadership', 'Product Management'].map((skill, index) => (
              <span key={index} style={{ padding: '0.25rem 0.5rem', background: '#f59e0b', color: 'white', borderRadius: '15px', fontSize: '0.8rem' }}>
                {skill}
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
            style={{ padding: '0.5rem 1rem', background: '#f59e0b', color: 'white', border: 'none', borderRadius: '5px' }}
          >
            + Share Achievement
          </button>
        </div>
      </div>
      
      {achievements.length > 0 && (
        <div style={{ marginTop: '2rem' }}>
          <h4>My Achievements</h4>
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
  )

  const MentorshipTab = () => (
    <div style={{ padding: '1rem' }}>
      <h3>🎯 Mentorship Program</h3>
      <div style={{ marginBottom: '2rem' }}>
        <button 
          onClick={() => {
            const skills = prompt('Skills/Topics you can mentor on (comma separated):')
            const availability = prompt('Availability (e.g., Weekends, Evenings):')
            const format = prompt('Preferred format (1:1, Group, Online):')
            if (skills && availability && format) {
              setMentorshipOffers([...mentorshipOffers, {
                id: Date.now(),
                skills: skills.split(',').map(s => s.trim()),
                availability,
                format,
                mentees: 0,
                status: 'Active'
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
            <h4>Mentorship Offer</h4>
            <p><strong>Skills:</strong> {offer.skills.join(', ')}</p>
            <p><strong>Availability:</strong> {offer.availability}</p>
            <p><strong>Format:</strong> {offer.format}</p>
            <p><strong>Current Mentees:</strong> {offer.mentees} | Status: {offer.status}</p>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button 
                onClick={() => {
                  alert(`Viewing applications for ${offer.skills.join(', ')}\n\nCurrent mentees: ${offer.mentees}`)
                }}
                style={{ padding: '0.25rem 0.5rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '3px' }}
              >
                View Applications
              </button>
              <button style={{ padding: '0.25rem 0.5rem', background: '#f59e0b', color: 'white', border: 'none', borderRadius: '3px' }}>
                Manage Mentees
              </button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '2rem' }}>
        <h4>Mentorship Insights Dashboard</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <div style={{ padding: '1rem', background: '#f0f9ff', borderRadius: '8px', textAlign: 'center' }}>
            <h3 style={{ color: '#0369a1', margin: 0 }}>12</h3>
            <p>Total Mentees</p>
          </div>
          <div style={{ padding: '1rem', background: '#f0fdf4', borderRadius: '8px', textAlign: 'center' }}>
            <h3 style={{ color: '#166534', margin: 0 }}>8</h3>
            <p>Successful Placements</p>
          </div>
          <div style={{ padding: '1rem', background: '#fefce8', borderRadius: '8px', textAlign: 'center' }}>
            <h3 style={{ color: '#a16207', margin: 0 }}>4.8</h3>
            <p>Average Rating</p>
          </div>
        </div>
      </div>
    </div>
  )

  const JobBoardTab = () => (
    <div style={{ padding: '1rem' }}>
      <h3>💼 Job & Internship Board</h3>
      <div style={{ marginBottom: '2rem' }}>
        <button 
          onClick={() => {
            const title = prompt('Job Title:')
            const company = prompt('Company:')
            const type = prompt('Type (Full-time/Internship/Part-time):')
            const location = prompt('Location:')
            const description = prompt('Job Description:')
            if (title && company && type) {
              setJobPostings([...jobPostings, {
                id: Date.now(),
                title,
                company,
                type,
                location: location || 'Remote',
                description: description || 'Job description not provided',
                postedBy: user.name,
                postedDate: new Date().toLocaleDateString(),
                applications: 0
              }])
            }
          }}
          style={{ padding: '0.5rem 1rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '5px' }}
        >
          + Post Job/Internship
        </button>
      </div>
      
      <div style={{ display: 'grid', gap: '1rem' }}>
        {jobPostings.map(job => (
          <div key={job.id} style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
            <h4>{job.title}</h4>
            <p><strong>Company:</strong> {job.company}</p>
            <p><strong>Type:</strong> {job.type} | <strong>Location:</strong> {job.location}</p>
            <p><strong>Description:</strong> {job.description}</p>
            <p><strong>Posted by:</strong> {job.postedBy} on {job.postedDate}</p>
            <p><strong>Applications:</strong> {job.applications}</p>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button 
                onClick={() => {
                  alert(`Job: ${job.title} at ${job.company}\n\nApplications: ${job.applications}\nType: ${job.type}`)
                }}
                style={{ padding: '0.25rem 0.5rem', background: '#10b981', color: 'white', border: 'none', borderRadius: '3px' }}
              >
                View Applications
              </button>
              <button style={{ padding: '0.25rem 0.5rem', background: '#f59e0b', color: 'white', border: 'none', borderRadius: '3px' }}>
                Edit Posting
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  const EndorsementsTab = () => {
    const [students] = useState([
      { id: 1, name: 'Alice Johnson', skills: ['Python', 'Machine Learning'], batch: '2024' },
      { id: 2, name: 'Bob Smith', skills: ['React', 'Node.js'], batch: '2024' },
      { id: 3, name: 'Carol Davis', skills: ['Data Science', 'SQL'], batch: '2023' }
    ])

    return (
      <div style={{ padding: '1rem' }}>
        <h3>⭐ Student Skill Endorsements</h3>
        <div style={{ display: 'grid', gap: '1rem' }}>
          {students.map(student => (
            <div key={student.id} style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h4>{student.name}</h4>
                <p>Batch: {student.batch}</p>
                <p>Skills: {student.skills.join(', ')}</p>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {student.skills.map((skill, index) => (
                  <button 
                    key={index}
                    onClick={() => {
                      setEndorsements([...endorsements, {
                        id: Date.now(),
                        studentName: student.name,
                        skill,
                        endorsedBy: user.name,
                        date: new Date().toLocaleDateString()
                      }])
                      alert(`Endorsed ${student.name} for ${skill}`)
                    }}
                    style={{ padding: '0.25rem 0.5rem', background: '#10b981', color: 'white', border: 'none', borderRadius: '3px', fontSize: '0.8rem' }}
                  >
                    Endorse {skill}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '2rem' }}>
          <h4>My Endorsements</h4>
          <div style={{ display: 'grid', gap: '0.5rem' }}>
            {endorsements.map(endorsement => (
              <div key={endorsement.id} style={{ padding: '0.5rem', border: '1px solid #eee', borderRadius: '4px' }}>
                Endorsed <strong>{endorsement.studentName}</strong> for <strong>{endorsement.skill}</strong> on {endorsement.date}
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  const ForumsTab = () => (
    <div style={{ padding: '1rem' }}>
      <h3>💬 Career Advice Forums</h3>
      <div style={{ marginBottom: '2rem' }}>
        <button 
          onClick={() => {
            const title = prompt('Discussion Title:')
            const content = prompt('Your advice/question:')
            const category = prompt('Category (Career Tips/Industry Insights/Job Search):')
            if (title && content) {
              setForumPosts([...forumPosts, {
                id: Date.now(),
                title,
                content,
                category: category || 'General',
                author: user.name,
                date: new Date().toLocaleDateString(),
                replies: 0,
                likes: 0
              }])
            }
          }}
          style={{ padding: '0.5rem 1rem', background: '#8b5cf6', color: 'white', border: 'none', borderRadius: '5px' }}
        >
          + Start Discussion
        </button>
      </div>
      
      <div style={{ display: 'grid', gap: '1rem' }}>
        {forumPosts.map(post => (
          <div key={post.id} style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
            <h4>{post.title}</h4>
            <p><strong>Category:</strong> {post.category}</p>
            <p>{post.content}</p>
            <p><strong>By:</strong> {post.author} on {post.date}</p>
            <p>👍 {post.likes} likes | 💬 {post.replies} replies</p>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button 
                onClick={() => {
                  setForumPosts(forumPosts.map(p => 
                    p.id === post.id ? { ...p, likes: p.likes + 1 } : p
                  ))
                }}
                style={{ padding: '0.25rem 0.5rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '3px' }}
              >
                Like
              </button>
              <button style={{ padding: '0.25rem 0.5rem', background: '#10b981', color: 'white', border: 'none', borderRadius: '3px' }}>
                Reply
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  const IndustrySpotlightTab = () => (
    <div style={{ padding: '1rem' }}>
      <h3>🌟 Industry Spotlight Sessions</h3>
      <div style={{ marginBottom: '2rem' }}>
        <button 
          onClick={() => {
            const title = prompt('Session Title:')
            const topic = prompt('Topic/Industry:')
            const date = prompt('Date (YYYY-MM-DD):')
            const time = prompt('Time:')
            const format = prompt('Format (Webinar/Workshop/Panel):')
            if (title && topic && date) {
              setIndustrySpotlights([...industrySpotlights, {
                id: Date.now(),
                title,
                topic,
                date,
                time: time || 'TBD',
                format: format || 'Webinar',
                host: user.name,
                registrations: 0
              }])
            }
          }}
          style={{ padding: '0.5rem 1rem', background: '#ef4444', color: 'white', border: 'none', borderRadius: '5px' }}
        >
          + Host Spotlight Session
        </button>
      </div>
      
      <div style={{ display: 'grid', gap: '1rem' }}>
        {industrySpotlights.map(session => (
          <div key={session.id} style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
            <h4>{session.title}</h4>
            <p><strong>Topic:</strong> {session.topic}</p>
            <p><strong>Format:</strong> {session.format}</p>
            <p><strong>Date:</strong> {session.date} at {session.time}</p>
            <p><strong>Host:</strong> {session.host}</p>
            <p><strong>Registrations:</strong> {session.registrations}</p>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button style={{ padding: '0.25rem 0.5rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '3px' }}>
                Manage Session
              </button>
              <button style={{ padding: '0.25rem 0.5rem', background: '#10b981', color: 'white', border: 'none', borderRadius: '3px' }}>
                View Attendees
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  const ProjectShowcaseTab = () => (
    <div style={{ padding: '1rem' }}>
      <h3>🚀 Project Showcase</h3>
      <div style={{ marginBottom: '2rem' }}>
        <button 
          onClick={() => {
            const title = prompt('Project Title:')
            const description = prompt('Project Description:')
            const impact = prompt('Campus Impact:')
            const technologies = prompt('Technologies Used:')
            if (title && description) {
              setProjectShowcase([...projectShowcase, {
                id: Date.now(),
                title,
                description,
                impact: impact || 'Not specified',
                technologies: technologies || 'Not specified',
                contributor: user.name,
                date: new Date().toLocaleDateString(),
                likes: 0
              }])
            }
          }}
          style={{ padding: '0.5rem 1rem', background: '#06b6d4', color: 'white', border: 'none', borderRadius: '5px' }}
        >
          + Showcase Project
        </button>
      </div>
      
      <div style={{ display: 'grid', gap: '1rem' }}>
        {projectShowcase.map(project => (
          <div key={project.id} style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
            <h4>{project.title}</h4>
            <p><strong>Description:</strong> {project.description}</p>
            <p><strong>Campus Impact:</strong> {project.impact}</p>
            <p><strong>Technologies:</strong> {project.technologies}</p>
            <p><strong>Contributor:</strong> {project.contributor} | {project.date}</p>
            <p>👍 {project.likes} likes</p>
            <button style={{ padding: '0.25rem 0.5rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '3px' }}>
              Like Project
            </button>
          </div>
        ))}
      </div>
    </div>
  )

  const DonationsTab = () => (
    <div style={{ padding: '1rem' }}>
      <h3>💰 Donations & Fundraising</h3>
      <div style={{ marginBottom: '2rem' }}>
        <button 
          onClick={() => {
            const cause = prompt('Donation Cause (Scholarship/Lab Equipment/Event):')
            const amount = prompt('Donation Amount ($):')
            const message = prompt('Optional Message:')
            if (cause && amount) {
              setDonations([...donations, {
                id: Date.now(),
                cause,
                amount: parseFloat(amount),
                message: message || '',
                donor: user.name,
                date: new Date().toLocaleDateString()
              }])
              alert(`Thank you for donating $${amount} to ${cause}!`)
            }
          }}
          style={{ padding: '0.5rem 1rem', background: '#10b981', color: 'white', border: 'none', borderRadius: '5px' }}
        >
          + Make Donation
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        <div style={{ padding: '1rem', background: '#f0f9ff', borderRadius: '8px' }}>
          <h4>🎓 Scholarship Fund</h4>
          <p>Goal: $50,000 | Raised: $32,000</p>
          <div style={{ background: '#ddd', borderRadius: '10px', height: '10px' }}>
            <div style={{ background: '#667eea', borderRadius: '10px', height: '10px', width: '64%' }}></div>
          </div>
        </div>
        <div style={{ padding: '1rem', background: '#f0fdf4', borderRadius: '8px' }}>
          <h4>🔬 Lab Equipment</h4>
          <p>Goal: $25,000 | Raised: $18,500</p>
          <div style={{ background: '#ddd', borderRadius: '10px', height: '10px' }}>
            <div style={{ background: '#10b981', borderRadius: '10px', height: '10px', width: '74%' }}></div>
          </div>
        </div>
        <div style={{ padding: '1rem', background: '#fefce8', borderRadius: '8px' }}>
          <h4>🎉 Annual Events</h4>
          <p>Goal: $15,000 | Raised: $8,200</p>
          <div style={{ background: '#ddd', borderRadius: '10px', height: '10px' }}>
            <div style={{ background: '#f59e0b', borderRadius: '10px', height: '10px', width: '55%' }}></div>
          </div>
        </div>
      </div>
      
      <div>
        <h4>My Donations</h4>
        <div style={{ display: 'grid', gap: '0.5rem' }}>
          {donations.map(donation => (
            <div key={donation.id} style={{ padding: '0.5rem', border: '1px solid #eee', borderRadius: '4px' }}>
              <strong>${donation.amount}</strong> donated to <strong>{donation.cause}</strong> on {donation.date}
              {donation.message && <p style={{ fontSize: '0.9rem', color: '#666' }}>"{donation.message}"</p>}
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const AlumniDirectoryTab = () => {
    const [searchFilters, setSearchFilters] = useState({ batch: '', department: '', skills: '', location: '' })
    const [alumniDirectory] = useState([
      { id: 1, name: 'John Doe', batch: '2019', department: 'CS', company: 'Microsoft', location: 'Seattle', skills: ['C#', '.NET'] },
      { id: 2, name: 'Jane Smith', batch: '2020', department: 'EE', company: 'Tesla', location: 'Austin', skills: ['Hardware', 'IoT'] },
      { id: 3, name: 'Mike Johnson', batch: '2018', department: 'CS', company: 'Apple', location: 'Cupertino', skills: ['iOS', 'Swift'] }
    ])

    return (
      <div style={{ padding: '1rem' }}>
        <h3>📋 Alumni Directory</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
          <input 
            placeholder="Filter by batch" 
            value={searchFilters.batch}
            onChange={(e) => setSearchFilters({...searchFilters, batch: e.target.value})}
            style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
          />
          <input 
            placeholder="Filter by department" 
            value={searchFilters.department}
            onChange={(e) => setSearchFilters({...searchFilters, department: e.target.value})}
            style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
          />
          <input 
            placeholder="Filter by skills" 
            value={searchFilters.skills}
            onChange={(e) => setSearchFilters({...searchFilters, skills: e.target.value})}
            style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
          />
          <input 
            placeholder="Filter by location" 
            value={searchFilters.location}
            onChange={(e) => setSearchFilters({...searchFilters, location: e.target.value})}
            style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
          />
        </div>
        
        <div style={{ display: 'grid', gap: '1rem' }}>
          {alumniDirectory.map(alumni => (
            <div key={alumni.id} style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h4>{alumni.name}</h4>
                <p>Batch: {alumni.batch} | {alumni.department} | {alumni.company}</p>
                <p>Location: {alumni.location} | Skills: {alumni.skills.join(', ')}</p>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button style={{ padding: '0.25rem 0.5rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '3px' }}>
                  Connect
                </button>
                <button style={{ padding: '0.25rem 0.5rem', background: '#10b981', color: 'white', border: 'none', borderRadius: '3px' }}>
                  Message
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  const ReunionPlannerTab = () => (
    <div style={{ padding: '1rem' }}>
      <h3>🎉 Reunion Planner</h3>
      <div style={{ marginBottom: '2rem' }}>
        <button 
          onClick={() => {
            const title = prompt('Reunion Event Title:')
            const date = prompt('Date (YYYY-MM-DD):')
            const location = prompt('Location:')
            const description = prompt('Event Description:')
            if (title && date && location) {
              setReunionEvents([...reunionEvents, {
                id: Date.now(),
                title,
                date,
                location,
                description: description || 'Reunion event',
                organizer: user.name,
                attendees: 0
              }])
            }
          }}
          style={{ padding: '0.5rem 1rem', background: '#f59e0b', color: 'white', border: 'none', borderRadius: '5px' }}
        >
          + Propose Reunion
        </button>
      </div>
      
      <div style={{ display: 'grid', gap: '1rem' }}>
        {reunionEvents.map(event => (
          <div key={event.id} style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
            <h4>{event.title}</h4>
            <p><strong>Date:</strong> {event.date}</p>
            <p><strong>Location:</strong> {event.location}</p>
            <p><strong>Description:</strong> {event.description}</p>
            <p><strong>Organizer:</strong> {event.organizer}</p>
            <p><strong>Expected Attendees:</strong> {event.attendees}</p>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button style={{ padding: '0.25rem 0.5rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '3px' }}>
                RSVP
              </button>
              <button style={{ padding: '0.25rem 0.5rem', background: '#10b981', color: 'white', border: 'none', borderRadius: '3px' }}>
                Share Event
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  const StartupShowcaseTab = () => (
    <div style={{ padding: '1rem' }}>
      <h3>🚀 Startup Showcase</h3>
      <div style={{ marginBottom: '2rem' }}>
        <button 
          onClick={() => {
            const name = prompt('Startup Name:')
            const description = prompt('Description:')
            const industry = prompt('Industry:')
            const stage = prompt('Stage (Idea/MVP/Growth/Scale):')
            const hiring = prompt('Currently hiring? (Yes/No):')
            if (name && description) {
              setStartupShowcase([...startupShowcase, {
                id: Date.now(),
                name,
                description,
                industry: industry || 'Technology',
                stage: stage || 'Growth',
                hiring: hiring === 'Yes',
                founder: user.name,
                date: new Date().toLocaleDateString()
              }])
            }
          }}
          style={{ padding: '0.5rem 1rem', background: '#ef4444', color: 'white', border: 'none', borderRadius: '5px' }}
        >
          + List My Startup
        </button>
      </div>
      
      <div style={{ display: 'grid', gap: '1rem' }}>
        {startupShowcase.map(startup => (
          <div key={startup.id} style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
            <h4>{startup.name}</h4>
            <p><strong>Industry:</strong> {startup.industry} | <strong>Stage:</strong> {startup.stage}</p>
            <p><strong>Description:</strong> {startup.description}</p>
            <p><strong>Founder:</strong> {startup.founder} | Listed: {startup.date}</p>
            {startup.hiring && (
              <p style={{ color: '#10b981', fontWeight: 'bold' }}>🟢 Currently Hiring Interns</p>
            )}
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button style={{ padding: '0.25rem 0.5rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '3px' }}>
                Learn More
              </button>
              {startup.hiring && (
                <button style={{ padding: '0.25rem 0.5rem', background: '#10b981', color: 'white', border: 'none', borderRadius: '3px' }}>
                  Apply for Internship
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  const VolunteeringTab = () => (
    <div style={{ padding: '1rem' }}>
      <h3>🤝 Volunteering Opportunities</h3>
      <div style={{ display: 'grid', gap: '1rem' }}>
        <div style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
          <h4>Guest Lecture Opportunities</h4>
          <p>Share your industry experience with current students</p>
          <button 
            onClick={() => {
              const subject = prompt('Subject/Topic you can teach:')
              const availability = prompt('Your availability:')
              if (subject) {
                setVolunteerSignups([...volunteerSignups, {
                  id: Date.now(),
                  type: 'Guest Lecture',
                  subject,
                  availability: availability || 'Flexible',
                  volunteer: user.name,
                  date: new Date().toLocaleDateString()
                }])
                alert('Signed up for guest lecture opportunity!')
              }
            }}
            style={{ padding: '0.5rem 1rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '5px' }}
          >
            Sign Up for Guest Lectures
          </button>
        </div>

        <div style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
          <h4>Hackathon Judging</h4>
          <p>Judge student hackathons and coding competitions</p>
          <button 
            onClick={() => {
              const expertise = prompt('Your judging expertise area:')
              if (expertise) {
                setVolunteerSignups([...volunteerSignups, {
                  id: Date.now(),
                  type: 'Hackathon Judge',
                  subject: expertise,
                  availability: 'Event-based',
                  volunteer: user.name,
                  date: new Date().toLocaleDateString()
                }])
                alert('Signed up for hackathon judging!')
              }
            }}
            style={{ padding: '0.5rem 1rem', background: '#10b981', color: 'white', border: 'none', borderRadius: '5px' }}
          >
            Sign Up for Judging
          </button>
        </div>

        <div style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
          <h4>Career Counseling</h4>
          <p>Provide one-on-one career guidance to students</p>
          <button 
            onClick={() => {
              const specialization = prompt('Career specialization area:')
              if (specialization) {
                setVolunteerSignups([...volunteerSignups, {
                  id: Date.now(),
                  type: 'Career Counseling',
                  subject: specialization,
                  availability: 'Weekly sessions',
                  volunteer: user.name,
                  date: new Date().toLocaleDateString()
                }])
                alert('Signed up for career counseling!')
              }
            }}
            style={{ padding: '0.5rem 1rem', background: '#f59e0b', color: 'white', border: 'none', borderRadius: '5px' }}
          >
            Sign Up for Counseling
          </button>
        </div>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <h4>My Volunteer Commitments</h4>
        <div style={{ display: 'grid', gap: '0.5rem' }}>
          {volunteerSignups.map(signup => (
            <div key={signup.id} style={{ padding: '0.5rem', border: '1px solid #eee', borderRadius: '4px' }}>
              <strong>{signup.type}</strong> - {signup.subject} | {signup.availability} | Signed up: {signup.date}
            </div>
          ))}
        </div>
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
    { id: 'profile', label: '🎯 Profile', component: ProfileTab },
    { id: 'mentorship', label: '🎯 Mentorship', component: MentorshipTab },
    { id: 'jobs', label: '💼 Job Board', component: JobBoardTab },
    { id: 'endorsements', label: '⭐ Endorsements', component: EndorsementsTab },
    { id: 'forums', label: '💬 Forums', component: ForumsTab },
    { id: 'spotlight', label: '🌟 Industry Spotlight', component: IndustrySpotlightTab },
    { id: 'projects', label: '🚀 Project Showcase', component: ProjectShowcaseTab },
    { id: 'donations', label: '💰 Donations', component: DonationsTab },
    { id: 'directory', label: '📋 Alumni Directory', component: AlumniDirectoryTab },
    { id: 'reunions', label: '🎉 Reunions', component: ReunionPlannerTab },
    { id: 'startups', label: '🚀 Startups', component: StartupShowcaseTab },
    { id: 'volunteering', label: '🤝 Volunteering', component: VolunteeringTab },
    { id: 'notifications', label: `🔔 Notifications ${notifications.length > 0 ? `(${notifications.length})` : ''}`, component: NotificationsTab }
  ]

  const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component || ProfileTab

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc' }}>
      <div style={{ background: 'white', padding: '1rem', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ margin: 0 }}>🎯 Alumni Portal - {user.name}</h1>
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
                background: activeTab === tab.id ? '#f59e0b' : 'transparent',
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

export default AlumniPortal