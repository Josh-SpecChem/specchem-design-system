# SpecChem Homepage - React/Next.js Implementation

A modern, industrial-grade homepage built for SpecChem, a U.S. manufacturer of concrete construction chemicals. This implementation serves contractors, distributors, DOT officials, and specifiers with role-based content and tools.

## 🎯 Key Features

- **Role-Based UX**: Tailored content paths for Contractors, Distributors, Specifiers, and DOT officials
- **Industrial-Modern Design**: Professional aesthetic with neutral base, strong grid, generous white space
- **Accessibility First**: WCAG 2.2 AA compliant with keyboard navigation and focus management
- **Performance Optimized**: Core Web Vitals focused, responsive images, lightweight interactions
- **Mobile-First**: Responsive design from 320px to 1440px+ with touch-friendly interfaces

## 🏗️ Architecture

### Technology Stack
- **Framework**: Next.js 15 with App Router and TypeScript
- **Styling**: Tailwind CSS with custom design tokens
- **Components**: shadcn/ui component library
- **Icons**: Lucide React
- **Fonts**: Geist Sans & Mono

### Design System
- **Colors**: SpecChem Blue primary, industrial grays, strategic orange accents
- **Typography**: Hierarchical scale with industrial-modern feel
- **Motion**: Subtle 200ms transitions with `prefers-reduced-motion` support
- **Layout**: 12-column grid system with consistent spacing

## � Page Sections

### 1. Global Header / Mega-Nav
- Sticky navigation with scroll-responsive behavior
- Keyboard-navigable mega-menu
- Mobile-responsive with sheet overlay
- Role-based navigation groups

### 2. Hero Section
- Value proposition with clear audience targeting
- Primary CTAs: Browse Products, Find SDS/TDS
- Secondary CTA: Specifier Portal
- Trust indicators with key metrics

### 3. Trust / KPI Strip
- 5 key performance indicators
- High contrast, accessible design
- U.S. manufacturing emphasis

### 4. Product Entry
- Featured product grid with filtering
- Category-based organization
- Quick access to datasheets and product details
- Job-ready positioning

### 5. Application Center Teaser
- Step-by-step application guidance preview
- Coverage rates and timing information
- Troubleshooting highlight

### 6. Specifier/DOT Quick-Start Panel
- 3-column resource layout
- CSI specifications, compliance tools, document bundles
- Immediate credibility for technical users

### 7. SDS/TDS Fast-Find
- Smart search with product/region filters
- Sortable results table with version tracking
- Latest document badges
- One-click download functionality

### 8. Case Studies Carousel
- Real project outcomes with metrics
- Interactive carousel with navigation
- Market-specific examples
- PDF download links

### 9. Call-to-Action Band
- Two-lane approach: Expert consultation vs. Documentation
- Anonymous-first, optional email capture
- High-contrast design on primary brand color

### 10. Global Footer
- Comprehensive site navigation
- Company information and contact details
- Product and resource organization

## 🔧 Development

### Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Available Scripts

- `npm run dev` - Development server with Turbopack
- `npm run build` - Production build
- `npm run start` - Production server
- `npm run lint` - ESLint code quality check

### Adding Components

This project uses shadcn/ui. To add new components:

```bash
npx shadcn@latest add [component-name]
```

### Project Structure

```
src/
├── app/              # Next.js App Router
│   ├── globals.css   # Global styles and design tokens
│   └── page.tsx      # Homepage implementation
├── components/       # React components
│   ├── ui/          # shadcn/ui components
│   ├── Header.tsx   # Global navigation
│   ├── Hero.tsx     # Hero section
│   ├── KPIStrip.tsx # Trust indicators
│   ├── ProductEntry.tsx        # Product grid
│   ├── ApplicationCenter.tsx   # Application guidance
│   ├── SpecifierPanel.tsx      # Specifier resources
│   ├── SDSFastFind.tsx         # Document search
│   ├── CaseStudies.tsx         # Project examples
│   ├── CTABand.tsx            # Final call-to-action
│   └── Footer.tsx             # Global footer
└── lib/
    ├── fixtures.ts   # Sample data and content
    └── utils.ts      # Utility functions
```

## 📊 Content Model

### Fixture Data Structure

The `src/lib/fixtures.ts` file contains realistic sample data for:

- **KPI Data**: Company metrics and trust indicators
- **Featured Products**: Product cards with categories and CTAs
- **Case Studies**: Project examples with metrics and outcomes
- **SDS/TDS Data**: Document library with versioning
- **Training Events**: SpecMasters program content
- **Resource Content**: Tools, guides, and documentation
- **Territory Reps**: Sales representative information
- **Navigation Structure**: Menu organization and mega-menu content

### Content Guidelines

- **Voice**: Authoritative yet approachable, field-focused
- **Audience Adaptation**: Content adjusts by user role
- **CTA Strategy**: Primary focus on product discovery and documentation
- **Trust Signals**: Emphasis on U.S. manufacturing, experience, compliance

## 🎨 Design Tokens

### Colors
```css
--primary: oklch(0.35 0.15 240)        /* SpecChem Blue */
--spec-orange: oklch(0.65 0.25 50)     /* Accent orange */
--spec-gray-900: oklch(0.15 0 0)       /* Headlines */
--spec-gray-800: oklch(0.25 0 0)       /* Body text */
--spec-gray-600: oklch(0.45 0 0)       /* Secondary text */
```

### Typography Classes
```css
.text-headline    /* 4xl-6xl, bold, tight tracking */
.text-subheadline /* xl-2xl, medium, relaxed */
.text-body        /* base, relaxed leading */
.text-caption     /* sm, medium weight */
```

### Motion
```css
.transition-smooth /* 200ms cubic-bezier easing */
.focus-ring       /* Accessible focus indicators */
```

## ♿ Accessibility Features

- **Keyboard Navigation**: Full keyboard support for all interactive elements
- **Focus Management**: Visible focus indicators with high contrast
- **Screen Reader Support**: Semantic HTML and ARIA labels
- **Color Contrast**: WCAG 2.2 AA compliant color combinations
- **Motion Preferences**: Respects `prefers-reduced-motion`
- **Touch Targets**: Minimum 44px touch targets on mobile

## 📈 Performance Considerations

- **Core Web Vitals**: Optimized for LCP, CLS, and TBT
- **Image Optimization**: Next.js automatic image optimization
- **Code Splitting**: Automatic component-level code splitting
- **Lazy Loading**: Deferred loading for below-fold content
- **Bundle Size**: Minimal external dependencies

## 🔍 SEO & Analytics

### Structured Data
- Organization schema for company information
- Product schema for featured products
- Article schema for case studies and resources

### Analytics Events
- Hero CTA clicks (Browse Products, Find SDS/TDS, Specifier Portal)
- Product card interactions
- SDS/TDS downloads
- Case study PDF downloads
- Contact form submissions

## 🚀 Deployment

This application is optimized for deployment on:
- **Vercel** (recommended for Next.js)
- **Netlify** 
- **AWS Amplify**
- **Docker containers**

### Environment Variables

Create a `.env.local` file for local development:

```bash
# Analytics
NEXT_PUBLIC_GA_ID=your-google-analytics-id

# API endpoints (when backend is connected)
NEXT_PUBLIC_API_URL=your-api-endpoint
```

## 🔄 Future Enhancements

### Phase 1 (Current)
- ✅ Static homepage with realistic fixtures
- ✅ Responsive design and accessibility
- ✅ Component-based architecture

### Phase 2 (Planned)
- [ ] Dynamic content management
- [ ] User authentication for Specifier Portal
- [ ] Real-time inventory integration
- [ ] Advanced search functionality

### Phase 3 (Future)
- [ ] Personalization based on user role
- [ ] Multilingual support
- [ ] Advanced analytics dashboard
- [ ] AI-powered product recommendations

## 📞 Support

For technical questions about this implementation:
- **Architecture**: Review component structure in `src/components/`
- **Content**: Update fixtures in `src/lib/fixtures.ts`
- **Styling**: Modify design tokens in `src/app/globals.css`
- **Functionality**: Extend component logic as needed

## 📄 License

This is a proprietary implementation for SpecChem. Unauthorized reproduction or distribution is prohibited.
