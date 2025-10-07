// Mock authentication for demo
export const authAPI = {
  login: async (credentials: { email: string; password: string }) => {
    // Mock login - always succeeds
    await new Promise(resolve => setTimeout(resolve, 500))
    return {
      data: {
        access_token: 'mock-token',
        user: {
          id: '1',
          email: credentials.email,
          name: credentials.email.split('@')[0],
          role: 'student', // Will be set by role selector
          verified: true
        }
      }
    }
  },
  
  register: async (userData: any) => {
    // Mock registration - always succeeds
    await new Promise(resolve => setTimeout(resolve, 500))
    const users = JSON.parse(localStorage.getItem('registered_users') || '{}')
    users[userData.email] = userData
    localStorage.setItem('registered_users', JSON.stringify(users))
    return { data: { success: true } }
  },
  
  getCurrentUser: async () => {
    return { data: null }
  }
}

export const postsAPI = {
  getPosts: async () => {
    const token = localStorage.getItem('access_token')
    const response = await fetch(`${API_BASE_URL}/api/v1/posts`, {
      headers: { 'Authorization': `Bearer ${token}` }
    })
    return { data: await response.json() }
  },
  
  createPost: async (postData: any) => {
    const token = localStorage.getItem('access_token')
    const response = await fetch(`${API_BASE_URL}/api/v1/posts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(postData)
    })
    return { data: await response.json() }
  }
}

export const mentorshipAPI = {
  getMentorships: async () => {
    const token = localStorage.getItem('access_token')
    const response = await fetch(`${API_BASE_URL}/api/v1/mentorship`, {
      headers: { 'Authorization': `Bearer ${token}` }
    })
    return { data: await response.json() }
  },
  
  createMentorship: async (data: any) => {
    const token = localStorage.getItem('access_token')
    const response = await fetch(`${API_BASE_URL}/api/v1/mentorship`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(data)
    })
    return { data: await response.json() }
  }
}

export const eventsAPI = {
  getEvents: async () => {
    const token = localStorage.getItem('access_token')
    const response = await fetch(`${API_BASE_URL}/api/v1/events`, {
      headers: { 'Authorization': `Bearer ${token}` }
    })
    return { data: await response.json() }
  },
  
  createEvent: async (eventData: any) => {
    const token = localStorage.getItem('access_token')
    const response = await fetch(`${API_BASE_URL}/api/v1/events`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(eventData)
    })
    return { data: await response.json() }
  }
}

export const adminAPI = {
  getUsers: async () => {
    const token = localStorage.getItem('access_token')
    const response = await fetch(`${API_BASE_URL}/api/v1/admin/users`, {
      headers: { 'Authorization': `Bearer ${token}` }
    })
    return { data: await response.json() }
  },
  
  getAnalytics: async () => {
    const token = localStorage.getItem('access_token')
    const response = await fetch(`${API_BASE_URL}/api/v1/admin/analytics`, {
      headers: { 'Authorization': `Bearer ${token}` }
    })
    return { data: await response.json() }
  }
}

export default {}