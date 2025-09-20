import React, { useState, useEffect } from 'react'
import { AppShell } from './components/AppShell'
import { SoundscapePlayer } from './components/SoundscapePlayer'
import { SessionTimer } from './components/SessionTimer'
import { UserProfile } from './components/UserProfile'
import { FocusRoomCard } from './components/FocusRoomCard'
import { AIComposer } from './components/AIComposer'
import { AuthModal } from './components/AuthModal'

function App() {
  const [user, setUser] = useState(null)
  const [currentSoundscape, setCurrentSoundscape] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [sessionActive, setSessionActive] = useState(false)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [activeTab, setActiveTab] = useState('soundscapes')

  useEffect(() => {
    // Check for existing user session
    const savedUser = localStorage.getItem('auraflow_user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
  }, [])

  const handleLogin = (userData) => {
    setUser(userData)
    localStorage.setItem('auraflow_user', JSON.stringify(userData))
    setShowAuthModal(false)
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('auraflow_user')
    setIsPlaying(false)
    setSessionActive(false)
  }

  const startSession = (soundscape) => {
    setCurrentSoundscape(soundscape)
    setIsPlaying(true)
    setSessionActive(true)
  }

  const stopSession = () => {
    setIsPlaying(false)
    setSessionActive(false)
  }

  return (
    <AppShell 
      user={user} 
      onLogin={() => setShowAuthModal(true)}
      onLogout={handleLogout}
      activeTab={activeTab}
      onTabChange={setActiveTab}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {!user ? (
          <div className="text-center py-20">
            <div className="max-w-md mx-auto">
              <h1 className="text-6xl font-bold text-text-primary mb-6 leading-tight">
                Welcome to AuraFlow
              </h1>
              <p className="text-base font-normal leading-7 text-text-secondary mb-8">
                Your AI-powered soundscape for ultimate focus and productivity. 
                Create adaptive audio environments that enhance your mental state.
              </p>
              <button 
                onClick={() => setShowAuthModal(true)}
                className="btn-primary text-lg px-8 py-4"
              >
                Get Started
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {activeTab === 'soundscapes' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <SoundscapePlayer 
                    currentSoundscape={currentSoundscape}
                    isPlaying={isPlaying}
                    onPlay={setIsPlaying}
                    onSoundscapeSelect={setCurrentSoundscape}
                  />
                </div>
                <div>
                  <SessionTimer 
                    active={sessionActive}
                    onStart={() => startSession(currentSoundscape)}
                    onStop={stopSession}
                  />
                </div>
              </div>
            )}

            {activeTab === 'profile' && (
              <UserProfile user={user} onUpdate={setUser} />
            )}

            {activeTab === 'rooms' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <FocusRoomCard variant="active" />
                <FocusRoomCard variant="upcoming" />
                <div className="card">
                  <h3 className="text-3xl font-semibold text-text-primary mb-4">
                    Create New Room
                  </h3>
                  <p className="text-text-secondary mb-6">
                    Start a collaborative focus session with your team.
                  </p>
                  <button className="btn-primary w-full">
                    Create Room
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'ai-composer' && (
              <AIComposer />
            )}
          </div>
        )}
      </div>

      {showAuthModal && (
        <AuthModal 
          onClose={() => setShowAuthModal(false)}
          onLogin={handleLogin}
        />
      )}
    </AppShell>
  )
}

export default App