import React, { useState, useRef, useEffect } from 'react'
import { Play, Pause, Volume2, SkipForward, SkipBack, Shuffle } from 'lucide-react'

const SOUNDSCAPES = [
  {
    id: 1,
    name: 'Mountain Dawn',
    description: 'Serene mountain ambience with gentle winds',
    category: 'Nature',
    color: 'from-orange-400 to-pink-500',
    audioUrl: '/audio/mountain-dawn.mp3',
    tags: ['peaceful', 'focus', 'morning']
  },
  {
    id: 2,
    name: 'Deep Forest',
    description: 'Rich forest sounds with birdsong',
    category: 'Nature',
    color: 'from-green-400 to-emerald-600',
    audioUrl: '/audio/deep-forest.mp3',
    tags: ['calming', 'creative', 'natural']
  },
  {
    id: 3,
    name: 'Ocean Waves',
    description: 'Rhythmic waves and coastal ambience',
    category: 'Water',
    color: 'from-blue-400 to-teal-500',
    audioUrl: '/audio/ocean-waves.mp3',
    tags: ['relaxing', 'sleep', 'meditation']
  },
  {
    id: 4,
    name: 'Cosmic Flow',
    description: 'Ethereal space-inspired soundscape',
    category: 'Ambient',
    color: 'from-purple-400 to-indigo-600',
    audioUrl: '/audio/cosmic-flow.mp3',
    tags: ['deep work', 'coding', 'ambient']
  },
  {
    id: 5,
    name: 'Gentle Rain',
    description: 'Soft rainfall with distant thunder',
    category: 'Weather',
    color: 'from-gray-400 to-slate-600',
    audioUrl: '/audio/gentle-rain.mp3',
    tags: ['focus', 'reading', 'cozy']
  },
  {
    id: 6,
    name: 'Café Vibes',
    description: 'Warm coffee shop atmosphere',
    category: 'Urban',
    color: 'from-amber-400 to-orange-500',
    audioUrl: '/audio/cafe-vibes.mp3',
    tags: ['productivity', 'social', 'energizing']
  }
]

export function SoundscapePlayer({ currentSoundscape, isPlaying, onPlay, onSoundscapeSelect, variant = 'expanded' }) {
  const [volume, setVolume] = useState(70)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isShuffled, setIsShuffled] = useState(false)
  const audioRef = useRef(null)

  const selectedSoundscape = currentSoundscape || SOUNDSCAPES[currentIndex]

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume / 100
    }
  }, [volume])

  useEffect(() => {
    if (audioRef.current && isPlaying) {
      audioRef.current.play().catch(console.error)
    } else if (audioRef.current) {
      audioRef.current.pause()
    }
  }, [isPlaying, selectedSoundscape])

  const handlePlayPause = () => {
    onPlay(!isPlaying)
  }

  const handleNext = () => {
    const nextIndex = isShuffled 
      ? Math.floor(Math.random() * SOUNDSCAPES.length)
      : (currentIndex + 1) % SOUNDSCAPES.length
    setCurrentIndex(nextIndex)
    onSoundscapeSelect(SOUNDSCAPES[nextIndex])
  }

  const handlePrevious = () => {
    const prevIndex = isShuffled
      ? Math.floor(Math.random() * SOUNDSCAPES.length)
      : (currentIndex - 1 + SOUNDSCAPES.length) % SOUNDSCAPES.length
    setCurrentIndex(prevIndex)
    onSoundscapeSelect(SOUNDSCAPES[prevIndex])
  }

  const handleSoundscapeSelect = (soundscape) => {
    const index = SOUNDSCAPES.findIndex(s => s.id === soundscape.id)
    setCurrentIndex(index)
    onSoundscapeSelect(soundscape)
  }

  if (variant === 'mini') {
    return (
      <div className="glass-effect rounded-xl p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${selectedSoundscape.color} flex items-center justify-center`}>
              <Volume2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-medium text-white">{selectedSoundscape.name}</h3>
              <p className="text-sm text-white/70">{selectedSoundscape.category}</p>
            </div>
          </div>
          <button
            onClick={handlePlayPause}
            className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
          >
            {isPlaying ? <Pause className="w-5 h-5 text-white" /> : <Play className="w-5 h-5 text-white ml-1" />}
          </button>
        </div>
        <audio ref={audioRef} src={selectedSoundscape.audioUrl} loop />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Current Player */}
      <div className="glass-effect rounded-2xl p-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:space-x-8 space-y-6 lg:space-y-0">
          {/* Album Art */}
          <div className={`w-full lg:w-48 h-48 rounded-xl bg-gradient-to-br ${selectedSoundscape.color} flex items-center justify-center relative overflow-hidden`}>
            <div className="absolute inset-0 bg-black/20"></div>
            <Volume2 className="w-16 h-16 text-white relative z-10" />
            {isPlaying && (
              <div className="absolute inset-0 bg-white/10 animate-pulse-slow"></div>
            )}
          </div>

          {/* Player Info & Controls */}
          <div className="flex-1 space-y-6">
            <div>
              <h2 className="text-4xl font-semibold text-white mb-2">{selectedSoundscape.name}</h2>
              <p className="text-white/70 text-lg">{selectedSoundscape.description}</p>
              <div className="flex flex-wrap gap-2 mt-3">
                {selectedSoundscape.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-white/20 rounded-full text-sm text-white/80">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setIsShuffled(!isShuffled)}
                  className={`p-2 rounded-full transition-colors ${
                    isShuffled ? 'bg-accent text-white' : 'bg-white/20 text-white/70 hover:text-white'
                  }`}
                >
                  <Shuffle className="w-5 h-5" />
                </button>
                <button
                  onClick={handlePrevious}
                  className="p-2 rounded-full bg-white/20 text-white/70 hover:text-white transition-colors"
                >
                  <SkipBack className="w-5 h-5" />
                </button>
                <button
                  onClick={handlePlayPause}
                  className="w-14 h-14 rounded-full bg-white/30 hover:bg-white/40 flex items-center justify-center transition-colors"
                >
                  {isPlaying ? <Pause className="w-7 h-7 text-white" /> : <Play className="w-7 h-7 text-white ml-1" />}
                </button>
                <button
                  onClick={handleNext}
                  className="p-2 rounded-full bg-white/20 text-white/70 hover:text-white transition-colors"
                >
                  <SkipForward className="w-5 h-5" />
                </button>
              </div>

              {/* Volume Control */}
              <div className="flex items-center space-x-3">
                <Volume2 className="w-5 h-5 text-white/70" />
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={volume}
                  onChange={(e) => setVolume(Number(e.target.value))}
                  className="w-24 h-2 bg-white/20 rounded-full appearance-none cursor-pointer slider"
                />
                <span className="text-sm text-white/70 min-w-[3ch]">{volume}</span>
              </div>
            </div>
          </div>
        </div>
        <audio ref={audioRef} src={selectedSoundscape.audioUrl} loop />
      </div>

      {/* Soundscape Library */}
      <div>
        <h3 className="text-3xl font-semibold text-white mb-6">Soundscape Library</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SOUNDSCAPES.map((soundscape) => (
            <div
              key={soundscape.id}
              onClick={() => handleSoundscapeSelect(soundscape)}
              className={`glass-effect rounded-xl p-4 cursor-pointer transition-all hover:bg-white/30 ${
                selectedSoundscape.id === soundscape.id ? 'ring-2 ring-accent' : ''
              }`}
            >
              <div className={`w-full h-24 rounded-lg bg-gradient-to-br ${soundscape.color} mb-3 flex items-center justify-center`}>
                <Volume2 className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-medium text-white mb-1">{soundscape.name}</h4>
              <p className="text-sm text-white/70 mb-2">{soundscape.category}</p>
              <div className="flex flex-wrap gap-1">
                {soundscape.tags.slice(0, 2).map((tag) => (
                  <span key={tag} className="px-2 py-1 bg-white/20 rounded text-xs text-white/70">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}