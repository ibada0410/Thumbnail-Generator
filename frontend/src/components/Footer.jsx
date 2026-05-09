import React from 'react'

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950/60 backdrop-blur mt-16">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-slate-200 mb-3">Features</h3>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li>✨ AI Prompt Enhancement</li>
              <li>🎨 Multiple Style Templates</li>
              <li>🖼️ Real-time Editor</li>
              <li>📊 A/B Testing</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-slate-200 mb-3">Tech Stack</h3>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li>⚛️ React + Tailwind</li>
              <li>🐍 Python FastAPI</li>
              <li>🤖 OpenAI API</li>
              <li>🖼️ DALL-E 3</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-slate-200 mb-3">Resources</h3>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-indigo-400">Documentation</a></li>
              <li><a href="#" className="hover:text-indigo-400">API Docs</a></li>
              <li><a href="#" className="hover:text-indigo-400">Examples</a></li>
              <li><a href="#" className="hover:text-indigo-400">Support</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-700 pt-6 text-center text-slate-500 text-sm">
          <p>&copy; 2024 AI Thumbnail Generator. Built for creators, by creators.</p>
        </div>
      </div>
    </footer>
  )
}
