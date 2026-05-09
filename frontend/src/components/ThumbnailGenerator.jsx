import React, { useState } from 'react'
import toast from 'react-hot-toast'
import { Sparkles, Loader } from 'lucide-react'

export default function ThumbnailGenerator({ onGenerate, isLoading, styles }) {
  const [prompt, setPrompt] = useState('')
  const [selectedStyle, setSelectedStyle] = useState('cinematic')
  const [textOverlay, setTextOverlay] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!prompt.trim()) {
      toast.error('Please enter a prompt')
      return
    }

    onGenerate(prompt, selectedStyle, textOverlay)
  }

  return (
    <form onSubmit={handleSubmit} className="glass-effect rounded-2xl p-8 max-w-2xl mx-auto">
      <div className="space-y-6">
        {/* Title */}
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent mb-2">
            Create Your Thumbnail
          </h2>
          <p className="text-slate-400">
            Describe your video idea and let AI transform it into a stunning thumbnail
          </p>
        </div>

        {/* Prompt Input */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-slate-200">
            Your Video Idea
          </label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., Tech review of iPhone 15 in futuristic style, Gaming highlight from Valorant, Educational explainer about AI..."
            className="w-full h-32 px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 resize-none"
          />
        </div>

        {/* Style Selection */}
        <div>
          <label className="block text-sm font-semibold mb-3 text-slate-200">
            Thumbnail Style
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {styles.map((style) => (
              <button
                key={style.id}
                type="button"
                onClick={() => setSelectedStyle(style.id)}
                className={`p-3 rounded-lg font-medium transition-all ${
                  selectedStyle === style.id
                    ? 'bg-indigo-600 text-white border-2 border-indigo-400'
                    : 'bg-slate-800 text-slate-300 border-2 border-slate-700 hover:border-indigo-500'
                }`}
              >
                <div className="text-sm">{style.name}</div>
                <div className="text-xs text-slate-400 mt-1">{style.description}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Text Overlay */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-slate-200">
            Optional: Text Overlay
          </label>
          <input
            type="text"
            value={textOverlay}
            onChange={(e) => setTextOverlay(e.target.value)}
            placeholder="e.g., MUST WATCH, SHOCKING, NEW..."
            maxLength={50}
            className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
          />
          <p className="text-xs text-slate-400 mt-2">
            Leave empty for AI-suggested text
          </p>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-lg transition-all button-glow flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <Loader className="w-5 h-5 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              Generate Thumbnail
            </>
          )}
        </button>

        {/* Info Box */}
        <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-4">
          <p className="text-sm text-slate-400">
            <span className="font-semibold text-indigo-400">💡 Tip:</span> The more detailed your description, the better the result. Include mood, colors, composition, and target audience.
          </p>
        </div>
      </div>
    </form>
  )
}
