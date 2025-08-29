'use client'

import React from 'react'
import { ThemeProvider2, useTheme2 } from '@/components/providers/ThemeProvider2'

function TestComponent() {
  try {
    const { theme, resolvedTheme } = useTheme2()
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold">✅ Success!</h1>
        <p>useTheme2 is working!</p>
        <p>Current theme: {theme}</p>
        <p>Resolved theme: {resolvedTheme}</p>
      </div>
    )
  } catch (error) {
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold text-red-500">❌ Error!</h1>
        <p>{error instanceof Error ? error.message : 'Unknown error'}</p>
      </div>
    )
  }
}

export default function SimpleThemeTest() {
  return (
    <ThemeProvider2>
      <TestComponent />
    </ThemeProvider2>
  )
}
