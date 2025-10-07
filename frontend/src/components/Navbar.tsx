import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

const Navbar: React.FC = () => {
  const { user, logout } = useAuth()
  const location = useLocation()

  const getDashboardPath = () => {
    switch (user?.role) {
      case 'student': return '/student'
      case 'faculty': return '/faculty'
      case 'alumni': return '/alumni'
      case 'admin': return '/admin'
      default: return '/student'
    }
  }

  const isActive = (path: string) => location.pathname.startsWith(path)

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <Link to="/" className="navbar-brand">
            CampusConnect
          </Link>
          
          <div className="navbar-nav">
            <Link 
              to={getDashboardPath()} 
              className={`nav-link ${isActive(getDashboardPath()) ? 'active' : ''}`}
            >
              Home
            </Link>
            
            <Link 
              to="/events" 
              className={`nav-link ${isActive('/events') ? 'active' : ''}`}
            >
              Events
            </Link>
            
            <Link 
              to="/messages" 
              className={`nav-link ${isActive('/messages') ? 'active' : ''}`}
            >
              Messages
            </Link>
            
            <Link 
              to={`/profile/${user?.id}`} 
              className={`nav-link ${isActive('/profile') ? 'active' : ''}`}
            >
              Profile
            </Link>
            
            <button 
              onClick={logout}
              className="nav-link" 
              style={{ background: 'none', border: 'none' }}
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar