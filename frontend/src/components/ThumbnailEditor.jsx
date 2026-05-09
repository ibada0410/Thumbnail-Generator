import React, { useRef, useState } from 'react'
import toast from 'react-hot-toast'
import { Download, Edit2, Copy } from 'lucide-react'

export default function ThumbnailEditor({ image, onDownload }) {
  const canvasRef = useRef(null)
  const [textContent, setTextContent] = useState('')
  const [textColor, setTextColor] = useState('#ffffff')
  const [textSize, setTextSize] = useState(60)
  const [showControls, setShowControls] = useState(false)

  const handleAddText = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const img = new Image()
    img.src = image.url

    img.onload = () => {
      canvas.width = 1280
      canvas.height = 720
      ctx.drawImage(img, 0, 0)

      // Draw text
      ctx.font = `bold ${textSize}px Poppins`
      ctx.fillStyle = textColor
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'

      // Add shadow
      ctx.shadowColor = 'rgba(0, 0, 0, 0.8)'
      ctx.shadowBlur = 10
      ctx.shadowOffsetX = 3
      ctx.shadowOffsetY = 3

      ctx.fillText(textContent, 640, 650)

      // Clear shadow for main text
      ctx.shadowColor = 'transparent'
      ctx.fillStyle = textColor
      ctx.fillText(textContent, 640, 650)

      toast.success('Text added to preview')
    }
  }

  const handleDownload = async () => {
    const canvas = canvasRef.current
    if (canvas) {
      const link = document.createElement('a')
      link.href = canvas.toDataURL('image/png')
      link.download = `thumbnail-${Date.now()}.png`
      link.click()
      toast.success('Thumbnail downloaded!')
    } else {
      onDownload()
    }
  }

  const copyPromptToClipboard = () => {
    navigator.clipboard.writeText(image.enhancedPrompt)
    toast.success('Enhanced prompt copied!')
  }

  return (
    <div className="space-y-6">
      {/* Preview Area */}
      <div className="glass-effect rounded-2xl p-8">
        <h2 className="text-2xl font-bold mb-4 text-slate-200">
          Preview & Editor
        </h2>

        {/* Canvas Preview */}
        <div className="bg-slate-900 rounded-lg overflow-hidden mb-6 flex justify-center">
          <canvas
            ref={canvasRef}
            className="max-w-full"
            style={{ maxHeight: '400px' }}
          />
          {!canvasRef.current && (
            <img
              src={image.url}
              alt="Thumbnail"
              className="max-w-full rounded-lg"
              style={{ maxHeight: '400px' }}
            />
          )}
        </div>

        {/* Edit Controls */}
        <button
          onClick={() => setShowControls(!showControls)}
          className="flex items-center gap-2 text-indigo-400 hover:text-indigo-300 font-semibold mb-4"
        >
          <Edit2 className="w-4 h-4" />
          {showControls ? 'Hide' : 'Show'} Edit Controls
        </button>

        {showControls && (
          <div className="bg-slate-800/50 rounded-lg p-6 space-y-4 mb-6">
            <div>
              <label className="block text-sm font-semibold mb-2 text-slate-200">
                Text Overlay
              </label>
              <input
                type="text"
                value={textContent}
                onChange={(e) => setTextContent(e.target.value)}
                placeholder="Enter text overlay..."
                maxLength={30}
                className="w-full px-3 py-2 rounded bg-slate-700 border border-slate-600 text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-2 text-slate-200">
                  Text Color
                </label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={textColor}
                    onChange={(e) => setTextColor(e.target.value)}
                    className="h-10 w-20 rounded cursor-pointer"
                  />
                  <input
                    type="text"
                    value={textColor}
                    onChange={(e) => setTextColor(e.target.value)}
                    className="flex-1 px-3 py-2 rounded bg-slate-700 border border-slate-600 text-white text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-slate-200">
                  Font Size: {textSize}px
                </label>
                <input
                  type="range"
                  min="20"
                  max="120"
                  value={textSize}
                  onChange={(e) => setTextSize(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>

            <button
              onClick={handleAddText}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-2 rounded-lg transition"
            >
              Apply Text
            </button>
          </div>
        )}
      </div>

      {/* Info Panel */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-effect rounded-2xl p-6">
          <h3 className="font-semibold text-slate-200 mb-3">Style Used</h3>
          <p className="text-indigo-400 text-lg font-bold capitalize">
            {image.style}
          </p>
        </div>

        <div className="glass-effect rounded-2xl p-6">
          <div className="flex items-start justify-between mb-3">
            <h3 className="font-semibold text-slate-200">Enhanced Prompt</h3>
            <button
              onClick={copyPromptToClipboard}
              className="text-indigo-400 hover:text-indigo-300"
              title="Copy prompt"
            >
              <Copy className="w-4 h-4" />
            </button>
          </div>
          <p className="text-slate-400 text-sm">
            {image.enhancedPrompt}
          </p>
        </div>
      </div>

      {/* Download Button */}
      <button
        onClick={handleDownload}
        className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-bold py-4 rounded-lg transition-all button-glow flex items-center justify-center gap-2"
      >
        <Download className="w-5 h-5" />
        Download Thumbnail (1280x720)
      </button>
    </div>
  )
}
