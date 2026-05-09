import React, { useState } from 'react'
import toast from 'react-hot-toast'
import { Sparkles, Loader, BarChart3 } from 'lucide-react'
import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

export default function ABTestPanel({ styles }) {
  const [prompt, setPrompt] = useState('')
  const [selectedStyle, setSelectedStyle] = useState('cinematic')
  const [numVariants, setNumVariants] = useState(2)
  const [isLoading, setIsLoading] = useState(false)
  const [results, setResults] = useState(null)

  const handleGenerateVariants = async (e) => {
    e.preventDefault()

    if (!prompt.trim()) {
      toast.error('Please enter a prompt')
      return
    }

    setIsLoading(true)
    try {
      const response = await axios.post(`${API_BASE_URL}/generate/ab-test`, {
        prompt,
        style: selectedStyle,
        num_variants: numVariants
      })

      setResults(response.data)
      toast.success('A/B test variants generated!')
    } catch (error) {
      console.error('A/B test error:', error)
      toast.error('Failed to generate variants')
    } finally {
      setIsLoading(false)
    }
  }

  const downloadVariant = (imageUrl, variantId) => {
    const link = document.createElement('a')
    link.href = `${API_BASE_URL}${imageUrl}`
    link.download = `variant-${variantId}-${Date.now()}.png`
    link.click()
    toast.success(`Variant ${variantId} downloaded!`)
  }

  return (
    <div className="space-y-8">
      {/* Form Section */}
      <form onSubmit={handleGenerateVariants} className="glass-effect rounded-2xl p-8 max-w-2xl mx-auto w-full">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
          A/B Testing
        </h2>
        <p className="text-slate-400 mb-6">
          Generate multiple thumbnail variants to find the highest CTR option
        </p>

        <div className="space-y-6">
          {/* Prompt */}
          <div>
            <label className="block text-sm font-semibold mb-2 text-slate-200">
              Video Idea
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe your video..."
              className="w-full h-28 px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 resize-none"
            />
          </div>

          {/* Style */}
          <div>
            <label className="block text-sm font-semibold mb-2 text-slate-200">
              Style
            </label>
            <select
              value={selectedStyle}
              onChange={(e) => setSelectedStyle(e.target.value)}
              className="w-full px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-purple-500"
            >
              {styles.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          {/* Number of Variants */}
          <div>
            <label className="block text-sm font-semibold mb-2 text-slate-200">
              Number of Variants: {numVariants}
            </label>
            <input
              type="range"
              min="2"
              max="4"
              value={numVariants}
              onChange={(e) => setNumVariants(Number(e.target.value))}
              className="w-full"
            />
            <p className="text-xs text-slate-400 mt-2">
              Generate 2-4 variants for comparison. More variants = more generation time.
            </p>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-lg transition-all button-glow flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader className="w-5 h-5 animate-spin" />
                Generating Variants...
              </>
            ) : (
              <>
                <BarChart3 className="w-5 h-5" />
                Generate A/B Test
              </>
            )}
          </button>
        </div>
      </form>

      {/* Results Section */}
      {results && (
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-slate-200">
            Results: {results.num_variants} Variants
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {results.variants.map((variant) => (
              <div key={variant.variant_id} className="glass-effect rounded-2xl overflow-hidden">
                {/* Image */}
                <div className="aspect-video bg-slate-800 flex items-center justify-center">
                  <img
                    src={`${API_BASE_URL}${variant.image_url}`}
                    alt={`Variant ${variant.variant_id}`}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Info */}
                <div className="p-4 space-y-3">
                  <div>
                    <p className="text-xs text-slate-400 mb-1">Variant {variant.variant_id}</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold text-indigo-400">
                        {(variant.ctr_score * 100).toFixed(0)}%
                      </span>
                      <span className="text-xs text-slate-400">Estimated CTR</span>
                    </div>
                  </div>

                  <div className="bg-slate-900/50 rounded p-2">
                    <p className="text-xs text-slate-300 line-clamp-2">
                      {variant.enhanced_prompt}
                    </p>
                  </div>

                  <button
                    onClick={() => downloadVariant(variant.image_url, variant.variant_id)}
                    className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-2 rounded transition"
                  >
                    Download Variant
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Winner */}
          <div className="bg-gradient-to-r from-yellow-900 to-amber-900 border border-yellow-700 rounded-lg p-6">
            <p className="text-sm text-yellow-200 mb-2">🏆 Estimated Best Performer</p>
            <p className="text-lg font-bold text-yellow-300">
              Variant {results.variants.reduce((a, b) => a.ctr_score > b.ctr_score ? a : b).variant_id}
            </p>
            <p className="text-sm text-yellow-200 mt-2">
              This variant has the highest estimated CTR. Consider using this for your thumbnail!
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
