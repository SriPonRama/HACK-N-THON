import React, { useState } from 'react'
import StudentPortal from './pages/StudentPortal'
import FacultyPortal from './pages/FacultyPortal'
import AlumniPortal from './pages/AlumniPortal'
import AdminPortal from './pages/AdminPortal'

function App() {
  const [user, setUser] = useState(null)
  const [currentPage, setCurrentPage] = useState('home')
  const [loginError, setLoginError] = useState('')
  const [signupError, setSignupError] = useState('')

  // Check if user is already logged in
  React.useEffect(() => {
    const savedUser = localStorage.getItem('currentUser')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
  }, [])

  // Get all registered users
  const getUsers = () => {
    const users = localStorage.getItem('registeredUsers')
    return users ? JSON.parse(users) : []
  }

  // Save user to registered users list
  const saveUser = (userData) => {
    const users = getUsers()
    users.push(userData)
    localStorage.setItem('registeredUsers', JSON.stringify(users))
  }

  // Handle signup
  const handleSignup = (formData) => {
    const users = getUsers()
    const email = formData.get('email')
    const name = formData.get('name')
    const password = formData.get('password')
    const university = formData.get('university')
    const role = formData.get('role')

    // Check if user already exists
    if (users.find(u => u.email === email || u.name === name)) {
      setSignupError('User with this email or name already exists')
      return
    }

    // Create new user
    const newUser = {
      id: Date.now(),
      name,
      email,
      password,
      university,
      role,
      signupDate: new Date().toISOString()
    }

    saveUser(newUser)
    setSignupError('')
    alert('Account created successfully! Please login.')
    setCurrentPage('login')
  }

  // Handle login
  const handleLogin = (nameOrEmail, password) => {
    const users = getUsers()
    const foundUser = users.find(u => 
      (u.email === nameOrEmail || u.name === nameOrEmail) && u.password === password
    )

    if (foundUser) {
      const { password: _, ...userWithoutPassword } = foundUser
      setUser(userWithoutPassword)
      localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword))
      setLoginError('')
    } else {
      setLoginError('Invalid credentials or user not found. Please sign up first.')
    }
  }

  // Handle logout
  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('currentUser')
    setCurrentPage('home')
  }

  // Dashboard screen
  if (user) {
    if (user.role === 'student') {
      return <StudentPortal user={user} onLogout={handleLogout} />
    }
    if (user.role === 'faculty') {
      return <FacultyPortal user={user} onLogout={handleLogout} />
    }
    if (user.role === 'alumni') {
      return <AlumniPortal user={user} onLogout={handleLogout} />
    }
    if (user.role === 'admin') {
      return <AdminPortal user={user} onLogout={handleLogout} />
    }
    
    return (
      <div style={{ padding: '2rem' }}>
        <h1>Welcome {user.name}!</h1>
        <h2>{user.role.toUpperCase()} Portal</h2>
        <p>Email: {user.email}</p>
        <p>University: {user.university}</p>
        <p>Member since: {new Date(user.signupDate).toLocaleDateString()}</p>
        <p>Portal coming soon...</p>
        <button onClick={handleLogout} style={{ padding: '0.5rem 1rem', background: '#ef4444', color: 'white', border: 'none' }}>
          Logout
        </button>
      </div>
    )
  }

  // Landing Page
  if (currentPage === 'home') {
    return (
      <div style={{ minHeight: '100vh', background: '#f8fafc' }}>
        {/* Header */}
        <header style={{ background: 'white', padding: '1rem 2rem', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ margin: 0, color: '#667eea', fontSize: '1.5rem' }}>🎓 CampusConnect</h1>
          <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
            <button onClick={() => setCurrentPage('about')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#374151' }}>About</button>
            <button onClick={() => setCurrentPage('features')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#374151' }}>Features</button>
            <button onClick={() => setCurrentPage('login')} style={{ padding: '0.5rem 1rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>Sign In</button>
            <button onClick={() => setCurrentPage('signup')} style={{ padding: '0.5rem 1rem', background: '#10b981', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>Sign Up</button>
          </nav>
        </header>

        {/* Hero Section */}
        <section style={{ padding: '4rem 2rem', textAlign: 'center', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Connect. Learn. Grow.</h1>
          <p style={{ fontSize: '1.2rem', marginBottom: '2rem', maxWidth: '600px', margin: '0 auto 2rem' }}>The ultimate social platform for universities connecting Students, Alumni, Faculty, and Admins</p>
          <button onClick={() => setCurrentPage('signup')} style={{ padding: '1rem 2rem', fontSize: '1.1rem', background: '#10b981', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', marginRight: '1rem' }}>Get Started</button>
          <button onClick={() => setCurrentPage('login')} style={{ padding: '1rem 2rem', fontSize: '1.1rem', background: 'transparent', color: 'white', border: '2px solid white', borderRadius: '8px', cursor: 'pointer' }}>Sign In</button>
        </section>

        {/* Features Dashboard */}
        <section style={{ padding: '4rem 2rem' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '2.5rem', color: '#374151' }}>Platform Features</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ padding: '2rem', background: 'white', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>👨🎓</div>
              <h3 style={{ color: '#667eea' }}>Student Portal</h3>
              <p>Connect with peers, find mentors, join events, and build your professional network</p>
            </div>
            <div style={{ padding: '2rem', background: 'white', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>👨🏫</div>
              <h3 style={{ color: '#10b981' }}>Faculty Hub</h3>
              <p>Share resources, mentor students, collaborate on research, and manage courses</p>
            </div>
            <div style={{ padding: '2rem', background: 'white', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎯</div>
              <h3 style={{ color: '#f59e0b' }}>Alumni Network</h3>
              <p>Give back to your alma mater, mentor current students, and expand your network</p>
            </div>
            <div style={{ padding: '2rem', background: 'white', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚙️</div>
              <h3 style={{ color: '#ef4444' }}>Admin Control</h3>
              <p>Manage users, monitor engagement, generate analytics, and oversee platform operations</p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section style={{ padding: '4rem 2rem', background: '#f8fafc' }}>
          <div style={{ display: 'flex', justifyContent: 'space-around', maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <div><h3 style={{ fontSize: '2.5rem', color: '#667eea', margin: 0 }}>10K+</h3><p style={{ color: '#6b7280' }}>Active Students</p></div>
            <div><h3 style={{ fontSize: '2.5rem', color: '#10b981', margin: 0 }}>500+</h3><p style={{ color: '#6b7280' }}>Faculty Members</p></div>
            <div><h3 style={{ fontSize: '2.5rem', color: '#f59e0b', margin: 0 }}>2K+</h3><p style={{ color: '#6b7280' }}>Alumni Network</p></div>
            <div><h3 style={{ fontSize: '2.5rem', color: '#ef4444', margin: 0 }}>100+</h3><p style={{ color: '#6b7280' }}>Universities</p></div>
          </div>
        </section>

        {/* Footer */}
        <footer style={{ background: '#374151', color: 'white', padding: '2rem', textAlign: 'center' }}>
          <p>&copy; 2024 CampusConnect. All rights reserved.</p>
        </footer>
      </div>
    )
  }

  // About Page
  if (currentPage === 'about') {
    return (
      <div style={{ minHeight: '100vh', background: '#f8fafc' }}>
        <header style={{ background: 'white', padding: '1rem 2rem', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 onClick={() => setCurrentPage('home')} style={{ margin: 0, color: '#667eea', fontSize: '1.5rem', cursor: 'pointer' }}>🎓 CampusConnect</h1>
          <button onClick={() => setCurrentPage('home')} style={{ padding: '0.5rem 1rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '5px' }}>← Back</button>
        </header>
        <div style={{ padding: '4rem 2rem', maxWidth: '800px', margin: '0 auto' }}>
          <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>About CampusConnect</h1>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '2rem' }}>CampusConnect is a comprehensive social networking platform designed specifically for universities. We bridge the gap between students, faculty, alumni, and administrators, creating a vibrant ecosystem for learning, mentorship, and professional growth.</p>
          <h3>Our Mission</h3>
          <p>To create meaningful connections within university communities and foster lifelong relationships that drive academic excellence and career success.</p>
          <h3>Key Features</h3>
          <ul style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
            <li>Role-based portals for different user types</li>
            <li>Real-time messaging and notifications</li>
            <li>AI-powered mentorship matching</li>
            <li>Event management and networking</li>
            <li>Resource sharing and collaboration</li>
            <li>Professional skill endorsements</li>
          </ul>
        </div>
      </div>
    )
  }

  // Features Page
  if (currentPage === 'features') {
    return (
      <div style={{ minHeight: '100vh', background: '#f8fafc' }}>
        <header style={{ background: 'white', padding: '1rem 2rem', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 onClick={() => setCurrentPage('home')} style={{ margin: 0, color: '#667eea', fontSize: '1.5rem', cursor: 'pointer' }}>🎓 CampusConnect</h1>
          <button onClick={() => setCurrentPage('home')} style={{ padding: '0.5rem 1rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '5px' }}>← Back</button>
        </header>
        <div style={{ padding: '4rem 2rem' }}>
          <h1 style={{ textAlign: 'center', marginBottom: '3rem' }}>Platform Features</h1>
          <div style={{ display: 'grid', gap: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
            <div style={{ padding: '2rem', background: 'white', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
              <h3 style={{ color: '#667eea' }}>🔐 Role-Based Authentication</h3>
              <p>Secure JWT + OAuth2 authentication with customized dashboards for Students, Faculty, Alumni, and Admins.</p>
            </div>
            <div style={{ padding: '2rem', background: 'white', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
              <h3 style={{ color: '#10b981' }}>💬 Real-Time Messaging</h3>
              <p>WebSocket-powered chat system with instant notifications and group messaging capabilities.</p>
            </div>
            <div style={{ padding: '2rem', background: 'white', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
              <h3 style={{ color: '#f59e0b' }}>🎯 AI-Powered Mentorship</h3>
              <p>Intelligent matching system that connects students with the right mentors based on interests and goals.</p>
            </div>
            <div style={{ padding: '2rem', background: 'white', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
              <h3 style={{ color: '#ef4444' }}>📅 Event Management</h3>
              <p>Create, manage, and attend events with RSVP functionality, QR code check-ins, and analytics.</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Sign Up Page
  if (currentPage === 'signup') {
    return (
      <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ background: 'white', padding: '2rem', borderRadius: '10px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', width: '100%', maxWidth: '400px' }}>
          <h1 style={{ textAlign: 'center', marginBottom: '2rem', color: '#333' }}>🎓 Join CampusConnect</h1>
          {signupError && <div style={{ color: 'red', marginBottom: '1rem', textAlign: 'center' }}>{signupError}</div>}
          <form onSubmit={(e) => {
            e.preventDefault()
            const formData = new FormData(e.target)
            handleSignup(formData)
          }}>
            <div style={{ marginBottom: '1rem' }}>
              <label>Full Name:</label>
              <input type="text" name="name" required style={{ width: '100%', padding: '0.5rem', marginTop: '0.5rem' }} />
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <label>Email:</label>
              <input type="email" name="email" required style={{ width: '100%', padding: '0.5rem', marginTop: '0.5rem' }} />
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <label>Password:</label>
              <input type="password" name="password" required style={{ width: '100%', padding: '0.5rem', marginTop: '0.5rem' }} />
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <label>University:</label>
              <input type="text" name="university" required style={{ width: '100%', padding: '0.5rem', marginTop: '0.5rem' }} />
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <label>Role:</label>
              <select name="role" required style={{ width: '100%', padding: '0.5rem', marginTop: '0.5rem' }}>
                <option value="">Select your role</option>
                <option value="student">🎓 Student</option>
                <option value="faculty">👨🏫 Faculty</option>
                <option value="alumni">🎯 Alumni</option>
                <option value="admin">⚙️ Admin</option>
              </select>
            </div>
            <button type="submit" style={{ width: '100%', padding: '0.75rem', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', border: 'none', borderRadius: '5px', fontSize: '1rem', cursor: 'pointer' }}>Create Account</button>
          </form>
          <p style={{ textAlign: 'center', marginTop: '1rem' }}>
            Already have an account? 
            <button onClick={() => setCurrentPage('login')} style={{ background: 'none', border: 'none', color: '#667eea', cursor: 'pointer', textDecoration: 'underline' }}>Sign In</button>
          </p>
          <button onClick={() => setCurrentPage('home')} style={{ width: '100%', padding: '0.5rem', background: '#6b7280', color: 'white', border: 'none', borderRadius: '5px', marginTop: '1rem' }}>← Back to Home</button>
        </div>
      </div>
    )
  }

  // Login screen
  if (currentPage === 'login') {
    return (
    <div style={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <div style={{ 
        background: 'white',
        padding: '2rem',
        borderRadius: '10px',
        boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
        width: '100%',
        maxWidth: '400px'
      }}>
        <h1 style={{ textAlign: 'center', marginBottom: '2rem', color: '#333' }}>🎓 CampusConnect</h1>
        {loginError && <div style={{ color: 'red', marginBottom: '1rem', textAlign: 'center' }}>{loginError}</div>}
      <form onSubmit={(e) => {
        e.preventDefault()
        const formData = new FormData(e.target)
        handleLogin(formData.get('nameOrEmail'), formData.get('password'))
      }}>
        <div style={{ marginBottom: '1rem' }}>
          <label>Name or Email:</label>
          <input 
            type="text" 
            name="nameOrEmail" 
            required 
            placeholder="Enter your name or email"
            style={{ width: '100%', padding: '0.5rem', marginTop: '0.5rem' }}
          />
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label>Password:</label>
          <input 
            type="password" 
            name="password" 
            required 
            style={{ width: '100%', padding: '0.5rem', marginTop: '0.5rem' }}
          />
        </div>
        <button type="submit" style={{ 
          width: '100%', 
          padding: '0.75rem',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          fontSize: '1rem',
          cursor: 'pointer'
        }}>
          Login
        </button>
      </form>
      <p style={{ textAlign: 'center', marginTop: '1rem' }}>
        Don't have an account? 
        <button onClick={() => setCurrentPage('signup')} style={{ background: 'none', border: 'none', color: '#667eea', cursor: 'pointer', textDecoration: 'underline' }}>Sign Up</button>
      </p>
      <button onClick={() => setCurrentPage('home')} style={{ width: '100%', padding: '0.5rem', background: '#6b7280', color: 'white', border: 'none', borderRadius: '5px', marginTop: '1rem' }}>← Back to Home</button>
      </div>
    </div>
    )
  }
}

export default App