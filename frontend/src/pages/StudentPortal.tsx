import React, { useState } from 'react'

const StudentPortal = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('profile')
  const [profilePhoto, setProfilePhoto] = useState(localStorage.getItem('profilePhoto') || null)
  
  // Separate state for each profile field
  const [profileName, setProfileName] = useState(localStorage.getItem('profileName') || user.name || '')
  const [profileBatch, setProfileBatch] = useState(localStorage.getItem('profileBatch') || '')
  const [profileDepartment, setProfileDepartment] = useState(localStorage.getItem('profileDepartment') || '')
  const [profilePosition, setProfilePosition] = useState(localStorage.getItem('profilePosition') || '')
  const [profileSkills, setProfileSkills] = useState(localStorage.getItem('profileSkills') || '')
  const [profileCertifications, setProfileCertifications] = useState(localStorage.getItem('profileCertifications') || '')
  const [profileBio, setProfileBio] = useState(localStorage.getItem('profileBio') || '')
  const [profilePortfolio, setProfilePortfolio] = useState(localStorage.getItem('profilePortfolio') || '')
  const [profilePrivacy, setProfilePrivacy] = useState(localStorage.getItem('profilePrivacy') || 'Public Profile')
  const [connectionRequests, setConnectionRequests] = useState([
    { id: 1, name: 'Alice Johnson', batch: '2023', department: 'Computer Science', status: 'pending' },
    { id: 2, name: 'Bob Smith', batch: '2022', department: 'Electrical Engineering', status: 'pending' },
  ])
  const [connections, setConnections] = useState([
    { id: 3, name: 'Carol Davis', batch: '2021', department: 'Mechanical Engineering' },
    { id: 4, name: 'David Wilson', batch: '2023', department: 'Computer Science' },
  ])
  const [following, setFollowing] = useState([
    { id: 5, name: 'Prof. Emily Brown', department: 'Computer Science' },
    { id: 6, name: 'Dr. Michael Lee', department: 'Mathematics' },
  ])

  const handleConnectionRequest = (requestId, action) => {
    setConnectionRequests(prev => prev.map(req => 
      req.id === requestId ? { ...req, status: action === 'accept' ? 'accepted' : 'declined' } : req
    ))
    
    if (action === 'accept') {
      const acceptedRequest = connectionRequests.find(req => req.id === requestId)
      if (acceptedRequest) {
        setConnections(prev => [...prev, {
          id: acceptedRequest.id,
          name: acceptedRequest.name,
          batch: acceptedRequest.batch,
          department: acceptedRequest.department
        }])
      }
    }
  }
  const [messages, setMessages] = useState({
    'Study Group': [{ id: 1, sender: 'You', text: 'Hey, when is our next meeting?', time: '2:30 PM' }, { id: 2, sender: 'John', text: 'Tomorrow at 3 PM in the library', time: '2:35 PM' }],
    'CS Project Team': [{ id: 1, sender: 'Alice', text: 'Code review at 4 PM today', time: '1:00 PM' }],
    'Dr. Smith': [{ id: 1, sender: 'Dr. Smith', text: 'Assignment deadline extended to Friday', time: '10:00 AM' }]
  })
  const [selectedChat, setSelectedChat] = useState('Study Group')
  const [newMessage, setNewMessage] = useState('')
  const [posts, setPosts] = useState([
    { id: 1, author: 'Alice Brown', content: 'Looking for study partners for Data Structures!', likes: 5, comments: [{ id: 1, author: 'Bob', text: 'I\'m interested!' }], liked: false },
    { id: 2, author: 'Bob Wilson', content: 'Great seminar on AI today. Thanks Prof. Smith!', likes: 12, comments: [{ id: 1, author: 'Sarah', text: 'Agreed! Very informative' }], liked: true }
  ])
  const [newPost, setNewPost] = useState('')
  const [mentorshipRequests, setMentorshipRequests] = useState([])
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'connection', from: 'John Doe', message: 'sent you a connection request', time: '2 min ago' },
    { id: 2, type: 'message', from: 'Dr. Smith', message: 'sent you a message', time: '5 min ago' }
  ])
  const [editingComment, setEditingComment] = useState(null)
  const [editCommentText, setEditCommentText] = useState('')
  const [eventRegistrations, setEventRegistrations] = useState([])
  const [showConnectionsList, setShowConnectionsList] = useState(null)
  const [followers] = useState([
    { id: 7, name: 'Emma Wilson', batch: '2024', department: 'Computer Science', photo: '👩🎓' },
    { id: 8, name: 'James Brown', batch: '2023', department: 'Mathematics', photo: '👨🎓' },
  ])
  const [achievements, setAchievements] = useState([])

  const ProfileTab = () => {
    if (showConnectionsList) {
      const listData = showConnectionsList === 'connections' ? connections : 
                      showConnectionsList === 'following' ? following : followers
      const title = showConnectionsList === 'connections' ? 'My Connections' :
                   showConnectionsList === 'following' ? 'Following' : 'Followers'
      
      return (
        <div style={{ padding: '1rem' }}>
          <button 
            onClick={() => setShowConnectionsList(null)}
            style={{ marginBottom: '1rem', padding: '0.5rem', background: '#f3f4f6', border: '1px solid #ddd', borderRadius: '3px' }}
          >
            ← Back to Profile
          </button>
          <h3>{title}</h3>
          <div style={{ display: 'grid', gap: '1rem' }}>
            {listData.map(person => (
              <div key={person.id} style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '5px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ fontSize: '2rem' }}>{person.photo || '👤'}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 'bold' }}>{person.name}</div>
                  <div style={{ fontSize: '0.9rem', color: '#666' }}>
                    {person.department}{person.batch && ` • ${person.batch}`}
                  </div>
                </div>
                <button 
                  onClick={() => {
                    setMessages({ ...messages, [person.name]: [] })
                    setSelectedChat(person.name)
                    setActiveTab('messages')
                    setShowConnectionsList(null)
                  }}
                  style={{ padding: '0.25rem 0.5rem', background: '#10b981', color: 'white', border: 'none', borderRadius: '3px' }}
                >
                  Message
                </button>
              </div>
            ))}
          </div>
        </div>
      )
    }
    
    return (
    <div style={{ padding: '1rem' }}>
      <h3>My Profile</h3>
      <div style={{ display: 'flex', gap: '2rem' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: '150px', height: '150px', border: '2px solid #ddd', borderRadius: '50%', overflow: 'hidden', marginBottom: '1rem', background: '#f5f5f5', position: 'relative', cursor: 'pointer' }}
               onClick={() => document.getElementById('photo-upload').click()}>
            {profilePhoto ? (
              <img src={profilePhoto} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem' }}>👤</div>
            )}
          </div>
          <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', fontSize: '14px', color: '#666', marginBottom: '1rem' }}>
            <span 
              onClick={() => setShowConnectionsList('connections')}
              style={{ cursor: 'pointer', color: '#667eea' }}
            >
              <strong>{connections.length}</strong> Connections
            </span>
            <span 
              onClick={() => setShowConnectionsList('following')}
              style={{ cursor: 'pointer', color: '#667eea' }}
            >
              <strong>{following.length}</strong> Following
            </span>
            <span 
              onClick={() => setShowConnectionsList('followers')}
              style={{ cursor: 'pointer', color: '#667eea' }}
            >
              <strong>{followers.length}</strong> Followers
            </span>
          </div>
          <input 
            id="photo-upload"
            type="file" 
            accept="image/*" 
            onChange={(e) => {
              const file = e.target.files[0]
              if (file) {
                const reader = new FileReader()
                reader.onload = (e) => {
                  setProfilePhoto(e.target.result)
                  localStorage.setItem('profilePhoto', e.target.result)
                }
                reader.readAsDataURL(file)
              }
            }}
            style={{ display: 'none' }} 
          />
          <button 
            onClick={() => document.getElementById('photo-upload').click()}
            style={{ display: 'block', margin: '0.5rem auto', padding: '0.25rem 0.5rem', fontSize: '0.8rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '3px' }}
          >
            Upload Photo
          </button>
          {profilePhoto && (
            <button 
              onClick={() => {
                setProfilePhoto(null)
                localStorage.removeItem('profilePhoto')
              }}
              style={{ display: 'block', margin: '0.25rem auto', padding: '0.25rem 0.5rem', fontSize: '0.8rem', background: '#ef4444', color: 'white', border: 'none', borderRadius: '3px' }}
            >
              Remove Photo
            </button>
          )}
        </div>
        <div style={{ flex: 1, display: 'grid', gap: '1rem', maxWidth: '600px' }}>
          <input 
            key="profile-name"
            placeholder="Full Name" 
            value={profileName}
            onChange={(e) => setProfileName(e.target.value)}
            style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '20px', outline: 'none' }}
            autoComplete="off"
          />
          <input 
            key="profile-batch"
            placeholder="Batch (e.g., 2024)" 
            value={profileBatch}
            onChange={(e) => setProfileBatch(e.target.value)}
            style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '20px', outline: 'none' }}
            autoComplete="off"
          />
          <input 
            key="profile-department"
            placeholder="Department" 
            value={profileDepartment}
            onChange={(e) => setProfileDepartment(e.target.value)}
            style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '20px', outline: 'none' }}
            autoComplete="off"
          />
          <input 
            key="profile-position"
            placeholder="Current Position/Year" 
            value={profilePosition}
            onChange={(e) => setProfilePosition(e.target.value)}
            style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '20px', outline: 'none' }}
            autoComplete="off"
          />
          <input 
            key="profile-skills"
            placeholder="Skills (comma separated)" 
            value={profileSkills}
            onChange={(e) => setProfileSkills(e.target.value)}
            style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '20px', outline: 'none' }}
            autoComplete="off"
          />
          <input 
            key="profile-certifications"
            placeholder="Certifications" 
            value={profileCertifications}
            onChange={(e) => setProfileCertifications(e.target.value)}
            style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '20px', outline: 'none' }}
            autoComplete="off"
          />
          <textarea 
            key="profile-bio"
            placeholder="Bio" 
            rows={3} 
            value={profileBio}
            onChange={(e) => setProfileBio(e.target.value)}
            style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '20px', outline: 'none' }}
            autoComplete="off"
          />
          <input 
            key="profile-portfolio"
            placeholder="Portfolio/LinkedIn Links" 
            value={profilePortfolio}
            onChange={(e) => setProfilePortfolio(e.target.value)}
            style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '20px', outline: 'none' }}
            autoComplete="off"
          />
          <select 
            value={profilePrivacy}
            onChange={(e) => setProfilePrivacy(e.target.value)}
            style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '3px' }}
          >
            <option>Public Profile</option>
            <option>Connections Only</option>
            <option>Private</option>
          </select>
          <button 
            onClick={() => {
              alert('Profile updated successfully!')
            }}
            style={{ padding: '0.5rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '3px' }}
          >
            Update Profile
          </button>
          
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
            style={{ padding: '0.5rem', background: '#10b981', color: 'white', border: 'none', borderRadius: '3px', marginTop: '0.5rem' }}
          >
            🏆 Share Achievement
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
  }

  const ConnectionsTab = () => {
    const [searchTerm, setSearchTerm] = useState('')
    const [selectedProfile, setSelectedProfile] = useState(null)
    
    const people = [
      { id: 1, name: 'Dr. Sarah Johnson', role: 'Faculty', dept: 'Computer Science', skills: 'AI, Machine Learning', bio: 'Professor with 15 years experience in AI research', photo: '👩‍🏫', company: 'University Faculty', batch: null },
      { id: 2, name: 'Mike Chen', role: 'Alumni', dept: 'Computer Science', skills: 'Full Stack Development', bio: 'Senior Software Engineer at Google', photo: '👨‍💻', company: 'Google', batch: '2020' },
      { id: 3, name: 'Lisa Wang', role: 'Alumni', dept: 'Business', skills: 'Product Management', bio: 'Product Manager at Microsoft', photo: '👩‍💼', company: 'Microsoft', batch: '2019' },
      { id: 4, name: 'Prof. David Smith', role: 'Faculty', dept: 'Mathematics', skills: 'Statistics, Data Science', bio: 'Mathematics Professor and Data Science researcher', photo: '👨‍🏫', company: 'University Faculty', batch: null },
      { id: 5, name: 'John Doe', role: 'Student', dept: 'Computer Science', skills: 'Python, React', bio: 'Final year CS student', photo: '👨‍🎓', company: null, batch: '2024' }
    ]
    
    const [roleFilter, setRoleFilter] = useState('')
    
    const filteredPeople = people.filter(person => {
      const matchesSearch = person.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        person.dept.toLowerCase().includes(searchTerm.toLowerCase()) ||
        person.skills.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesRole = !roleFilter || person.role === roleFilter
      return matchesSearch && matchesRole
    })
    
    if (selectedProfile) {
      return (
        <div style={{ padding: '1rem' }}>
          <button onClick={() => setSelectedProfile(null)} style={{ marginBottom: '1rem', padding: '0.5rem' }}>← Back to Search</button>
          <div style={{ display: 'flex', gap: '2rem', padding: '2rem', border: '1px solid #ddd', borderRadius: '10px' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>{selectedProfile.photo}</div>
              <div style={{ padding: '0.25rem 0.5rem', background: selectedProfile.role === 'Faculty' ? '#10b981' : selectedProfile.role === 'Alumni' ? '#f59e0b' : '#667eea', color: 'white', borderRadius: '15px', fontSize: '0.8rem' }}>
                {selectedProfile.role}
              </div>
            </div>
            <div style={{ flex: 1 }}>
              <h2 style={{ margin: '0 0 0.5rem 0' }}>{selectedProfile.name}</h2>
              <p style={{ color: '#666', margin: '0.25rem 0' }}>{selectedProfile.dept} Department</p>
              {selectedProfile.company && <p style={{ color: '#666', margin: '0.25rem 0' }}>{selectedProfile.company}</p>}
              {selectedProfile.batch && <p style={{ color: '#666', margin: '0.25rem 0' }}>Batch: {selectedProfile.batch}</p>}
              <p style={{ margin: '1rem 0' }}><strong>Skills:</strong> {selectedProfile.skills}</p>
              <p style={{ margin: '1rem 0' }}>{selectedProfile.bio}</p>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                <button 
                  onClick={() => {
                    setConnectionRequests([...connectionRequests, { id: Date.now(), to: selectedProfile.name, status: 'sent' }])
                    setNotifications([...notifications, {
                      id: Date.now(),
                      type: 'connection',
                      from: user.name,
                      message: `sent a connection request to ${selectedProfile.name}`,
                      time: 'Just now'
                    }])
                    alert(`Connection request sent to ${selectedProfile.name}`)
                  }}
                  style={{ padding: '0.5rem 1rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '5px' }}
                >
                  Send Connection Request
                </button>
                <button 
                  onClick={() => {
                    setMessages({ ...messages, [selectedProfile.name]: [] })
                    setSelectedChat(selectedProfile.name)
                    setNotifications([...notifications, {
                      id: Date.now(),
                      type: 'message',
                      from: user.name,
                      message: `started a conversation with ${selectedProfile.name}`,
                      time: 'Just now'
                    }])
                    setActiveTab('messages')
                    setSelectedProfile(null)
                  }}
                  style={{ padding: '0.5rem 1rem', background: '#10b981', color: 'white', border: 'none', borderRadius: '5px' }}
                >
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      )
    }
    
    return (
      <div style={{ padding: '1rem' }}>
        <h3>Connect with People</h3>
        <div style={{ marginBottom: '1rem', display: 'flex', gap: '1rem' }}>
          <input 
            placeholder="Search by name, department, or skills..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ padding: '0.5rem', width: '400px' }} 
          />
          <select 
            onChange={(e) => setRoleFilter(e.target.value)}
            style={{ padding: '0.5rem' }}
          >
            <option value="">All Roles</option>
            <option value="Faculty">Faculty</option>
            <option value="Alumni">Alumni</option>
            <option value="Student">Students</option>
          </select>
        </div>
        <div style={{ display: 'grid', gap: '1rem' }}>
          {filteredPeople.map((person) => (
            <div key={person.id} style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '5px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ fontSize: '2rem' }}>{person.photo}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 'bold', marginBottom: '0.25rem' }}>{person.name}</div>
                <div style={{ fontSize: '0.9rem', color: '#666' }}>{person.role} • {person.dept}</div>
                <div style={{ fontSize: '0.8rem', color: '#888' }}>{person.skills}</div>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button 
                  onClick={() => setSelectedProfile(person)}
                  style={{ padding: '0.25rem 0.5rem', background: '#f3f4f6', border: '1px solid #ddd', borderRadius: '3px' }}
                >
                  View Profile
                </button>
                <button 
                  onClick={() => {
                    setConnectionRequests([...connectionRequests, { id: Date.now(), to: person.name, status: 'sent' }])
                    // Send notification to the person
                    setNotifications([...notifications, {
                      id: Date.now(),
                      type: 'connection',
                      from: user.name,
                      message: `sent a connection request to ${person.name}`,
                      time: 'Just now'
                    }])
                    alert(`Connection request sent to ${person.name}`)
                  }}
                  style={{ padding: '0.25rem 0.5rem', background: '#10b981', color: 'white', border: 'none', borderRadius: '3px' }}
                >
                  Connect
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  const [showComments, setShowComments] = useState({})
  const [newComment, setNewComment] = useState({})
  
  const FeedTab = () => {
    
    const handlePost = () => {
      if (newPost.trim()) {
        setPosts([{ id: Date.now(), author: user.name, content: newPost, likes: 0, comments: [], liked: false }, ...posts])
        setNewPost('')
      }
    }
    
    const handleLike = (postId) => {
      setPosts(posts.map(post => 
        post.id === postId 
          ? { ...post, likes: post.liked ? post.likes - 1 : post.likes + 1, liked: !post.liked }
          : post
      ))
    }
    
    const handleComment = (postId) => {
      const commentText = newComment[postId]
      if (commentText && commentText.trim()) {
        setPosts(posts.map(post => 
          post.id === postId 
            ? { ...post, comments: [...post.comments, { id: Date.now(), author: user.name, text: commentText }] }
            : post
        ))
        setNewComment({...newComment, [postId]: ''})
      }
    }
    
    return (
      <div style={{ padding: '1rem' }}>
        <h3>Campus Feed</h3>
        <div style={{ marginBottom: '1rem', padding: '1rem', border: '1px solid #ddd', borderRadius: '5px' }}>
          <textarea 
            key="feed-post-input"
            placeholder="What's on your mind?" 
            rows={3} 
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
            style={{ width: '100%', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '20px', outline: 'none' }}
            autoComplete="off"
          />
          <button 
            onClick={handlePost}
            style={{ padding: '0.5rem 1rem', background: '#667eea', color: 'white', border: 'none', marginTop: '0.5rem', borderRadius: '3px' }}
          >
            Post
          </button>
        </div>
        <div style={{ display: 'grid', gap: '1rem' }}>
          {posts.map((post) => (
            <div key={post.id} style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '5px' }}>
              <div style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>{post.author}</div>
              <div style={{ marginBottom: '0.5rem' }}>{post.content}</div>
              <div style={{ display: 'flex', gap: '1rem', fontSize: '0.9rem', color: '#666', marginBottom: '0.5rem' }}>
                <span style={{ color: post.liked ? '#ef4444' : '#666' }}>❤️ {post.likes}</span>
                <span>💬 {post.comments.length}</span>
                <button 
                  onClick={() => handleLike(post.id)}
                  style={{ background: 'none', border: 'none', color: post.liked ? '#ef4444' : '#667eea', cursor: 'pointer' }}
                >
                  {post.liked ? 'Unlike' : 'Like'}
                </button>
                <button 
                  onClick={() => setShowComments({...showComments, [post.id]: !showComments[post.id]})}
                  style={{ background: 'none', border: 'none', color: '#667eea', cursor: 'pointer' }}
                >
                  Comment
                </button>
              </div>
              {showComments[post.id] && (
                <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #eee' }}>
                  {post.comments.map(comment => (
                    <div key={comment.id} style={{ marginBottom: '0.5rem', fontSize: '0.9rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <strong>{comment.author}:</strong> 
                        {editingComment === comment.id ? (
                          <input 
                            value={editCommentText}
                            onChange={(e) => setEditCommentText(e.target.value)}
                            onKeyPress={(e) => {
                              if (e.key === 'Enter') {
                                setPosts(posts.map(p => 
                                  p.id === post.id 
                                    ? { ...p, comments: p.comments.map(c => c.id === comment.id ? { ...c, text: editCommentText } : c) }
                                    : p
                                ))
                                setEditingComment(null)
                              }
                            }}
                            style={{ marginLeft: '0.5rem', padding: '0.25rem' }}
                          />
                        ) : (
                          <span> {comment.text}</span>
                        )}
                      </div>
                      {comment.author === user.name && (
                        <div style={{ display: 'flex', gap: '0.25rem' }}>
                          <button 
                            onClick={() => {
                              setEditingComment(comment.id)
                              setEditCommentText(comment.text)
                            }}
                            style={{ fontSize: '0.7rem', padding: '0.1rem 0.3rem', border: 'none', background: 'none', color: '#667eea' }}
                          >
                            Edit
                          </button>
                          <button 
                            onClick={() => {
                              setPosts(posts.map(p => 
                                p.id === post.id 
                                  ? { ...p, comments: p.comments.filter(c => c.id !== comment.id) }
                                  : p
                              ))
                            }}
                            style={{ fontSize: '0.7rem', padding: '0.1rem 0.3rem', border: 'none', background: 'none', color: '#ef4444' }}
                          >
                            Delete
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                  <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                    <input 
                      key={`comment-${post.id}`}
                      placeholder="Add a comment..."
                      value={newComment[post.id] || ''}
                      onChange={(e) => setNewComment({...newComment, [post.id]: e.target.value})}
                      onKeyPress={(e) => e.key === 'Enter' && handleComment(post.id)}
                      style={{ flex: 1, padding: '0.5rem', border: '1px solid #ddd', borderRadius: '20px', outline: 'none' }}
                      autoComplete="off"
                    />
                    <button 
                      onClick={() => handleComment(post.id)}
                      style={{ padding: '0.25rem 0.5rem', background: '#667eea', color: 'white', border: 'none' }}
                    >
                      Comment
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    )
  }

  const MessagingTab = () => {
    const [selectedMessage, setSelectedMessage] = useState(null)
    
    const sendMessage = () => {
      if (newMessage.trim()) {
        setMessages({
          ...messages,
          [selectedChat]: [...(messages[selectedChat] || []), { id: Date.now(), sender: 'You', text: newMessage, time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }]
        })
        setNewMessage('')
      }
    }
    
    const deleteMessage = (messageId) => {
      setMessages({
        ...messages,
        [selectedChat]: messages[selectedChat].filter(msg => msg.id !== messageId)
      })
    }
    
    return (
      <div style={{ padding: '1rem' }}>
        <h3>Messages</h3>
        <div style={{ display: 'flex', height: '500px', border: '1px solid #ddd', borderRadius: '5px' }}>
          <div style={{ width: '250px', borderRight: '1px solid #ddd', background: '#f8f9fa' }}>
            <div style={{ padding: '1rem', borderBottom: '1px solid #ddd', fontWeight: 'bold' }}>Chats</div>
            {Object.keys(messages).map((chat) => (
              <div 
                key={chat} 
                onClick={() => setSelectedChat(chat)}
                style={{ 
                  padding: '1rem', 
                  cursor: 'pointer', 
                  background: selectedChat === chat ? '#667eea' : 'transparent',
                  color: selectedChat === chat ? 'white' : 'black',
                  borderBottom: '1px solid #eee'
                }}
              >
                <div style={{ fontWeight: '500' }}>{chat}</div>
                <div style={{ fontSize: '0.8rem', opacity: 0.7 }}>
                  {messages[chat].length > 0 ? messages[chat][messages[chat].length - 1].text.substring(0, 30) + '...' : 'No messages'}
                </div>
              </div>
            ))}
          </div>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <div style={{ padding: '1rem', borderBottom: '1px solid #ddd', fontWeight: 'bold', background: '#f8f9fa' }}>
              {selectedChat}
            </div>
            <div style={{ flex: 1, padding: '1rem', overflowY: 'auto' }}>
              {(messages[selectedChat] || []).map((message) => (
                <div 
                  key={message.id} 
                  onContextMenu={(e) => {
                    e.preventDefault()
                    setSelectedMessage(selectedMessage === message.id ? null : message.id)
                  }}
                  style={{ 
                    marginBottom: '1rem', 
                    display: 'flex', 
                    justifyContent: message.sender === 'You' ? 'flex-end' : 'flex-start'
                  }}
                >
                  <div style={{ 
                    maxWidth: '70%', 
                    padding: '0.5rem 1rem', 
                    borderRadius: '15px',
                    background: message.sender === 'You' ? '#667eea' : '#e9ecef',
                    color: message.sender === 'You' ? 'white' : 'black',
                    position: 'relative'
                  }}>
                    <div style={{ fontSize: '0.75rem', opacity: 0.7, marginBottom: '0.25rem' }}>
                      {message.sender} • {message.time}
                    </div>
                    <div>{message.text}</div>
                    {selectedMessage === message.id && message.sender === 'You' && (
                      <div style={{ 
                        position: 'absolute', 
                        top: '100%', 
                        right: 0, 
                        background: 'white', 
                        border: '1px solid #ddd', 
                        borderRadius: '5px',
                        zIndex: 10
                      }}>
                        <button 
                          onClick={() => navigator.clipboard.writeText(message.text)}
                          style={{ display: 'block', width: '100%', padding: '0.5rem', border: 'none', background: 'none', textAlign: 'left' }}
                        >
                          Copy
                        </button>
                        <button 
                          onClick={() => deleteMessage(message.id)}
                          style={{ display: 'block', width: '100%', padding: '0.5rem', border: 'none', background: 'none', textAlign: 'left', color: 'red' }}
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ padding: '1rem', borderTop: '1px solid #ddd', display: 'flex', gap: '0.5rem' }}>
              <input 
                placeholder="Type a message..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                style={{ flex: 1, padding: '0.5rem', border: '1px solid #ddd', borderRadius: '20px', outline: 'none' }}
                autoComplete="off"
                autoFocus
              />
              <button 
                onClick={sendMessage}
                style={{ padding: '0.5rem 1rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '20px' }}
              >
                Send
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const MentorshipTab = () => {
    const mentors = [
      { id: 1, name: 'Dr. Sarah Johnson', skills: 'Machine Learning, Research', company: 'University Faculty', role: 'Faculty' },
      { id: 2, name: 'Mike Chen', skills: 'Software Engineering', company: 'Google Alumni', role: 'Alumni' },
      { id: 3, name: 'Prof. David Smith', skills: 'Data Science, Statistics', company: 'University Faculty', role: 'Faculty' }
    ]
    
    const requestMentorship = (mentor) => {
      setMentorshipRequests([...mentorshipRequests, { 
        id: Date.now(), 
        mentorName: mentor.name, 
        status: 'pending',
        requestedAt: new Date().toLocaleDateString()
      }])
      // Send notification to mentor
      setNotifications([...notifications, {
        id: Date.now(),
        type: 'mentorship',
        from: user.name,
        message: `sent a mentorship request to ${mentor.name}`,
        time: 'Just now'
      }])
      alert(`Mentorship request sent to ${mentor.name}`)
    }
    
    return (
      <div style={{ padding: '1rem' }}>
        <h3>Mentorship</h3>
        <div style={{ marginBottom: '2rem' }}>
          <h4>Available Mentors</h4>
          <div style={{ display: 'grid', gap: '1rem' }}>
            {mentors.map((mentor) => (
              <div key={mentor.id} style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '5px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: 'bold', marginBottom: '0.25rem' }}>{mentor.name}</div>
                  <div style={{ fontSize: '0.9rem', color: '#666', marginBottom: '0.25rem' }}>{mentor.role} • {mentor.company}</div>
                  <div style={{ fontSize: '0.9rem', color: '#888' }}>Skills: {mentor.skills}</div>
                </div>
                <button 
                  onClick={() => requestMentorship(mentor)}
                  style={{ padding: '0.5rem 1rem', background: '#10b981', color: 'white', border: 'none', borderRadius: '5px' }}
                >
                  Request Mentorship
                </button>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h4>My Mentorship Requests</h4>
          {mentorshipRequests.length === 0 ? (
            <div style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '5px', color: '#666', textAlign: 'center' }}>
              No mentorship requests yet
            </div>
          ) : (
            <div style={{ display: 'grid', gap: '0.5rem' }}>
              {mentorshipRequests.map((request) => (
                <div key={request.id} style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '5px', display: 'flex', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ fontWeight: '500' }}>Request to {request.mentorName}</div>
                    <div style={{ fontSize: '0.8rem', color: '#666' }}>Requested on {request.requestedAt}</div>
                  </div>
                  <span style={{ 
                    padding: '0.25rem 0.5rem', 
                    borderRadius: '15px', 
                    fontSize: '0.8rem',
                    background: request.status === 'pending' ? '#fef3c7' : request.status === 'accepted' ? '#d1fae5' : '#fee2e2',
                    color: request.status === 'pending' ? '#92400e' : request.status === 'accepted' ? '#065f46' : '#991b1b'
                  }}>
                    {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    )
  }

  const EventsTab = () => {
    const events = [
      { 
        id: 1,
        title: 'Tech Talk: AI in Education', 
        date: '2024-01-15', 
        time: '2:00 PM', 
        location: 'Auditorium A',
        chiefGuest: 'Dr. Andrew Ng, Stanford University',
        description: 'Exploring the future of AI in educational technology'
      },
      { 
        id: 2,
        title: 'Career Fair 2024', 
        date: '2024-01-20', 
        time: '10:00 AM', 
        location: 'Main Hall',
        chiefGuest: 'Industry Leaders from Top Tech Companies',
        description: 'Connect with recruiters from leading companies'
      },
      { 
        id: 3,
        title: 'Coding Competition', 
        date: '2024-01-25', 
        time: '9:00 AM', 
        location: 'Computer Lab',
        chiefGuest: 'Competitive Programming Champions',
        description: 'Test your coding skills in this exciting competition'
      }
    ]
    
    return (
      <div style={{ padding: '1rem' }}>
        <h3>Upcoming Events</h3>
        <div style={{ display: 'grid', gap: '1rem' }}>
          {events.map((event) => (
            <div key={event.id} style={{ padding: '1.5rem', border: '1px solid #ddd', borderRadius: '10px', background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)' }}>
              <div style={{ fontWeight: 'bold', fontSize: '1.2rem', marginBottom: '0.5rem', color: '#1e293b' }}>{event.title}</div>
              <div style={{ fontSize: '0.9rem', color: '#64748b', marginBottom: '0.5rem' }}>
                📅 {event.date} at {event.time}
              </div>
              <div style={{ fontSize: '0.9rem', color: '#64748b', marginBottom: '0.5rem' }}>
                📍 {event.location}
              </div>
              <div style={{ fontSize: '0.9rem', color: '#64748b', marginBottom: '0.5rem' }}>
                🎆 Chief Guest: {event.chiefGuest}
              </div>
              <div style={{ fontSize: '0.9rem', color: '#475569', marginBottom: '1rem', fontStyle: 'italic' }}>
                {event.description}
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button 
                  onClick={() => {
                    const registration = {
                      eventId: event.id,
                      studentName: prompt('Enter your full name:'),
                      email: prompt('Enter your email:'),
                      contact: prompt('Enter your contact number:'),
                      class: prompt('Enter your class:'),
                      department: prompt('Enter your department:'),
                      year: prompt('Enter your year:')
                    }
                    if (registration.studentName && registration.email) {
                      setEventRegistrations([...eventRegistrations, { ...registration, eventTitle: event.title, registeredAt: new Date().toLocaleDateString() }])
                      alert(`Successfully registered for ${event.title}!`)
                      // Send notification to event organizers
                      setNotifications([...notifications, {
                        id: Date.now(),
                        type: 'event_registration',
                        from: registration.studentName,
                        message: `registered for ${event.title}`,
                        time: 'Just now'
                      }])
                    }
                  }}
                  style={{ 
                    padding: '0.5rem 1rem', 
                    background: '#667eea', 
                    color: 'white', 
                    border: 'none', 
                    borderRadius: '5px',
                    cursor: 'pointer'
                  }}
                >
                  📝 Register
                </button>
                <button style={{ 
                  padding: '0.5rem 1rem', 
                  background: '#10b981', 
                  color: 'white', 
                  border: 'none', 
                  borderRadius: '5px',
                  cursor: 'pointer'
                }}>
                  📅 Add to Calendar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  const NotificationsTab = () => (
    <div style={{ padding: '1rem' }}>
      <h3>Notifications</h3>
      <div style={{ display: 'grid', gap: '0.5rem' }}>
        {notifications.map(notification => (
          <div key={notification.id} style={{ 
            padding: '1rem', 
            border: '1px solid #ddd', 
            borderRadius: '5px',
            background: '#f8f9fa',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div>
              <div style={{ fontWeight: '500' }}>
                {notification.type === 'connection' && '🤝'}
                {notification.type === 'message' && '💬'}
                {notification.type === 'event_registration' && '📅'}
                {notification.type === 'mentorship' && '🎯'}
                <strong> {notification.from}</strong> {notification.message}
              </div>
              <div style={{ fontSize: '0.8rem', color: '#666' }}>{notification.time}</div>
            </div>
            <button 
              onClick={() => setNotifications(notifications.filter(n => n.id !== notification.id))}
              style={{ padding: '0.25rem 0.5rem', background: '#ef4444', color: 'white', border: 'none', borderRadius: '3px', fontSize: '0.8rem' }}
            >
              Clear
            </button>
          </div>
        ))}
        {notifications.length === 0 && (
          <div style={{ padding: '2rem', textAlign: 'center', color: '#666' }}>No new notifications</div>
        )}
      </div>
    </div>
  )

  const RequestsTab = () => (
    <div style={{ padding: '1rem' }}>
      <h3>Connection Requests</h3>
      <div style={{ display: 'grid', gap: '1rem' }}>
        {connectionRequests.filter(r => r.status === 'sent' || r.status === 'pending').map(request => (
          <div key={request.id} style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '5px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <strong>{request.to}</strong> - Request sent
            </div>
            <span style={{ color: '#f59e0b', fontSize: '0.8rem' }}>Pending</span>
          </div>
        ))}
        
        <h4 style={{ marginTop: '2rem' }}>Received Requests</h4>
        {connectionRequests.map(request => (
          <div key={request.id} style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '5px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <strong>{request.name}</strong> ({request.department} • {request.batch}) wants to connect
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {request.status === 'pending' && (
                <>
                  <button 
                    onClick={() => handleConnectionRequest(request.id, 'accept')}
                    style={{ padding: '0.25rem 0.5rem', background: '#10b981', color: 'white', border: 'none', borderRadius: '3px' }}
                  >
                    Accept
                  </button>
                  <button 
                    onClick={() => handleConnectionRequest(request.id, 'decline')}
                    style={{ padding: '0.25rem 0.5rem', background: '#ef4444', color: 'white', border: 'none', borderRadius: '3px' }}
                  >
                    Decline
                  </button>
                </>
              )}
              {request.status === 'accepted' && (
                <span style={{ padding: '0.25rem 0.5rem', background: '#10b981', color: 'white', borderRadius: '3px', fontSize: '0.8rem' }}>Accepted</span>
              )}
              {request.status === 'declined' && (
                <span style={{ padding: '0.25rem 0.5rem', background: '#ef4444', color: 'white', borderRadius: '3px', fontSize: '0.8rem' }}>Declined</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  const EnhancedNotificationsTab = () => (
    <div style={{ padding: '1rem' }}>
      <h3>Notifications</h3>
      <div style={{ display: 'grid', gap: '0.5rem' }}>
        {notifications.map(notification => (
          <div 
            key={notification.id} 
            onClick={() => {
              if (notification.type === 'message') {
                setActiveTab('messages')
              } else if (notification.type === 'connection') {
                setActiveTab('requests')
              } else if (notification.type === 'mentorship') {
                setActiveTab('mentorship')
              }
              setNotifications(notifications.filter(n => n.id !== notification.id))
            }}
            style={{ 
              padding: '1rem', 
              border: '1px solid #ddd', 
              borderRadius: '5px',
              background: '#f8f9fa',
              cursor: 'pointer',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <div>
              <div style={{ fontWeight: '500' }}>
                {notification.type === 'connection' && '🤝'}
                {notification.type === 'message' && '💬'}
                {notification.type === 'event_registration' && '📅'}
                {notification.type === 'mentorship' && '🎯'}
                <strong> {notification.from}</strong> {notification.message}
              </div>
              <div style={{ fontSize: '0.8rem', color: '#666' }}>{notification.time}</div>
            </div>
            <div style={{ fontSize: '0.8rem', color: '#667eea' }}>Tap to view</div>
          </div>
        ))}
        {notifications.length === 0 && (
          <div style={{ padding: '2rem', textAlign: 'center', color: '#666' }}>No new notifications</div>
        )}
      </div>
    </div>
  )

  const tabs = [
    { id: 'profile', label: '👤 Profile', component: ProfileTab },
    { id: 'connections', label: '🤝 Connections', component: ConnectionsTab },
    { id: 'feed', label: '📰 Feed', component: FeedTab },
    { id: 'messages', label: '💬 Messages', component: MessagingTab },
    { id: 'mentorship', label: '🎯 Mentorship', component: MentorshipTab },
    { id: 'events', label: '📅 Events', component: EventsTab },
    { id: 'notifications', label: `🔔 Notifications ${notifications.length > 0 ? `(${notifications.length})` : ''}`, component: EnhancedNotificationsTab },
    { id: 'requests', label: '📨 Requests', component: RequestsTab }
  ]

  const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component || ProfileTab

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc' }}>
      <div style={{ background: 'white', padding: '1rem', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ margin: 0 }}>🎓 Student Portal - {user.name}</h1>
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

export default StudentPortal