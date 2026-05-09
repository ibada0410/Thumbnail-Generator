import React, { useState, useEffect } from 'react'
import toast, { Toaster } from 'react-hot-toast'
import axios from 'axios'
import ThumbnailGenerator from '@/components/ThumbnailGenerator'
import ThumbnailEditor from '@/components/ThumbnailEditor'
import ABTestPanel from '@/components/ABTestPanel'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

function App() {
  const [activeTab, setActiveTab] = useState('generator')
  const [generatedImage, setGeneratedImage] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [styles, setStyles] = useState([])

  useEffect(() => {
    fetchStyles()
  }, [])

  const fetchStyles = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/styles`)
      setStyles(response.data.styles || [])
    } catch (error) {
      console.error('Error fetching styles:', error)
      toast.error('Failed to load styles')
    }
  }

  const handleGenerateThumbnail = async (prompt, style, textOverlay) => {
    setIsLoading(true)
    try {
      const response = await axios.post(`${API_BASE_URL}/generate`, {
        prompt,
        style,
        text_overlay: textOverlay,
        use_enhancement: true
      })
      
      setGeneratedImage({
        url: `${API_BASE_URL}${response.data.image_url}`,
        enhancedPrompt: response.data.enhanced_prompt,
        style: response.data.style
      })
      
      toast.success('Thumbnail generated successfully!')
      setActiveTab('editor')
    } catch (error) {
      console.error('Generation error:', error)
      toast.error('Failed to generate thumbnail. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleDownload = async () => {
    if (!generatedImage) return
    try {
      const link = document.createElement('a')
      link.href = generatedImage.url
      link.download = `thumbnail-${Date.now()}.png`
      link.click()
      toast.success('Thumbnail downloaded!')
    } catch (error) {
      toast.error('Failed to download thumbnail')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 flex flex-col">
      <Toaster position="top-right" />
      
      <Header />

      <main className="flex-1 container mx-auto px-4 py-8">
        {/* Tab Navigation */}
        <div className="flex gap-4 mb-8 border-b border-slate-700">
          <button
            onClick={() => setActiveTab('generator')}
            className={`px-6 py-3 font-semibold transition-all ${
              activeTab === 'generator'
                ? 'text-indigo-400 border-b-2 border-indigo-400'
                : 'text-slate-400 hover:text-slate-300'
            }`}
          >
            Generator
          </button>
          <button
            onClick={() => setActiveTab('editor')}
            className={`px-6 py-3 font-semibold transition-all ${
              activeTab === 'editor'
                ? 'text-indigo-400 border-b-2 border-indigo-400'
                : 'text-slate-400 hover:text-slate-300'
            }`}
            disabled={!generatedImage}
          >
            Editor
          </button>
          <button
            onClick={() => setActiveTab('ab-test')}
            className={`px-6 py-3 font-semibold transition-all ${
              activeTab === 'ab-test'
                ? 'text-indigo-400 border-b-2 border-indigo-400'
                : 'text-slate-400 hover:text-slate-300'
            }`}
          >
            A/B Testing
          </button>
        </div>

        {/* Tab Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {activeTab === 'generator' && (
            <div className="lg:col-span-2">
              <ThumbnailGenerator
                onGenerate={handleGenerateThumbnail}
                isLoading={isLoading}
                styles={styles}
              />
            </div>
          )}

          {activeTab === 'editor' && generatedImage && (
            <div className="lg:col-span-2">
              <ThumbnailEditor
                image={generatedImage}
                onDownload={handleDownload}
              />
            </div>
          )}

          {activeTab === 'ab-test' && (
            <div className="lg:col-span-2">
              <ABTestPanel styles={styles} />
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default App
