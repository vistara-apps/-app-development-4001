import React, { useState } from 'react'
import { Sparkles, Wand2, Download, Play, Loader2 } from 'lucide-react'

export function AIComposer({ variant = 'promptInput' }) {
  const [prompt, setPrompt] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedMix, setGeneratedMix] = useState(null)
  const [mixHistory, setMixHistory] = useState([
    {
      id: 1,
      prompt: 'Energizing beats for coding session',
      name: 'Code Flow',
      duration: '45:00',
      createdAt: '2 hours ago',
      tags: ['energetic', 'focus', 'electronic']
    },
    {
      id: 2,
      prompt: 'Calming forest sounds for meditation',
      name: 'Forest Zen',
      duration: '30:00',
      createdAt: '1 day ago',
      tags: ['peaceful', 'nature', 'meditation']
    },
    {
      id: 3,
      prompt: 'Lo-fi with rain for late night writing',
      name: 'Midnight Vibes',
      duration: '60:00',
      createdAt: '3 days ago',
      tags: ['lo-fi', 'rain', 'creative']
    }
  ])

  const suggestions = [
    'Energizing beats for morning workout',
    'Calm ocean waves for deep focus',
    'Upbeat jazz for creative brainstorming',
    'Ambient space sounds for coding',
    'Nature sounds with gentle piano',
    'Lo-fi hip hop for studying'
  ]

  const handleGenerate = async () => {
    if (!prompt.trim()) return

    setIsGenerating(true)
    
    // Simulate AI generation
    setTimeout(() => {
      const newMix = {
        id: Date.now(),
        prompt: prompt,
        name: generateMixName(prompt),
        duration: `${Math.floor(Math.random() * 60) + 15}:00`,
        createdAt: 'Just now',
        tags: generateTags(prompt)
      }
      
      setGeneratedMix(newMix)
      setMixHistory(prev => [newMix, ...prev])
      setIsGenerating(false)
    }, 3000)
  }

  const generateMixName = (prompt) => {
    const words = prompt.split(' ')
    const adjectives = ['Ambient', 'Ethereal', 'Serene', 'Rhythmic', 'Flowing', 'Mystic']
    const nouns = ['Waves', 'Flow', 'Dreams', 'Vibes', 'Essence', 'Harmony']
    
    if (words.length > 0) {
      return `${adjectives[Math.floor(Math.random() * adjectives.length)]} ${words[0].charAt(0).toUpperCase() + words[0].slice(1)}`
    }
    
    return `${adjectives[Math.floor(Math.random() * adjectives.length)]} ${nouns[Math.floor(Math.random() * nouns.length)]}`
  }

  const generateTags = (prompt) => {
    const allTags = ['peaceful', 'energetic', 'focus', 'creative', 'ambient', 'nature', 'electronic', 'meditation', 'productivity']
    const promptLower = prompt.toLowerCase()
    
    const relevantTags = allTags.filter(tag => 
      promptLower.includes(tag) || 
      (tag === 'energetic' && (promptLower.includes('energy') || promptLower.includes('upbeat'))) ||
      (tag === 'focus' && (promptLower.includes('work') || promptLower.includes('study'))) ||
      (tag === 'creative' && promptLower.includes('creative'))
    )
    
    // Add some random tags if we don't have enough
    while (relevantTags.length < 3) {
      const randomTag = allTags[Math.floor(Math.random() * allTags.length)]
      if (!relevantTags.includes(randomTag)) {
        relevantTags.push(randomTag)
      }
    }
    
    return relevantTags.slice(0, 3)
  }

  return (
    <div className="space-y-8">
      {/* AI Composer Header */}
      <div className="text-center">
        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center">
          <Sparkles className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-6xl font-bold text-white mb-4">AI Composer</h1>
        <p className="text-xl text-white/70 max-w-2xl mx-auto">
          Describe your ideal soundscape and let AI create a personalized audio experience tailored to your needs.
        </p>
      </div>

      {/* Prompt Input */}
      <div className="glass-effect rounded-2xl p-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-semibold text-white mb-6 text-center">
            What kind of soundscape do you need?
          </h2>
          
          <div className="space-y-6">
            <div className="relative">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe your ideal soundscape... (e.g., 'Energizing beats with nature sounds for focused coding')"
                className="w-full h-32 px-6 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/50 resize-none focus:border-accent focus:outline-none text-lg"
                disabled={isGenerating}
              />
              <div className="absolute bottom-4 right-4 text-white/50 text-sm">
                {prompt.length}/500
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleGenerate}
                disabled={!prompt.trim() || isGenerating}
                className="flex-1 btn-primary text-lg py-4 flex items-center justify-center space-x-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-6 h-6 animate-spin" />
                    <span>Generating...</span>
                  </>
                ) : (
                  <>
                    <Wand2 className="w-6 h-6" />
                    <span>Generate Soundscape</span>
                  </>
                )}
              </button>
              
              {generatedMix && !isGenerating && (
                <button className="btn-secondary flex items-center space-x-2 px-6">
                  <Play className="w-5 h-5" />
                  <span>Play Generated</span>
                </button>
              )}
            </div>
          </div>

          {/* Quick Suggestions */}
          <div className="mt-8">
            <h3 className="text-lg font-medium text-white mb-4">Quick Ideas</h3>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => setPrompt(suggestion)}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-white/80 text-sm transition-colors"
                  disabled={isGenerating}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Generated Mix Preview */}
      {generatedMix && (
        <div className="glass-effect rounded-xl p-6 animate-slide-up">
          <h3 className="text-2xl font-semibold text-white mb-4">✨ Just Generated</h3>
          <div className="bg-white/10 rounded-xl p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
              <div>
                <h4 className="text-xl font-medium text-white mb-2">{generatedMix.name}</h4>
                <p className="text-white/70 mb-3">"{generatedMix.prompt}"</p>
                <div className="flex flex-wrap gap-2">
                  {generatedMix.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 bg-accent/20 text-accent rounded-full text-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <button className="btn-primary flex items-center space-x-2">
                  <Play className="w-4 h-4" />
                  <span>Play</span>
                </button>
                <button className="btn-secondary flex items-center space-x-2">
                  <Download className="w-4 h-4" />
                  <span>Download</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mix History */}
      <div className="glass-effect rounded-xl p-6">
        <h3 className="text-2xl font-semibold text-white mb-6">Your Generated Mixes</h3>
        <div className="space-y-4">
          {mixHistory.map((mix) => (
            <div key={mix.id} className="bg-white/10 rounded-xl p-4 hover:bg-white/15 transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0">
                <div className="flex-1">
                  <h4 className="font-medium text-white mb-1">{mix.name}</h4>
                  <p className="text-white/70 text-sm mb-2">"{mix.prompt}"</p>
                  <div className="flex items-center space-x-4 text-white/60 text-xs">
                    <span>{mix.duration}</span>
                    <span>•</span>
                    <span>{mix.createdAt}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="flex flex-wrap gap-1">
                    {mix.tags.map((tag) => (
                      <span key={tag} className="px-2 py-1 bg-white/20 rounded text-xs text-white/70">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex space-x-2">
                    <button className="p-2 rounded-lg bg-white/20 hover:bg-white/30 text-white/70 hover:text-white transition-colors">
                      <Play className="w-4 h-4" />
                    </button>
                    <button className="p-2 rounded-lg bg-white/20 hover:bg-white/30 text-white/70 hover:text-white transition-colors">
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}