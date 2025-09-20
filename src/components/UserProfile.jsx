import React, { useState } from 'react'
import { User, Settings, Bell, Calendar, BarChart3, Award } from 'lucide-react'

export function UserProfile({ user, onUpdate, variant = 'detailed' }) {
  const [preferences, setPreferences] = useState({
    focusGoal: 4,
    preferredSoundscape: 'nature',
    notifications: true,
    autoStart: false,
    theme: 'dark'
  })

  const [stats] = useState({
    totalSessions: 127,
    totalFocusTime: '45h 23m',
    streak: 7,
    averageSession: '38m',
    favoriteTime: '9:00 AM',
    topSoundscape: 'Mountain Dawn'
  })

  const handlePreferenceChange = (key, value) => {
    setPreferences(prev => ({ ...prev, [key]: value }))
  }

  if (variant === 'minimal') {
    return (
      <div className="glass-effect rounded-xl p-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center">
            <User className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="font-medium text-white">{user.name}</h3>
            <p className="text-sm text-white/70">{user.tier} Member</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Profile Header */}
      <div className="glass-effect rounded-2xl p-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-6 space-y-4 sm:space-y-0">
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-accent to-primary flex items-center justify-center">
            <User className="w-12 h-12 text-white" />
          </div>
          <div className="flex-1">
            <h1 className="text-4xl font-semibold text-white mb-2">{user.name}</h1>
            <p className="text-white/70 text-lg mb-4">{user.email}</p>
            <div className="flex flex-wrap gap-2">
              <span className="px-4 py-2 bg-accent/20 text-accent rounded-full text-sm font-medium">
                {user.tier} Plan
              </span>
              <span className="px-4 py-2 bg-green-500/20 text-green-400 rounded-full text-sm font-medium">
                {stats.streak} Day Streak
              </span>
            </div>
          </div>
          <button className="btn-secondary flex items-center space-x-2">
            <Settings className="w-4 h-4" />
            <span>Edit Profile</span>
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="glass-effect rounded-xl p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-blue-400" />
            </div>
            <h3 className="font-medium text-white">Total Sessions</h3>
          </div>
          <p className="text-3xl font-bold text-white">{stats.totalSessions}</p>
          <p className="text-white/70 text-sm">+12 this week</p>
        </div>

        <div className="glass-effect rounded-xl p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-purple-400" />
            </div>
            <h3 className="font-medium text-white">Focus Time</h3>
          </div>
          <p className="text-3xl font-bold text-white">{stats.totalFocusTime}</p>
          <p className="text-white/70 text-sm">Avg: {stats.averageSession}</p>
        </div>

        <div className="glass-effect rounded-xl p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-orange-500/20 flex items-center justify-center">
              <Award className="w-5 h-5 text-orange-400" />
            </div>
            <h3 className="font-medium text-white">Achievements</h3>
          </div>
          <p className="text-3xl font-bold text-white">8</p>
          <p className="text-white/70 text-sm">Unlocked badges</p>
        </div>
      </div>

      {/* Preferences */}
      <div className="glass-effect rounded-2xl p-8">
        <h2 className="text-3xl font-semibold text-white mb-6">Preferences</h2>
        
        <div className="space-y-6">
          {/* Focus Goal */}
          <div>
            <label className="block text-white font-medium mb-3">Daily Focus Goal (hours)</label>
            <div className="flex items-center space-x-4">
              <input
                type="range"
                min="1"
                max="12"
                value={preferences.focusGoal}
                onChange={(e) => handlePreferenceChange('focusGoal', Number(e.target.value))}
                className="flex-1 h-2 bg-white/20 rounded-full appearance-none cursor-pointer slider"
              />
              <span className="text-white font-medium min-w-[3ch]">{preferences.focusGoal}h</span>
            </div>
          </div>

          {/* Preferred Soundscape */}
          <div>
            <label className="block text-white font-medium mb-3">Preferred Soundscape Type</label>
            <select
              value={preferences.preferredSoundscape}
              onChange={(e) => handlePreferenceChange('preferredSoundscape', e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-white/20 text-white border border-white/30 focus:border-accent focus:outline-none"
            >
              <option value="nature">Nature Sounds</option>
              <option value="ambient">Ambient Music</option>
              <option value="white-noise">White Noise</option>
              <option value="lo-fi">Lo-fi Beats</option>
              <option value="classical">Classical</option>
            </select>
          </div>

          {/* Toggle Options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-white font-medium">Notifications</h4>
                <p className="text-white/70 text-sm">Remind me to take breaks</p>
              </div>
              <button
                onClick={() => handlePreferenceChange('notifications', !preferences.notifications)}
                className={`relative w-12 h-6 rounded-full transition-colors ${
                  preferences.notifications ? 'bg-accent' : 'bg-white/20'
                }`}
              >
                <div
                  className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                    preferences.notifications ? 'transform translate-x-7' : 'transform translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-white font-medium">Auto-start</h4>
                <p className="text-white/70 text-sm">Start sessions automatically</p>
              </div>
              <button
                onClick={() => handlePreferenceChange('autoStart', !preferences.autoStart)}
                className={`relative w-12 h-6 rounded-full transition-colors ${
                  preferences.autoStart ? 'bg-accent' : 'bg-white/20'
                }`}
              >
                <div
                  className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                    preferences.autoStart ? 'transform translate-x-7' : 'transform translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-end mt-8">
          <button className="btn-primary">Save Preferences</button>
        </div>
      </div>

      {/* Activity Summary */}
      <div className="glass-effect rounded-xl p-6">
        <h3 className="text-xl font-semibold text-white mb-4">This Week's Activity</h3>
        <div className="grid grid-cols-7 gap-2">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
            <div key={day} className="text-center">
              <p className="text-white/70 text-xs mb-2">{day}</p>
              <div 
                className={`w-full h-16 rounded-lg ${
                  index < 5 ? 'bg-accent/40' : 'bg-white/10'
                } flex items-center justify-center`}
              >
                <span className="text-white text-sm font-medium">
                  {index < 5 ? `${Math.floor(Math.random() * 4) + 1}h` : '0h'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}