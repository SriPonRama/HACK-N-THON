import React, { useState } from 'react'

const Messages: React.FC = () => {
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null)
  const [newMessage, setNewMessage] = useState('')

  const conversations = [
    { id: '1', name: 'John Doe', lastMessage: 'Hey there!', unreadCount: 2 },
    { id: '2', name: 'Jane Smith', lastMessage: 'See you tomorrow', unreadCount: 0 },
  ]

  const messages = [
    { id: '1', sender: 'John Doe', content: 'Hey there!', time: '2:30 PM' },
    { id: '2', sender: 'You', content: 'Hi! How are you?', time: '2:32 PM' },
  ]

  return (
    <div className="container" style={{ paddingTop: '2rem', height: 'calc(100vh - 120px)' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', height: '100%', gap: '1rem' }}>
        {/* Conversations List */}
        <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
          <h3>Messages</h3>
          <div style={{ flex: 1, overflowY: 'auto' }}>
            {conversations.map((conversation) => (
              <div
                key={conversation.id}
                onClick={() => setSelectedConversation(conversation.id)}
                style={{
                  padding: '0.75rem',
                  cursor: 'pointer',
                  borderBottom: '1px solid var(--border-color)',
                  background: selectedConversation === conversation.id ? 'var(--background-color)' : 'transparent'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div className="avatar">
                    {conversation.name.charAt(0)}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: '500', fontSize: '0.875rem' }}>
                      {conversation.name}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      {conversation.lastMessage}
                    </div>
                  </div>
                  {conversation.unreadCount > 0 && (
                    <div style={{
                      background: 'var(--primary-color)',
                      color: 'white',
                      borderRadius: '50%',
                      width: '20px',
                      height: '20px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.75rem'
                    }}>
                      {conversation.unreadCount}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
          {selectedConversation ? (
            <>
              <div style={{ padding: '0 0 1rem 0', borderBottom: '1px solid var(--border-color)' }}>
                <h4>John Doe</h4>
              </div>

              <div style={{ flex: 1, overflowY: 'auto', padding: '1rem 0' }}>
                {messages.map((message) => (
                  <div
                    key={message.id}
                    style={{
                      display: 'flex',
                      justifyContent: message.sender === 'You' ? 'flex-end' : 'flex-start',
                      marginBottom: '1rem'
                    }}
                  >
                    <div
                      style={{
                        maxWidth: '70%',
                        padding: '0.75rem',
                        borderRadius: '1rem',
                        background: message.sender === 'You' ? 'var(--primary-color)' : 'var(--background-color)',
                        color: message.sender === 'You' ? 'white' : 'var(--text-primary)'
                      }}
                    >
                      <div>{message.content}</div>
                      <div style={{ fontSize: '0.75rem', opacity: 0.7, marginTop: '0.25rem' }}>
                        {message.time}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <form style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem', display: 'flex', gap: '0.5rem' }}>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Type a message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  style={{ flex: 1 }}
                />
                <button type="submit" className="btn btn-primary">Send</button>
              </form>
            </>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
              <div style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
                <h3>Select a conversation</h3>
                <p>Choose a conversation to start messaging</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Messages