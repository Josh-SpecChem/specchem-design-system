'use client'

import React from 'react'
import { ThemeProvider2, useTheme2 } from '@/components/providers/ThemeProvider2'

function DirectTestComponent() {
  const { theme, resolvedTheme, setTheme } = useTheme2()
  
  return (
    <div className="min-h-screen bg-background text-foreground p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">🎯 Direct ThemeProvider2 Test</h1>
        
        <div className="space-y-4">
          <div className="bg-surface-secondary p-4 rounded-lg">
            <h2 className="text-xl font-semibold mb-2">✅ Theme Hook Working!</h2>
            <p><strong>Current theme:</strong> {theme}</p>
            <p><strong>Resolved theme:</strong> {resolvedTheme}</p>
          </div>

          <div className="space-y-2">
            <p>Test theme switching:</p>
            <div className="space-x-2">
              <button 
                onClick={() => setTheme('light')}
                className="px-4 py-2 bg-blue-500 text-white rounded"
              >
                Light
              </button>
              <button 
                onClick={() => setTheme('dark')}
                className="px-4 py-2 bg-gray-800 text-white rounded"
              >
                Dark
              </button>
              <button 
                onClick={() => setTheme('system')}
                className="px-4 py-2 bg-green-600 text-white rounded"
              >
                System
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function DirectTest() {
  return (
    <html lang="en">
      <body>
        <ThemeProvider2>
          <DirectTestComponent />
        </ThemeProvider2>
      </body>
    </html>
  )
}
