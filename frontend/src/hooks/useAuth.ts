import { useState, useEffect } from 'react'
import { authAPI } from '../services/api'

interface User {
  id: string
  email: string
  name: string
  role: string
  department?: string
  batch?: string
  profile_picture?: string
  verified: boolean
}

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [needsRoleSelection, setNeedsRoleSelection] = useState(false)
  const [tempUser, setTempUser] = useState<any>(null)

  useEffect(() => {
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    try {
      // Simple mock login
      const mockUser = {
        id: '1',
        email,
        name: email.split('@')[0],
        role: 'student',
        verified: true
      }
      setTempUser(mockUser)
      setNeedsRoleSelection(true)
      return mockUser
    } catch (error: any) {
      throw new Error('Login failed')
    }
  }

  const register = async (userData: any) => {
    try {
      // Simple mock registration
      return true
    } catch (error: any) {
      throw new Error('Registration failed')
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
    localStorage.removeItem('access_token')
  }

  const selectRole = (role: string) => {
    if (tempUser) {
      const finalUser = { ...tempUser, role }
      setUser(finalUser)
      localStorage.setItem('user', JSON.stringify(finalUser))
      setNeedsRoleSelection(false)
      setTempUser(null)
    }
  }

  return { user, loading, needsRoleSelection, login, register, logout, selectRole }
}