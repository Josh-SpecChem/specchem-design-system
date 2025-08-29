'use client'

import { Button2 } from '@/components/ui/Button2';
import { Input2 } from '@/components/ui/Input2';
import { Card2, CardHeader2, CardTitle2, CardDescription2, CardContent2, CardFooter2 } from '@/components/ui/Card2';
import { Container2, Section2, Stack2, HStack2 } from '@/components/ui/Layout2';
import Header2 from '@/components/Header2';
import Hero2 from '@/components/Hero2';
import Footer2 from '@/components/Footer2';
import ProductCard2, { ProductGrid2 } from '@/components/ProductCard2';
import SDSTable2, { type SDSDocument } from '@/components/SDSTable2';
import CaseStudyCard2, { CaseStudyGrid2 } from '@/components/CaseStudyCard2';

// Phase 4 imports - Imagery, Icons, Data Visualization
import { DarkAwareImage, Logo } from '@/components/DarkAwareImage';
import { OptimizedImage, HeroImage, CardImage, AvatarImage, ThumbnailImage } from '@/components/OptimizedImage';
import { Icon, StatusIcon, ActionIcon, Icons } from '@/components/Icon';
import { 
  ChartContainer, 
  ProgressBar, 
  Metric, 
  SimpleBarChart, 
  SimpleTable 
} from '@/components/DataVisualization';

export default function DesignSystemPlayground() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header2 Demo */}
      <Header2 />
      
      {/* Hero2 Demo */}
      <Hero2 />
        
        {/* Header */}
        <Section2 variant="muted" spacing="sm">
          <Container2>
            <HStack2 justify="between" align="center">
              <div>
                <h1 className="text-headline-2">SpecChem Design System</h1>
                <p className="text-caption-2">Playground & Component Preview</p>
              </div>
              <HStack2 spacing="sm">
                <Button2 variant="outline" size="sm">Toggle Theme</Button2>
                <Button2 variant="spec-orange" size="sm">SpecChem Orange</Button2>
              </HStack2>
            </HStack2>
          </Container2>
        </Section2>

        {/* Hero2 Component */}
        <Section2 spacing="md">
          <Container2>
            <Stack2 spacing="lg">
              <div>
                <h2 className="text-subheadline-2 mb-4">Hero2 Component</h2>
                <Card2>
                  <CardContent2>
                    <p className="text-body-2 text-muted-foreground mb-4">
                      The Hero2 component demonstrated above includes:
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>✅ CVA-based variant system with multiple hero styles</li>
                      <li>✅ Semantic token-based styling (gradients, colors, spacing)</li>
                      <li>✅ Flexible content alignment (left/center/right)</li>
                      <li>✅ Configurable width and size variants</li>
                      <li>✅ Eyebrow, title, lead text, and CTA structure</li>
                      <li>✅ Primary, secondary, and tertiary CTA support</li>
                      <li>✅ Trust indicators with status variants</li>
                      <li>✅ Optional hero image with floating elements</li>
                      <li>✅ Responsive grid layout</li>
                      <li>✅ Background pattern overlay</li>
                    </ul>
                    
                    <div className="mt-6 pt-4 border-t border-border">
                      <h4 className="font-medium text-sm mb-3">Available Hero2 Variants:</h4>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <strong>Variants:</strong> default, primary, spec-orange, dark
                        </div>
                        <div>
                          <strong>Sizes:</strong> sm, md, lg, xl
                        </div>
                        <div>
                          <strong>Alignment:</strong> left, center, right
                        </div>
                        <div>
                          <strong>Width:</strong> narrow, medium, wide, full
                        </div>
                      </div>
                    </div>
                  </CardContent2>
                </Card2>
              </div>
            </Stack2>
          </Container2>
        </Section2>

        {/* Hero2 Variants */}
        <Section2 variant="muted" spacing="lg">
          <Container2>
            <Stack2 spacing="xl">
              <div>
                <h2 className="text-subheadline-2 mb-4">Hero2 Variants</h2>
              </div>
              
              {/* Primary Variant - Centered */}
              <Hero2 
                variant="primary"
                size="sm"
                contentAlignment="center"
                eyebrow="Primary Variant"
                eyebrowVariant="default"
                title="Centered"
                titleHighlight="Hero Layout"
                lead="This hero uses primary variant with centered content alignment."
                primaryCTA={{
                  text: "Primary Action",
                  variant: "default"
                }}
                secondaryCTA={{
                  text: "Secondary",
                  variant: "outline"
                }}
                showHeroImage={false}
                trustIndicators={[
                  { text: 'Centered Layout', status: 'active' },
                  { text: 'Primary Variant', status: 'active' }
                ]}
              />
              
              {/* SpecChem Orange Variant */}
              <Hero2 
                variant="spec-orange"
                size="sm"
                eyebrow="SpecChem Orange"
                eyebrowVariant="spec-orange"
                title="Industrial"
                titleHighlight="Solutions"
                lead="Featuring SpecChem's signature orange accent for industrial branding."
                primaryCTA={{
                  text: "Get Started",
                  variant: "spec-orange"
                }}
                secondaryCTA={{
                  text: "Learn More",
                  variant: "outline"
                }}
                showHeroImage={false}
                trustIndicators={[
                  { text: 'Industrial Focus', status: 'active' },
                  { text: 'Orange Branding', status: 'active' }
                ]}
              />
            </Stack2>
          </Container2>
        </Section2>

        {/* Button Variants */}
        <Section2 spacing="md">
          <Container2>
            <Stack2 spacing="lg">
              <div>
                <h2 className="text-subheadline-2 mb-4">Button2 Variants</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button2 variant="default">Default</Button2>
                  <Button2 variant="secondary">Secondary</Button2>
                  <Button2 variant="outline">Outline</Button2>
                  <Button2 variant="ghost">Ghost</Button2>
                  <Button2 variant="spec-orange">SpecChem Orange</Button2>
                  <Button2 variant="destructive">Destructive</Button2>
                  <Button2 variant="link">Link</Button2>
                  <Button2 disabled>Disabled</Button2>
                </div>
              </div>

              {/* Button Sizes */}
              <div>
                <h3 className="text-body-2 font-semibold mb-4">Button Sizes</h3>
                <HStack2 spacing="sm" align="center">
                  <Button2 size="sm">Small</Button2>
                  <Button2 size="default">Default</Button2>
                  <Button2 size="lg">Large</Button2>
                  <Button2 size="icon">🚀</Button2>
                </HStack2>
              </div>
            </Stack2>
          </Container2>
        </Section2>

        {/* Input Variants */}
        <Section2 variant="muted" spacing="md">
          <Container2>
            <Stack2 spacing="lg">
              <h2 className="text-subheadline-2">Input2 Variants</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-caption-2">Default Input</label>
                  <Input2 placeholder="Enter text here..." />
                </div>
                
                <div className="space-y-2">
                  <label className="text-caption-2">Success State</label>
                  <Input2 variant="success" placeholder="Valid input" />
                </div>
                
                <div className="space-y-2">
                  <label className="text-caption-2">Error State</label>
                  <Input2 variant="error" placeholder="Invalid input" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Input2 inputSize="sm" placeholder="Small input" />
                <Input2 inputSize="default" placeholder="Default input" />
                <Input2 inputSize="lg" placeholder="Large input" />
              </div>
            </Stack2>
          </Container2>
        </Section2>

        {/* Card Variants */}
        <Section2 spacing="md">
          <Container2>
            <Stack2 spacing="lg">
              <h2 className="text-subheadline-2">Card2 Variants</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card2 variant="default">
                  <CardHeader2>
                    <CardTitle2>Default Card</CardTitle2>
                    <CardDescription2>Standard card with default styling</CardDescription2>
                  </CardHeader2>
                  <CardContent2>
                    <p className="text-body-2">Card content goes here. This demonstrates the semantic token usage throughout the card.</p>
                  </CardContent2>
                  <CardFooter2>
                    <Button2 size="sm">Action</Button2>
                  </CardFooter2>
                </Card2>

                <Card2 variant="elevated">
                  <CardHeader2>
                    <CardTitle2>Elevated Card</CardTitle2>
                    <CardDescription2>Enhanced shadow with hover lift</CardDescription2>
                  </CardHeader2>
                  <CardContent2>
                    <p className="text-body-2">This card has enhanced shadows and lift animation on hover.</p>
                  </CardContent2>
                  <CardFooter2>
                    <HStack2 spacing="sm">
                      <Button2 variant="spec-orange" size="sm">Primary</Button2>
                      <Button2 variant="outline" size="sm">Secondary</Button2>
                    </HStack2>
                  </CardFooter2>
                </Card2>

                <Card2 variant="outlined" padding="lg">
                  <CardHeader2 padding="lg">
                    <CardTitle2>Outlined Card</CardTitle2>
                    <CardDescription2>Enhanced border with large padding</CardDescription2>
                  </CardHeader2>
                  <CardContent2 padding="lg">
                    <p className="text-body-2">Large padding variant for more spacious layouts.</p>
                  </CardContent2>
                </Card2>
              </div>
            </Stack2>
          </Container2>
        </Section2>

        {/* Layout Components */}
        <Section2 variant="muted" spacing="md">
          <Container2>
            <Stack2 spacing="lg">
              <h2 className="text-subheadline-2">Layout Components</h2>
              
              <div className="space-y-6">
                <div className="p-4 border border-border rounded-lg">
                  <h3 className="text-body-2 font-semibold mb-3">Stack2 (Vertical)</h3>
                  <Stack2 spacing="sm" className="bg-muted p-4 rounded">
                    <div className="bg-card p-3 rounded text-center">Item 1</div>
                    <div className="bg-card p-3 rounded text-center">Item 2</div>
                    <div className="bg-card p-3 rounded text-center">Item 3</div>
                  </Stack2>
                </div>

                <div className="p-4 border border-border rounded-lg">
                  <h3 className="text-body-2 font-semibold mb-3">HStack2 (Horizontal)</h3>
                  <HStack2 spacing="sm" className="bg-muted p-4 rounded">
                    <div className="bg-card p-3 rounded text-center flex-1">Item 1</div>
                    <div className="bg-card p-3 rounded text-center flex-1">Item 2</div>
                    <div className="bg-card p-3 rounded text-center flex-1">Item 3</div>
                  </HStack2>
                </div>

                <div className="p-4 border border-border rounded-lg">
                  <h3 className="text-body-2 font-semibold mb-3">Container2 Sizes</h3>
                  <Stack2 spacing="sm">
                    <Container2 size="sm" className="bg-muted p-2 rounded">
                      <div className="text-center text-caption-2">Small Container (max-w-2xl)</div>
                    </Container2>
                    <Container2 size="md" className="bg-muted p-2 rounded">
                      <div className="text-center text-caption-2">Medium Container (max-w-4xl)</div>
                    </Container2>
                    <Container2 size="lg" className="bg-muted p-2 rounded">
                      <div className="text-center text-caption-2">Large Container (max-w-6xl)</div>
                    </Container2>
                  </Stack2>
                </div>
              </div>
            </Stack2>
          </Container2>
        </Section2>

        {/* Typography Demonstration */}
        <Section2 spacing="md">
          <Container2>
            <Stack2 spacing="lg">
              <h2 className="text-subheadline-2">Typography System</h2>
              
              <Stack2 spacing="md" className="p-6 border border-border rounded-lg">
                <h1 className="text-headline-2">Headline Typography</h1>
                <h2 className="text-subheadline-2">Subheadline Typography</h2>
                <p className="text-body-2">Body text that provides comfortable reading experience with proper line height and color contrast using semantic tokens.</p>
                <p className="text-caption-2">Caption text for smaller details and secondary information.</p>
              </Stack2>
            </Stack2>
          </Container2>
        </Section2>

        {/* Color Tokens Demo */}
        <Section2 variant="muted" spacing="md">
          <Container2>
            <Stack2 spacing="lg">
              <h2 className="text-subheadline-2">Semantic Color Tokens</h2>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-primary text-primary-foreground p-4 rounded-lg text-center">
                  <div className="font-semibold">Primary</div>
                  <div className="text-sm opacity-90">--primary</div>
                </div>
                <div className="bg-secondary text-secondary-foreground p-4 rounded-lg text-center">
                  <div className="font-semibold">Secondary</div>
                  <div className="text-sm opacity-90">--secondary</div>
                </div>
                <div className="bg-muted text-muted-foreground p-4 rounded-lg text-center">
                  <div className="font-semibold">Muted</div>
                  <div className="text-sm opacity-90">--muted</div>
                </div>
                <div className="bg-accent text-accent-foreground p-4 rounded-lg text-center">
                  <div className="font-semibold">Accent</div>
                  <div className="text-sm opacity-90">--accent</div>
                </div>
              </div>
            </Stack2>
          </Container2>
        </Section2>

        {/* ProductCard2 Component */}
        <Section2 spacing="md">
          <Container2>
            <Stack2 spacing="lg">
              <div>
                <h2 className="text-subheadline-2 mb-4">ProductCard2 Component</h2>
                <Card2>
                  <CardContent2>
                    <p className="text-body-2 text-muted-foreground mb-4">
                      The ProductCard2 component includes:
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>✅ CVA-based variant system (default, elevated, outlined, minimal)</li>
                      <li>✅ Semantic token-based styling throughout</li>
                      <li>✅ Flexible image aspect ratios and placeholder support</li>
                      <li>✅ Configurable CTA buttons with multiple actions</li>
                      <li>✅ Benefits highlighting with variant styling</li>
                      <li>✅ Features list with success indicators</li>
                      <li>✅ Category badges with theme variants</li>
                      <li>✅ SDS/TDS quick access integration</li>
                      <li>✅ External link handling</li>
                      <li>✅ Hover states and smooth transitions</li>
                      <li>✅ ProductGrid2 wrapper for consistent layouts</li>
                    </ul>
                  </CardContent2>
                </Card2>
              </div>
              
              {/* ProductCard2 Examples */}
              <div>
                <h3 className="text-body-1 font-semibold mb-4">Product Examples</h3>
                <ProductGrid2 columns={3} gap="md">
                  <ProductCard2
                    name="Cure & Seal Concentrate"
                    category="Curing Compounds"
                    description="Single-step curing and sealing for new concrete"
                    benefits="Reduces cracking, improves durability"
                    features={[
                      "DOT approved",
                      "VOC compliant", 
                      "Ready-to-use"
                    ]}
                    primaryCTA={{
                      label: "View Product",
                      variant: "default"
                    }}
                    categoryVariant="primary"
                    showPlaceholder={true}
                  />
                  
                  <ProductCard2
                    name="SpecRepair RS"
                    category="Structural Repair"
                    description="High-strength rapid-set repair mortar"
                    benefits="Fast-setting, structural grade"
                    features={[
                      "4-hour traffic ready",
                      "5000+ PSI strength",
                      "Polymer modified"
                    ]}
                    primaryCTA={{
                      label: "Get Started",
                      variant: "spec-orange"
                    }}
                    categoryVariant="spec-orange"
                    benefitsVariant="spec-orange"
                    variant="elevated"
                  />
                  
                  <ProductCard2
                    name="SpecEpoxy 300"
                    category="Protective Coatings"
                    description="Industrial-grade floor coating system"
                    benefits="Chemical resistant, long-lasting"
                    features={[
                      "Heavy-duty traffic",
                      "Chemical resistant",
                      "Easy application"
                    ]}
                    primaryCTA={{
                      label: "Learn More",
                      variant: "outline"
                    }}
                    variant="outlined"
                    benefitsVariant="success"
                  />
                </ProductGrid2>
              </div>
              
              {/* ProductCard2 Variants */}
              <div>
                <h3 className="text-body-1 font-semibold mb-4">Card Variants</h3>
                <ProductGrid2 columns={4} gap="md">
                  <ProductCard2
                    name="Default Variant"
                    description="Standard product card style"
                    variant="default"
                    showCategory={false}
                  />
                  <ProductCard2
                    name="Elevated Variant" 
                    description="Enhanced shadow styling"
                    variant="elevated"
                    showCategory={false}
                  />
                  <ProductCard2
                    name="Outlined Variant"
                    description="Border-focused design" 
                    variant="outlined"
                    showCategory={false}
                  />
                  <ProductCard2
                    name="Minimal Variant"
                    description="Clean, subtle styling"
                    variant="minimal"
                    showCategory={false}
                  />
                </ProductGrid2>
              </div>
            </Stack2>
          </Container2>
        </Section2>

        {/* SDSTable2 Component */}
        <Section2 spacing="md">
          <Container2>
            <Stack2 spacing="lg">
              <div>
                <h2 className="text-subheadline-2 mb-4">SDSTable2 Component</h2>
                <Card2>
                  <CardContent2>
                    <p className="text-body-2 text-muted-foreground mb-4">
                      The SDSTable2 component includes:
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>✅ CVA-based variant system (default, muted, card)</li>
                      <li>✅ Semantic token integration for all styling</li>
                      <li>✅ Real-time search and filtering functionality</li>
                      <li>✅ Sortable columns with visual indicators</li>
                      <li>✅ Document type badges with themed variants</li>
                      <li>✅ "Latest" version badge system</li>
                      <li>✅ Region and type dropdown filters</li>
                      <li>✅ Download action handling</li>
                      <li>✅ Empty state with helpful messaging</li>
                      <li>✅ Responsive table layout</li>
                      <li>✅ Icon integration for visual context</li>
                      <li>✅ Configurable controls layout</li>
                    </ul>
                    
                    <div className="mt-6 pt-4 border-t border-border">
                      <h4 className="font-medium text-sm mb-3">SDSTable2 Features:</h4>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <strong>Document Types:</strong> SDS, TDS, PDS with color coding
                        </div>
                        <div>
                          <strong>Sorting:</strong> By name, type, region, version, date
                        </div>
                        <div>
                          <strong>Filters:</strong> Region and document type dropdowns
                        </div>
                        <div>
                          <strong>Layouts:</strong> Horizontal, vertical, compact controls
                        </div>
                      </div>
                    </div>
                  </CardContent2>
                </Card2>
              </div>
              
              {/* SDSTable2 Demo */}
              <div>
                <h3 className="text-body-1 font-semibold mb-4">Full SDS Table</h3>
                <SDSTable2 
                  showHeader={false}
                  onDownload={(doc) => {
                    console.log('Downloading:', doc.productName, doc.type);
                    // In real app, this would trigger download
                  }}
                />
              </div>
              
              {/* Compact Variant */}
              <div>
                <h3 className="text-body-1 font-semibold mb-4">Compact Layout</h3>
                <SDSTable2
                  variant="muted"
                  size="sm"
                  controlsLayout="compact"
                  showHeader={false}
                  badgeSize="sm"
                  documents={[
                    {
                      id: "sample-1",
                      productName: "Sample Product A",
                      type: "SDS",
                      region: "US",
                      version: "1.0",
                      date: "2024-08-15",
                      isLatest: true,
                      downloadUrl: "#",
                    },
                    {
                      id: "sample-2", 
                      productName: "Sample Product B",
                      type: "TDS",
                      region: "CA",
                      version: "2.1",
                      date: "2024-07-20",
                      isLatest: false,
                      downloadUrl: "#",
                    }
                  ]}
                />
              </div>
            </Stack2>
          </Container2>
        </Section2>

        {/* CaseStudyCard2 Component */}
        <Section2 spacing="md">
          <Container2>
            <Stack2 spacing="lg">
              <div>
                <h2 className="text-subheadline-2 mb-4">CaseStudyCard2 Component</h2>
                <Card2>
                  <CardContent2>
                    <p className="text-body-2 text-muted-foreground mb-4">
                      The CaseStudyCard2 component includes:
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>✅ CVA-based variant system (default, minimal, elevated, outlined)</li>
                      <li>✅ Flexible layout options (horizontal, vertical, compact)</li>
                      <li>✅ Semantic token integration for all styling</li>
                      <li>✅ Visual hierarchy with Challenge/Solution/Results structure</li>
                      <li>✅ Metrics display with configurable variants</li>
                      <li>✅ PDF download integration with custom callbacks</li>
                      <li>✅ Market badges with themed variants</li>
                      <li>✅ Icon integration for visual context</li>
                      <li>✅ Image placeholders with branded styling</li>
                      <li>✅ CaseStudyGrid2 wrapper for consistent layouts</li>
                      <li>✅ Multiple action support (download, view more)</li>
                    </ul>
                  </CardContent2>
                </Card2>
              </div>
              
              {/* CaseStudyCard2 Examples */}
              <div>
                <h3 className="text-body-1 font-semibold mb-4">Case Study Examples</h3>
                <CaseStudyGrid2 columns={1} gap="lg" layout="horizontal">
                  <CaseStudyCard2
                    title="I-95 Bridge Deck Repair"
                    market="DOT/Infrastructure"
                    challenge="24-hour traffic reopening requirement for critical interstate bridge repair"
                    solution="SpecRepair RS rapid-set mortar system with polymer modification"
                    results="Traffic reopened in 18 hours, 50% time savings over conventional methods"
                    metrics={{
                      timeToTraffic: "18 hrs",
                      strengthGain: "4,500 PSI",
                      coverage: "2,400 sq ft"
                    }}
                    marketVariant="primary"
                    metricVariant="primary"
                    downloadUrl="#"
                    onDownload={() => console.log('Downloading I-95 case study')}
                  />
                  
                  <CaseStudyCard2
                    title="Distribution Center Floor"
                    market="Commercial/Industrial"
                    challenge="High forklift traffic and chemical exposure in 24/7 operations"
                    solution="SpecEpoxy 300 broadcast system with aggregate broadcast"
                    results="Zero maintenance issues after 3 years of continuous heavy use"
                    metrics={{
                      coverage: "75,000 sq ft",
                      downtime: "48 hrs",
                      durability: "10+ years"
                    }}
                    variant="elevated"
                    marketVariant="spec-orange"
                    metricVariant="spec-orange"
                    downloadUrl="#"
                    viewMoreUrl="#"
                  />
                </CaseStudyGrid2>
              </div>
              
              {/* Card Variants */}
              <div>
                <h3 className="text-body-1 font-semibold mb-4">Layout & Style Variants</h3>
                <CaseStudyGrid2 columns={2} gap="md" layout="vertical">
                  <CaseStudyCard2
                    title="Minimal Variant"
                    market="Sample Market"
                    challenge="Sample challenge description"
                    solution="Sample SpecChem solution"
                    results="Sample positive results"
                    variant="minimal"
                    layout="vertical"
                    showPlaceholder={false}
                    showMetrics={false}
                  />
                  <CaseStudyCard2
                    title="Outlined Variant"
                    market="Sample Market"
                    challenge="Sample challenge description"
                    solution="Sample SpecChem solution"
                    results="Sample positive results"
                    metrics={{ metric1: "Value 1", metric2: "Value 2" }}
                    variant="outlined"
                    layout="vertical"
                    marketVariant="success"
                    metricVariant="success"
                    showPlaceholder={false}
                  />
                </CaseStudyGrid2>
              </div>
            </Stack2>
          </Container2>
        </Section2>

        {/* Footer2 Component */}
        <Section2 spacing="md">
          <Container2>
            <Stack2 spacing="lg">
              <div>
                <h2 className="text-subheadline-2 mb-4">Footer2 Component</h2>
                <Card2>
                  <CardContent2>
                    <p className="text-body-2 text-muted-foreground mb-4">
                      The Footer2 component includes:
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>✅ CVA-based variant system (default, dark, primary, muted)</li>
                      <li>✅ Semantic token-based styling for all colors and spacing</li>
                      <li>✅ Configurable company information and contact details</li>
                      <li>✅ Flexible section layouts with width variants</li>
                      <li>✅ Icon integration for contact information</li>
                      <li>✅ Responsive grid layout</li>
                      <li>✅ Bottom links and copyright customization</li>
                      <li>✅ External link handling with proper attributes</li>
                      <li>✅ Focus ring accessibility patterns</li>
                      <li>✅ Optional separator with theme-aware styling</li>
                    </ul>
                    
                    <div className="mt-6 pt-4 border-t border-border">
                      <h4 className="font-medium text-sm mb-3">Available Footer2 Variants:</h4>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <strong>Variants:</strong> default, dark, primary, muted
                        </div>
                        <div>
                          <strong>Spacing:</strong> sm, md, lg, xl
                        </div>
                        <div>
                          <strong>Link Styles:</strong> default, light, primary, accent
                        </div>
                        <div>
                          <strong>Section Widths:</strong> narrow, medium, wide
                        </div>
                      </div>
                    </div>
                  </CardContent2>
                </Card2>
              </div>
            </Stack2>
          </Container2>
        </Section2>

        {/* Footer2 Demo */}
        <Footer2 />

        {/* Footer2 Variants */}
        <Section2 variant="muted" spacing="lg">
          <Container2>
            <Stack2 spacing="lg">
              <div>
                <h2 className="text-subheadline-2 mb-4">Footer2 Variants</h2>
              </div>
              
              {/* Primary Variant */}
              <Footer2 
                variant="primary"
                spacing="sm"
                companyName="SpecChem"
                companyDescription="Primary variant footer with brand colors."
                contactInfo={{
                  address: ['Sample Address'],
                  phone: '1-800-SAMPLE',
                }}
                sections={[
                  {
                    title: "Sample Section",
                    links: [
                      { label: "Sample Link 1", href: "#" },
                      { label: "Sample Link 2", href: "#" },
                    ]
                  }
                ]}
                linkVariant="primary"
                showSeparator={false}
              />
              
              {/* Muted Variant */}
              <Footer2 
                variant="muted"
                spacing="sm"
                companyName="SpecChem"
                companyDescription="Muted variant footer with subtle colors."
                contactInfo={{
                  address: ['Sample Address'],
                  phone: '1-800-SAMPLE',
                }}
                sections={[
                  {
                    title: "Sample Section",
                    links: [
                      { label: "Sample Link 1", href: "#" },
                      { label: "Sample Link 2", href: "#" },
                    ]
                  }
                ]}
                linkVariant="default"
                showSeparator={false}
              />
            </Stack2>
          </Container2>
        </Section2>

        {/* Phase 4: Dark-Aware Imagery Demo */}
        <Section2 className="py-16 bg-surface-muted">
          <Container2>
            <Stack2 spacing="xl">
              <div className="text-center space-y-4">
                <h2 className="text-3xl font-bold text-content-primary">Phase 4: Dark-Aware Imagery</h2>
                <p className="text-content-secondary max-w-2xl mx-auto">
                  Comprehensive imagery system with dark mode support, WebP optimization, and specialized components.
                </p>
              </div>

              {/* Logo Variants */}
              <Card2>
                <CardHeader2>
                  <CardTitle2>Logo Component Variants</CardTitle2>
                  <CardDescription2>Logos with automatic dark/light switching</CardDescription2>
                </CardHeader2>
                <CardContent2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center">
                    <div className="text-center space-y-2">
                      <Logo size="sm" alt="SpecChem Logo Small" />
                      <p className="text-sm text-content-subtle">Small</p>
                    </div>
                    <div className="text-center space-y-2">
                      <Logo size="md" alt="SpecChem Logo Medium" />
                      <p className="text-sm text-content-subtle">Medium</p>
                    </div>
                    <div className="text-center space-y-2">
                      <Logo size="lg" alt="SpecChem Logo Large" />
                      <p className="text-sm text-content-subtle">Large</p>
                    </div>
                    <div className="text-center space-y-2">
                      <Logo size="xl" alt="SpecChem Logo Extra Large" />
                      <p className="text-sm text-content-subtle">Extra Large</p>
                    </div>
                  </div>
                </CardContent2>
              </Card2>

              {/* Optimized Image Variants */}
              <Card2>
                <CardHeader2>
                  <CardTitle2>Optimized Image Components</CardTitle2>
                  <CardDescription2>Specialized image components for different use cases</CardDescription2>
                </CardHeader2>
                <CardContent2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Note: Using placeholder images since we don't have actual images */}
                    <div className="text-center space-y-2">
                      <div className="w-full h-32 bg-surface-muted rounded-lg flex items-center justify-center">
                        <span className="text-content-subtle">Hero Image Placeholder</span>
                      </div>
                      <p className="text-sm text-content-subtle">HeroImage with overlay</p>
                    </div>
                    <div className="text-center space-y-2">
                      <div className="w-full h-32 bg-surface-muted rounded-lg flex items-center justify-center">
                        <span className="text-content-subtle">Card Image Placeholder</span>
                      </div>
                      <p className="text-sm text-content-subtle">CardImage with hover effects</p>
                    </div>
                    <div className="text-center space-y-2">
                      <div className="w-20 h-20 bg-surface-muted rounded-full flex items-center justify-center mx-auto">
                        <span className="text-xs text-content-subtle">Avatar</span>
                      </div>
                      <p className="text-sm text-content-subtle">AvatarImage (circular)</p>
                    </div>
                  </div>
                </CardContent2>
              </Card2>
            </Stack2>
          </Container2>
        </Section2>

        {/* Phase 4: Unified Icon System Demo */}
        <Section2 className="py-16">
          <Container2>
            <Stack2 spacing="xl">
              <div className="text-center space-y-4">
                <h2 className="text-3xl font-bold text-content-primary">Unified Icon System</h2>
                <p className="text-content-secondary max-w-2xl mx-auto">
                  Consistent icon components with semantic tokens and interactive states.
                </p>
              </div>

              {/* Icon Sizes */}
              <Card2>
                <CardHeader2>
                  <CardTitle2>Icon Sizes</CardTitle2>
                  <CardDescription2>Semantic sizing from xs to 2xl</CardDescription2>
                </CardHeader2>
                <CardContent2>
                  <div className="flex items-center gap-8">
                    <div className="text-center space-y-2">
                      <Icon icon={Icons.star} size="xs" />
                      <p className="text-xs text-content-subtle">XS</p>
                    </div>
                    <div className="text-center space-y-2">
                      <Icon icon={Icons.star} size="sm" />
                      <p className="text-xs text-content-subtle">SM</p>
                    </div>
                    <div className="text-center space-y-2">
                      <Icon icon={Icons.star} size="md" />
                      <p className="text-xs text-content-subtle">MD</p>
                    </div>
                    <div className="text-center space-y-2">
                      <Icon icon={Icons.star} size="lg" />
                      <p className="text-xs text-content-subtle">LG</p>
                    </div>
                    <div className="text-center space-y-2">
                      <Icon icon={Icons.star} size="xl" />
                      <p className="text-xs text-content-subtle">XL</p>
                    </div>
                    <div className="text-center space-y-2">
                      <Icon icon={Icons.star} size="2xl" />
                      <p className="text-xs text-content-subtle">2XL</p>
                    </div>
                  </div>
                </CardContent2>
              </Card2>

              {/* Icon Variants */}
              <Card2>
                <CardHeader2>
                  <CardTitle2>Icon Color Variants</CardTitle2>
                  <CardDescription2>Semantic color system using design tokens</CardDescription2>
                </CardHeader2>
                <CardContent2>
                  <div className="grid grid-cols-3 md:grid-cols-5 gap-6">
                    <div className="text-center space-y-2">
                      <Icon icon={Icons.checkCircle} variant="default" size="lg" />
                      <p className="text-sm text-content-subtle">Default</p>
                    </div>
                    <div className="text-center space-y-2">
                      <Icon icon={Icons.star} variant="accent" size="lg" />
                      <p className="text-sm text-content-subtle">Accent</p>
                    </div>
                    <div className="text-center space-y-2">
                      <Icon icon={Icons.checkCircle} variant="success" size="lg" />
                      <p className="text-sm text-content-subtle">Success</p>
                    </div>
                    <div className="text-center space-y-2">
                      <Icon icon={Icons.alertTriangle} variant="warning" size="lg" />
                      <p className="text-sm text-content-subtle">Warning</p>
                    </div>
                    <div className="text-center space-y-2">
                      <Icon icon={Icons.alertCircle} variant="error" size="lg" />
                      <p className="text-sm text-content-subtle">Error</p>
                    </div>
                  </div>
                </CardContent2>
              </Card2>

              {/* Status Icons */}
              <Card2>
                <CardHeader2>
                  <CardTitle2>Status Icon Components</CardTitle2>
                  <CardDescription2>Pre-configured status indicators</CardDescription2>
                </CardHeader2>
                <CardContent2>
                  <div className="flex items-center gap-8">
                    <div className="text-center space-y-2">
                      <StatusIcon status="success" size="lg" />
                      <p className="text-sm text-content-subtle">Success</p>
                    </div>
                    <div className="text-center space-y-2">
                      <StatusIcon status="warning" size="lg" />
                      <p className="text-sm text-content-subtle">Warning</p>
                    </div>
                    <div className="text-center space-y-2">
                      <StatusIcon status="error" size="lg" />
                      <p className="text-sm text-content-subtle">Error</p>
                    </div>
                    <div className="text-center space-y-2">
                      <StatusIcon status="info" size="lg" />
                      <p className="text-sm text-content-subtle">Info</p>
                    </div>
                  </div>
                </CardContent2>
              </Card2>

              {/* Interactive Icons */}
              <Card2>
                <CardHeader2>
                  <CardTitle2>Interactive Icons with Tooltips</CardTitle2>
                  <CardDescription2>Action icons with hover states and tooltips</CardDescription2>
                </CardHeader2>
                <CardContent2>
                  <div className="flex items-center gap-4">
                    <ActionIcon 
                      icon={Icons.download} 
                      size="lg" 
                      tooltip="Download file"
                      onClick={() => alert('Download clicked!')}
                    />
                    <ActionIcon 
                      icon={Icons.share} 
                      size="lg" 
                      tooltip="Share content"
                      onClick={() => alert('Share clicked!')}
                    />
                    <ActionIcon 
                      icon={Icons.heart} 
                      size="lg" 
                      tooltip="Add to favorites"
                      onClick={() => alert('Favorite clicked!')}
                    />
                    <ActionIcon 
                      icon={Icons.bookmark} 
                      size="lg" 
                      tooltip="Bookmark item"
                      onClick={() => alert('Bookmark clicked!')}
                    />
                  </div>
                </CardContent2>
              </Card2>
            </Stack2>
          </Container2>
        </Section2>

        {/* Phase 4: Data Visualization Demo */}
        <Section2 className="py-16 bg-surface-muted">
          <Container2>
            <Stack2 spacing="xl">
              <div className="text-center space-y-4">
                <h2 className="text-3xl font-bold text-content-primary">Data Visualization Components</h2>
                <p className="text-content-secondary max-w-2xl mx-auto">
                  Professional charts, metrics, and tables with semantic token integration.
                </p>
              </div>

              {/* Metrics Display */}
              <Card2>
                <CardHeader2>
                  <CardTitle2>Metric Components</CardTitle2>
                  <CardDescription2>Key performance indicators with change tracking</CardDescription2>
                </CardHeader2>
                <CardContent2>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <Metric
                      label="Total Projects"
                      value="1,247"
                      change={{ value: 12, period: "last month", type: "increase" }}
                      variant="accent"
                    />
                    <Metric
                      label="Active Customers"
                      value="892"
                      change={{ value: 8, period: "last quarter", type: "increase" }}
                      variant="success"
                    />
                    <Metric
                      label="Pending Reviews"
                      value="23"
                      change={{ value: 15, period: "last week", type: "decrease" }}
                      variant="warning"
                    />
                    <Metric
                      label="Revenue"
                      value="2.4M"
                      prefix="$"
                      change={{ value: 18, period: "YoY", type: "increase" }}
                      variant="success"
                      size="lg"
                    />
                  </div>
                </CardContent2>
              </Card2>

              {/* Progress Bars */}
              <Card2>
                <CardHeader2>
                  <CardTitle2>Progress Indicators</CardTitle2>
                  <CardDescription2>Progress bars with semantic coloring</CardDescription2>
                </CardHeader2>
                <CardContent2>
                  <Stack2 spacing="md">
                    <ProgressBar
                      value={85}
                      label="Project Completion"
                      variant="success"
                      showValue
                    />
                    <ProgressBar
                      value={60}
                      label="Quality Assurance"
                      variant="accent"
                      showValue
                    />
                    <ProgressBar
                      value={40}
                      label="Documentation"
                      variant="warning"
                      showValue
                    />
                    <ProgressBar
                      value={95}
                      label="Customer Satisfaction"
                      variant="success"
                      showValue
                      size="lg"
                    />
                  </Stack2>
                </CardContent2>
              </Card2>

              {/* Simple Bar Chart */}
              <Card2>
                <CardHeader2>
                  <CardTitle2>Simple Bar Chart</CardTitle2>
                  <CardDescription2>Clean data visualization with semantic colors</CardDescription2>
                </CardHeader2>
                <CardContent2>
                  <SimpleBarChart
                    data={[
                      { label: "Concrete Repair", value: 450 },
                      { label: "Joint Sealers", value: 320 },
                      { label: "Protective Coatings", value: 280 },
                      { label: "Waterproofing", value: 190 },
                      { label: "Specialty Products", value: 150 },
                    ]}
                    variant="colorful"
                    showValues
                  />
                </CardContent2>
              </Card2>

              {/* Data Table */}
              <Card2>
                <CardHeader2>
                  <CardTitle2>Data Table</CardTitle2>
                  <CardDescription2>Semantic table styling with proper typography</CardDescription2>
                </CardHeader2>
                <CardContent2>
                  <SimpleTable
                    columns={[
                      { key: 'product', label: 'Product', align: 'left' },
                      { key: 'category', label: 'Category', align: 'left' },
                      { key: 'sales', label: 'Sales', align: 'right' },
                      { key: 'growth', label: 'Growth', align: 'right' },
                    ]}
                    data={[
                      { product: 'SpecPatch Pro', category: 'Concrete Repair', sales: 45200, growth: '+12%' },
                      { product: 'FlexSeal Ultra', category: 'Joint Sealers', sales: 38900, growth: '+8%' },
                      { product: 'AquaBarrier', category: 'Waterproofing', sales: 31500, growth: '+15%' },
                      { product: 'DuraCrete Shield', category: 'Protective Coatings', sales: 28700, growth: '+3%' },
                    ]}
                    variant="striped"
                  />
                </CardContent2>
              </Card2>

              {/* Chart Container Demo */}
              <ChartContainer
                title="Monthly Performance"
                subtitle="Key metrics over the last 6 months"
                variant="elevated"
                size="lg"
                actions={
                  <div className="flex gap-2">
                    <Button2 variant="outline" size="sm">Export</Button2>
                    <Button2 variant="outline" size="sm">
                      <Icon icon={Icons.filter} size="sm" className="mr-1" />
                      Filter
                    </Button2>
                  </div>
                }
              >
                <div className="flex items-center justify-center h-full text-content-subtle">
                  <Stack2 align="center" spacing="md">
                    <Icon icon={Icons.trendingUp} size="2xl" variant="accent" />
                    <p>Chart visualization would go here</p>
                    <p className="text-sm">Integration with chart libraries like Chart.js, D3, or Recharts</p>
                  </Stack2>
                </div>
              </ChartContainer>
            </Stack2>
          </Container2>
        </Section2>
      </div>
  )
}
