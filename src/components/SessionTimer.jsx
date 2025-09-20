import React, { useState, useEffect, useRef } from 'react'
import { Play, Pause, RotateCcw, Clock, Target } from 'lucide-react'

const PRESETS = [
  { name: 'Pomodoro', work: 25, break: 5 },
  { name: 'Deep Work', work: 90, break: 20 },
  { name: 'Quick Focus', work: 15, break: 3 },
  { name: 'Study Session', work: 50, break: 10 },
]

export function SessionTimer({ active, onStart, onStop, variant = 'pomodoro' }) {
  const [selectedPreset, setSelectedPreset] = useState(PRESETS[0])
  const [customWork, setCustomWork] = useState(25)
  const [customBreak, setCustomBreak] = useState(5)
  const [isCustom, setIsCustom] = useState(false)
  const [timeLeft, setTimeLeft] = useState(25 * 60)
  const [isBreak, setIsBreak] = useState(false)
  const [isRunning, setIsRunning] = useState(false)
  const [completedSessions, setCompletedSessions] = useState(0)
  const intervalRef = useRef(null)

  const currentDuration = isCustom 
    ? (isBreak ? customBreak : customWork) * 60
    : (isBreak ? selectedPreset.break : selectedPreset.work) * 60

  useEffect(() => {
    if (!isCustom) {
      setTimeLeft(selectedPreset.work * 60)
    } else {
      setTimeLeft(customWork * 60)
    }
  }, [selectedPreset, customWork, isCustom])

  useEffect(() => {
    if (isRunning && active) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            // Session completed
            const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEaAS59yO7Jci4LKXbD8N+RSQwSWbHk5KRRFw5RldzI0YMc')
            audio.play().catch(() => {})
            
            if (isBreak) {
              setIsBreak(false)
              setTimeLeft(isCustom ? customWork * 60 : selectedPreset.work * 60)
              setCompletedSessions(prev => prev + 1)
            } else {
              setIsBreak(true)
              setTimeLeft(isCustom ? customBreak * 60 : selectedPreset.break * 60)
            }
            return currentDuration
          }
          return prev - 1
        })
      }, 1000)
    } else {
      clearInterval(intervalRef.current)
    }

    return () => clearInterval(intervalRef.current)
  }, [isRunning, active, isBreak, currentDuration, selectedPreset, customWork, customBreak, isCustom])

  const handleStart = () => {
    setIsRunning(true)
    onStart()
  }

  const handlePause = () => {
    setIsRunning(false)
  }

  const handleReset = () => {
    setIsRunning(false)
    setIsBreak(false)
    setTimeLeft(isCustom ? customWork * 60 : selectedPreset.work * 60)
    onStop()
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const progress = ((currentDuration - timeLeft) / currentDuration) * 100

  return (
    <div className="space-y-6">
      {/* Timer Display */}
      <div className="glass-effect rounded-2xl p-8 text-center">
        <div className="relative w-48 h-48 mx-auto mb-6">
          {/* Progress Circle */}
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="45"
              stroke="white"
              strokeOpacity="0.2"
              strokeWidth="2"
              fill="none"
            />
            <circle
              cx="50"
              cy="50"
              r="45"
              stroke={isBreak ? "#10B981" : "#F59E0B"}
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 45}`}
              strokeDashoffset={`${2 * Math.PI * 45 * (1 - progress / 100)}`}
              className="transition-all duration-1000"
            />
          </svg>
          
          {/* Timer Text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="text-4xl font-bold text-white mb-2">
              {formatTime(timeLeft)}
            </div>
            <div className="text-sm text-white/70">
              {isBreak ? 'Break Time' : 'Focus Time'}
            </div>
          </div>
        </div>

        {/* Session Info */}
        <div className="mb-6">
          <h3 className="text-2xl font-semibold text-white mb-2">
            {isCustom ? 'Custom Session' : selectedPreset.name}
          </h3>
          <div className="flex items-center justify-center space-x-4 text-white/70">
            <div className="flex items-center space-x-1">
              <Target className="w-4 h-4" />
              <span>Sessions: {completedSessions}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>
                {isCustom 
                  ? `${customWork}/${customBreak} min`
                  : `${selectedPreset.work}/${selectedPreset.break} min`
                }
              </span>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center space-x-4">
          <button
            onClick={handleReset}
            className="p-3 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
          
          <button
            onClick={isRunning ? handlePause : handleStart}
            className="w-16 h-16 rounded-full bg-accent hover:bg-accent/90 flex items-center justify-center transition-colors"
          >
            {isRunning ? (
              <Pause className="w-8 h-8 text-white" />
            ) : (
              <Play className="w-8 h-8 text-white ml-1" />
            )}
          </button>
        </div>
      </div>

      {/* Presets */}
      <div className="glass-effect rounded-xl p-6">
        <h4 className="text-lg font-semibold text-white mb-4">Timer Presets</h4>
        <div className="grid grid-cols-2 gap-3 mb-4">
          {PRESETS.map((preset) => (
            <button
              key={preset.name}
              onClick={() => {
                setSelectedPreset(preset)
                setIsCustom(false)
                if (!isRunning) {
                  setTimeLeft(preset.work * 60)
                  setIsBreak(false)
                }
              }}
              className={`p-3 rounded-lg text-sm transition-colors ${
                !isCustom && selectedPreset.name === preset.name
                  ? 'bg-accent text-white'
                  : 'bg-white/20 text-white/80 hover:bg-white/30'
              }`}
            >
              <div className="font-medium">{preset.name}</div>
              <div className="text-xs opacity-75">{preset.work}/{preset.break} min</div>
            </button>
          ))}
        </div>

        {/* Custom Timer */}
        <div className="border-t border-white/20 pt-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-white font-medium">Custom Timer</span>
            <button
              onClick={() => {
                setIsCustom(true)
                if (!isRunning) {
                  setTimeLeft(customWork * 60)
                  setIsBreak(false)
                }
              }}
              className={`px-3 py-1 rounded text-xs transition-colors ${
                isCustom
                  ? 'bg-accent text-white'
                  : 'bg-white/20 text-white/80 hover:bg-white/30'
              }`}
            >
              Use Custom
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-white/70 mb-1">Work (min)</label>
              <input
                type="number"
                min="1"
                max="120"
                value={customWork}
                onChange={(e) => setCustomWork(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-lg bg-white/20 text-white placeholder-white/50 text-sm"
                disabled={isRunning}
              />
            </div>
            <div>
              <label className="block text-xs text-white/70 mb-1">Break (min)</label>
              <input
                type="number"
                min="1"
                max="60"
                value={customBreak}
                onChange={(e) => setCustomBreak(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-lg bg-white/20 text-white placeholder-white/50 text-sm"
                disabled={isRunning}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}