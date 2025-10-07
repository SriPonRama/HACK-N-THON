import React, { useState } from 'react'

interface RoleSelectorProps {
  onRoleSelect: (role: string) => void
}

const RoleSelector: React.FC<RoleSelectorProps> = ({ onRoleSelect }) => {
  const [selectedRole, setSelectedRole] = useState('')

  const roles = [
    { value: 'student', label: '🎓 Student', desc: 'Access courses, connect with peers' },
    { value: 'faculty', label: '👨‍🏫 Faculty', desc: 'Manage courses, mentor students' },
    { value: 'alumni', label: '🎯 Alumni', desc: 'Network, share opportunities' },
    { value: 'admin', label: '⚙️ Admin', desc: 'Manage platform, view analytics' }
  ]

  const handleSubmit = () => {
    if (selectedRole) {
      onRoleSelect(selectedRole)
    }
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    }}>
      <div className="card" style={{ width: '100%', maxWidth: '500px' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Select Your Role</h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {roles.map((role) => (
            <div
              key={role.value}
              onClick={() => setSelectedRole(role.value)}
              style={{
                padding: '1rem',
                border: `2px solid ${selectedRole === role.value ? '#667eea' : '#e2e8f0'}`,
                borderRadius: '0.5rem',
                cursor: 'pointer',
                background: selectedRole === role.value ? '#f8fafc' : 'white',
                transition: 'all 0.2s'
              }}
            >
              <div style={{ fontWeight: '500', fontSize: '1.1rem', marginBottom: '0.5rem' }}>
                {role.label}
              </div>
              <div style={{ fontSize: '0.875rem', color: '#64748b' }}>
                {role.desc}
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={handleSubmit}
          disabled={!selectedRole}
          className="btn btn-primary"
          style={{ width: '100%', marginTop: '2rem' }}
        >
          Continue as {selectedRole ? roles.find(r => r.value === selectedRole)?.label : 'User'}
        </button>
      </div>
    </div>
  )
}

export default RoleSelector