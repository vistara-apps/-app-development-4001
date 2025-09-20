import React from 'react'
import { Users, Clock, Play, Calendar } from 'lucide-react'

export function FocusRoomCard({ variant = 'active' }) {
  const roomData = {
    active: {
      name: 'Deep Work Squad',
      participants: 4,
      timeLeft: '23:45',
      soundscape: 'Mountain Dawn',
      status: 'In Session',
      color: 'from-green-400 to-emerald-600'
    },
    upcoming: {
      name: 'Study Group',
      participants: 7,
      startTime: '2:00 PM',
      soundscape: 'Cosmic Flow',
      status: 'Starting Soon',
      color: 'from-blue-400 to-indigo-600'
    }
  }

  const room = roomData[variant]

  return (
    <div className="glass-effect rounded-xl p-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-xl font-semibold text-white mb-1">{room.name}</h3>
          <div className="flex items-center space-x-4 text-white/70 text-sm">
            <div className="flex items-center space-x-1">
              <Users className="w-4 h-4" />
              <span>{room.participants} members</span>
            </div>
            <div className="flex items-center space-x-1">
              {variant === 'active' ? (
                <>
                  <Clock className="w-4 h-4" />
                  <span>{room.timeLeft} left</span>
                </>
              ) : (
                <>
                  <Calendar className="w-4 h-4" />
                  <span>Starts {room.startTime}</span>
                </>
              )}
            </div>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
          variant === 'active' 
            ? 'bg-green-500/20 text-green-400' 
            : 'bg-blue-500/20 text-blue-400'
        }`}>
          {room.status}
        </span>
      </div>

      <div className={`w-full h-20 rounded-lg bg-gradient-to-br ${room.color} mb-4 flex items-center justify-center relative overflow-hidden`}>
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="text-white font-medium text-center relative z-10">
          <div className="text-sm opacity-75">Playing</div>
          <div>{room.soundscape}</div>
        </div>
        {variant === 'active' && (
          <div className="absolute inset-0 bg-white/10 animate-pulse-slow"></div>
        )}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex -space-x-2">
          {[...Array(Math.min(room.participants, 4))].map((_, i) => (
            <div
              key={i}
              className="w-8 h-8 rounded-full bg-gradient-to-br from-accent to-primary border-2 border-white/20 flex items-center justify-center text-white text-xs font-medium"
            >
              {String.fromCharCode(65 + i)}
            </div>
          ))}
          {room.participants > 4 && (
            <div className="w-8 h-8 rounded-full bg-white/20 border-2 border-white/20 flex items-center justify-center text-white text-xs">
              +{room.participants - 4}
            </div>
          )}
        </div>

        <button className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
          variant === 'active'
            ? 'bg-green-500/20 text-green-400 hover:bg-green-500/30'
            : 'bg-blue-500/20 text-blue-400 hover:bg-blue-500/30'
        }`}>
          <Play className="w-4 h-4" />
          <span>{variant === 'active' ? 'Join' : 'Join at Start'}</span>
        </button>
      </div>
    </div>
  )
}