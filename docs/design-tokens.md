# SpecChem Design Tokens

This document outlines the semantic design token system for consistent theming across the SpecChem application.

## 🎯 Token Philosophy

Our design tokens follow a **semantic approach** where tokens represent **meaning and purpose** rather than specific visual properties. This allows for consistent theming, easier maintenance, and automatic dark mode support.

## 📚 Token Categories

### 1. Surface Tokens
Used for backgrounds and container elements.

```css
/* Light Theme */
--surface-primary: 0 0% 100%;     /* Main page background */
--surface-secondary: 0 0% 98%;    /* Card backgrounds */
--surface-tertiary: 0 0% 95%;     /* Section backgrounds */
--surface-quaternary: 0 0% 92%;   /* Subtle dividers */

/* Dark Theme - Automatically switches */
--surface-primary: 0 0% 9%;       /* Dark page background */
--surface-secondary: 0 0% 12%;    /* Dark card backgrounds */
--surface-tertiary: 0 0% 16%;     /* Dark section backgrounds */
--surface-quaternary: 0 0% 20%;   /* Dark dividers */
```

**Usage in Components:**
```tsx
// ❌ Old hardcoded approach
className="bg-white dark:bg-gray-900"

// ✅ New semantic approach
className="bg-surface-primary"
```

### 2. Text Tokens
For all text content with appropriate hierarchy.

```css
--text-headline: /* Headlines and titles */
--text-body: /* Body text and paragraphs */  
--text-caption: /* Captions and metadata */
--text-inverse: /* Light text on dark backgrounds */
--text-disabled: /* Disabled text states */
```

**Usage Examples:**
```tsx
// Headlines
<h1 className="text-text-headline">Page Title</h1>

// Body text  
<p className="text-text-body">Main content paragraph</p>

// Captions
<span className="text-text-caption">Last updated: Jan 2025</span>
```

### 3. Interactive Tokens
For hover, focus, and active states.

```css
--interactive-hover: /* Hover backgrounds */
--interactive-focus: /* Focus ring colors */
--interactive-active: /* Active/pressed states */
--interactive-disabled: /* Disabled element backgrounds */
```

**Usage Examples:**
```tsx
// ❌ Old approach
className="hover:bg-gray-100 dark:hover:bg-gray-800 focus:ring-blue-500"

// ✅ New approach  
className="hover:bg-interactive-hover focus:ring-interactive-focus"
```

### 4. Status Tokens
For success, warning, error, and info states.

```css
--status-success: /* Success text color */
--status-success-bg: /* Success background */
--status-warning: /* Warning text color */
--status-warning-bg: /* Warning background */
--status-error: /* Error text color */
--status-error-bg: /* Error background */
--status-info: /* Info text color */
--status-info-bg: /* Info background */
```

**Usage Examples:**
```tsx
// Success message
<div className="status-success rounded-lg p-4">
  Operation completed successfully!
</div>

// Error message
<div className="status-error rounded-lg p-4">
  Something went wrong.
</div>
```

### 5. Brand Tokens
SpecChem-specific brand colors.

```css
--spec-blue: /* Primary SpecChem blue */
--spec-orange: /* SpecChem orange accent */
```

**Usage Examples:**
```tsx
// Brand elements
<div className="bg-spec-blue text-white">SpecChem</div>
<span className="text-spec-orange">Accent text</span>
```

## 🎨 Implementation Guide

### Step 1: Replace Hardcoded Colors
```tsx
// ❌ Before
const Card = () => (
  <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
    <h3 className="text-gray-900 dark:text-white">Title</h3>
    <p className="text-gray-600 dark:text-gray-300">Description</p>
  </div>
);

// ✅ After  
const Card = () => (
  <div className="bg-surface-secondary border border-border">
    <h3 className="text-text-headline">Title</h3>
    <p className="text-text-body">Description</p>
  </div>
);
```

### Step 2: Use Semantic Classes
```tsx
// Typography
<h1 className="text-headline">/* Uses --text-headline token */</h1>
<p className="text-body">/* Uses --text-body token */</p>
<span className="text-caption">/* Uses --text-caption token */</span>

// Surfaces  
<div className="surface-primary">/* Main background */</div>
<div className="surface-secondary">/* Card background */</div>
<div className="surface-tertiary">/* Section background */</div>

// Interactive states
<button className="interactive-hover focus-ring">
  Button with semantic interactions
</button>

// Status indicators
<div className="status-success">Success message</div>
<div className="status-error">Error message</div>
```

### Step 3: Leverage Automatic Dark Mode
With semantic tokens, dark mode happens automatically:

```tsx
// This component works in both light and dark mode automatically
const Component = () => (
  <div className="bg-surface-primary text-text-body border border-border">
    <h2 className="text-text-headline">Automatic Dark Mode</h2>
    <p className="text-text-caption">No manual dark: classes needed</p>
    <button className="bg-primary text-primary-foreground hover:bg-interactive-hover">
      Action Button
    </button>
  </div>
);
```

## 🔧 Migration Strategy

### Phase 1: High-Priority Components
1. **Header.tsx** - Navigation elements
2. **Hero.tsx** - Landing page sections  
3. **Footer.tsx** - Site footer
4. **Card components** - Product/case study cards
5. **Form elements** - Inputs, buttons, selects

### Phase 2: Content Components
6. All remaining page components
7. Layout utilities
8. Modal and overlay components

### Phase 3: Cleanup
9. Remove hardcoded theme utilities
10. Update component variants  
11. Add linting rules to prevent regression

## 🎯 Benefits

### Developer Experience
- **Consistent theming** across all components
- **Automatic dark mode** without conditional logic
- **Type-safe tokens** with IntelliSense support
- **Easier maintenance** through single source of truth

### Performance
- **Smaller bundle size** through reduced duplicate classes
- **Better caching** with consistent class names
- **Faster runtime theming** via CSS variables

### Design System
- **Scalable token system** that grows with the product
- **Design-developer alignment** through semantic naming
- **Future-proof architecture** aligned with design token standards

## 📖 Reference

### Quick Token Reference
```tsx
// Backgrounds
bg-surface-primary      // Main page background
bg-surface-secondary    // Cards, panels  
bg-surface-tertiary     // Sections, groups
bg-surface-quaternary   // Subtle dividers

// Text
text-text-headline      // Page titles, headings
text-text-body          // Paragraphs, main content
text-text-caption       // Meta info, timestamps  
text-text-inverse       // Light text on dark
text-text-disabled      // Disabled text

// Interactive
hover:bg-interactive-hover    // Hover backgrounds
focus:ring-interactive-focus  // Focus rings
active:bg-interactive-active  // Pressed states

// Status
status-success          // Success messages
status-warning          // Warning alerts
status-error           // Error messages  
status-info            // Info notices

// Brand
text-spec-blue         // SpecChem brand blue
text-spec-orange       // SpecChem accent orange
bg-spec-blue          // Brand backgrounds
bg-spec-orange        // Accent backgrounds
```

### CSS Variable Access
You can also use CSS variables directly when needed:

```css
.custom-component {
  background-color: hsl(var(--surface-primary));
  color: hsl(var(--text-body));
  border: 1px solid hsl(var(--border));
}
```

---

*This design token system ensures consistent, maintainable, and accessible theming across the entire SpecChem application.*
