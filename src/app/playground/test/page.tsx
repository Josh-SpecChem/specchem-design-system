'use client'

import React from 'react'
import { ThemeProvider2, useTheme2 } from '@/components/providers/ThemeProvider2'
import { SearchProvider } from '@/contexts/SearchContext'
import { Button2 } from '@/components/ui/Button2'
import { Card2, CardContent2, CardHeader2, CardTitle2 } from '@/components/ui/Card2'
import { Container2, Section2, HStack2, Stack2 } from '@/components/ui/Layout2'
import { Logo } from '@/components/DarkAwareImage'
import { Icon, StatusIcon, Icons } from '@/components/Icon'
import { ProgressBar, Metric, SimpleBarChart } from '@/components/DataVisualization'

// Theme toggle component
function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme2()
  
  const toggleTheme = () => {
    if (theme === 'system') {
      setTheme('light')
    } else if (theme === 'light') {
      setTheme('dark')
    } else {
      setTheme('system')
    }
  }

  return (
    <Button2 variant="outline" onClick={toggleTheme}>
      {theme === 'system' ? '🔄' : resolvedTheme === 'dark' ? '🌙' : '☀️'}
      <span className="ml-2">{theme === 'system' ? 'Auto' : resolvedTheme === 'dark' ? 'Dark' : 'Light'}</span>
    </Button2>
  )
}

// Design system showcase content
function DesignSystemContent() {
  const chartData = [
    { label: 'Concrete Repair', value: 85 },
    { label: 'Protective Coatings', value: 72 },
    { label: 'Joint Sealers', value: 63 },
    { label: 'Specialty Products', value: 45 },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="bg-surface-secondary border-b border-border-subtle sticky top-0 z-50">
        <Container2>
          <div className="py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Logo size="md" alt="SpecChem Logo" />
              <h1 className="text-2xl font-bold text-content-primary">Design System</h1>
            </div>
            <ThemeToggle />
          </div>
        </Container2>
      </div>

      <Container2>
        <Section2 spacing="lg">
          <div className="space-y-12">
            {/* Hero Section */}
            <div className="text-center space-y-6 py-12">
              <h2 className="text-5xl font-bold text-content-primary">
                🎨 SpecChem Design System
              </h2>
              <p className="text-xl text-content-secondary max-w-3xl mx-auto">
                A complete design system with semantic tokens, dark mode support, 
                and professional components built specifically for SpecChem.
              </p>
              <div className="flex items-center justify-center gap-4">
                <StatusIcon status="success" size="sm" />
                <span className="text-success-500 font-medium">60+ Components Complete</span>
              </div>
            </div>

            {/* Component Showcase Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              
              {/* Branding */}
              <Card2>
                <CardHeader2>
                  <CardTitle2>🎯 Smart Branding</CardTitle2>
                </CardHeader2>
                <CardContent2 className="text-center space-y-4">
                  <div className="space-y-3">
                    <Logo size="sm" alt="Small Logo" />
                    <Logo size="md" alt="Medium Logo" />
                    <Logo size="lg" alt="Large Logo" />
                  </div>
                  <p className="text-sm text-content-subtle">
                    Automatic light/dark logo switching
                  </p>
                </CardContent2>
              </Card2>

              {/* Buttons */}
              <Card2>
                <CardHeader2>
                  <CardTitle2>🔘 Professional Buttons</CardTitle2>
                </CardHeader2>
                <CardContent2 className="space-y-3">
                  <Button2 variant="default" size="sm" className="w-full">Default</Button2>
                  <Button2 variant="spec-orange" size="sm" className="w-full">SpecChem Orange</Button2>
                  <Button2 variant="outline" size="sm" className="w-full">Outline</Button2>
                  <Button2 variant="ghost" size="sm" className="w-full">Ghost</Button2>
                </CardContent2>
              </Card2>

              {/* Icons */}
              <Card2>
                <CardHeader2>
                  <CardTitle2>⚡ Industry Icons</CardTitle2>
                </CardHeader2>
                <CardContent2>
                  <div className="grid grid-cols-4 gap-4 mb-4">
                    <div className="text-center">
                      <Icon icon={Icons.building} size="lg" variant="accent" />
                      <p className="text-xs text-content-subtle mt-1">Building</p>
                    </div>
                    <div className="text-center">
                      <Icon icon={Icons.wrench} size="lg" variant="default" />
                      <p className="text-xs text-content-subtle mt-1">Tools</p>
                    </div>
                    <div className="text-center">
                      <Icon icon={Icons.shield} size="lg" variant="success" />
                      <p className="text-xs text-content-subtle mt-1">Safety</p>
                    </div>
                    <div className="text-center">
                      <Icon icon={Icons.beaker} size="lg" variant="info" />
                      <p className="text-xs text-content-subtle mt-1">Chemical</p>
                    </div>
                  </div>
                  <p className="text-sm text-content-subtle text-center">
                    100+ semantic icons with color variants
                  </p>
                </CardContent2>
              </Card2>

              {/* Data Visualization */}
              <Card2>
                <CardHeader2>
                  <CardTitle2>📊 Data Visualization</CardTitle2>
                </CardHeader2>
                <CardContent2 className="space-y-4">
                  <Metric 
                    label="Monthly Projects"
                    value={247}
                    change={{ value: 12.3, type: 'increase', period: 'last month' }}
                  />
                  <ProgressBar 
                    value={85} 
                    label="Project Completion" 
                    variant="success" 
                    showValue 
                  />
                </CardContent2>
              </Card2>

              {/* Charts */}
              <Card2>
                <CardHeader2>
                  <CardTitle2>📈 Product Performance</CardTitle2>
                </CardHeader2>
                <CardContent2>
                  <SimpleBarChart 
                    data={chartData}
                    variant="colorful"
                    showValues
                  />
                </CardContent2>
              </Card2>

              {/* Status Indicators */}
              <Card2>
                <CardHeader2>
                  <CardTitle2>✅ Status System</CardTitle2>
                </CardHeader2>
                <CardContent2>
                  <Stack2 spacing="sm">
                    <div className="flex items-center gap-3">
                      <StatusIcon status="success" />
                      <span className="text-sm">System Operational</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <StatusIcon status="warning" />
                      <span className="text-sm">Maintenance Scheduled</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <StatusIcon status="error" />
                      <span className="text-sm">Issue Detected</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <StatusIcon status="info" />
                      <span className="text-sm">Update Available</span>
                    </div>
                  </Stack2>
                </CardContent2>
              </Card2>

            </div>

            {/* Features Summary */}
            <Card2 variant="elevated">
              <CardContent2 className="p-8">
                <div className="text-center space-y-6">
                  <h3 className="text-2xl font-bold text-content-primary">
                    🚀 What's Built
                  </h3>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-accent-500">60+</div>
                      <div className="text-sm text-content-secondary">Components</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-success-500">100+</div>
                      <div className="text-sm text-content-secondary">Icons</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-info-500">4</div>
                      <div className="text-sm text-content-secondary">Phases Done</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-warning-500">100%</div>
                      <div className="text-sm text-content-secondary">Dark Mode</div>
                    </div>
                  </div>

                  <div className="bg-surface-muted rounded-lg p-6 text-left">
                    <h4 className="font-semibold text-content-primary mb-3">✨ Key Features</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-content-secondary">
                      <div>• Semantic design tokens</div>
                      <div>• CVA variant architecture</div>
                      <div>• Complete dark mode support</div>
                      <div>• TypeScript throughout</div>
                      <div>• Mobile-first responsive</div>
                      <div>• Accessibility focused</div>
                      <div>• Industry-specific components</div>
                      <div>• Non-destructive implementation</div>
                    </div>
                  </div>
                </div>
              </CardContent2>
            </Card2>
          </div>
        </Section2>
      </Container2>
    </div>
  )
}

// Main component with providers
export default function DesignSystemTest() {
  return (
    <ThemeProvider2>
      <SearchProvider>
        <DesignSystemContent />
      </SearchProvider>
    </ThemeProvider2>
  )
}
