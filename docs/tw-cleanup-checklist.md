# Tailwind + Dark Mode Cleanup Checklist

## 🎯 Objectives
- Establish centralized, token-driven theming system (light/dark)
- Remove ad-hoc per-element styling with semantic Tailwind design tokens
- Align with Tailwind + shadcn/ui best practices
- Non-destructive implementation (side-by-side, migratable, documented)

## 🛡️ Guardrails
- ✅ Created branch: `chore/tw-cleanup-darkmode`
- ✅ Non-destructive approach: create new files alongside existing ones
- ✅ Mark old usage sites with `// TODO(tw-cleanup): migrate to semantic tokens`

---

## 📋 Implementation Checklist

### 1️⃣ Project Scan & Report (Discovery Phase) ✅
- [x] **1.1** Crawl `/src/app`, `/src/components`, `/src/styles` for current patterns
- [x] **1.2** Detect anti-patterns:
  - [x] Inline `style={{ ... }}` for colors/spacing/typography (0 found ✅)
  - [x] Hard-coded Tailwind color utilities (`text-gray-700`, `bg-white`, `bg-black`) (450+ found)
  - [x] Inconsistent dark mode strategies (`dark:` usage patterns) (135 instances)
  - [x] Duplicate class strings and conflicting utilities (15+ patterns)
- [x] **1.3** Generate `reports/tw-audit.json` (machine-readable)
- [x] **1.4** Generate `reports/tw-audit.md` (human-readable summary)

### 2️⃣ Class-based Dark Mode Setup ✅  
- [x] **2.1** Configure `tailwind.config.ts` with `darkMode: 'class'`
- [x] **2.2** Create `src/components/providers/ThemeProvider2.tsx` (enhanced version)
  - [x] System preference sync
  - [x] localStorage persistence
  - [x] SSR safety with hydration handling
- [x] **2.3** Create `src/components/ui/ThemeToggle2.tsx` (improved version)
- [ ] **2.4** Update root layout to use new theme provider
- [ ] **2.5** Test theme switching functionality

### 3️⃣ Semantic Design Tokens System ✅
- [x] **3.1** Create `src/styles/globals2.css` with semantic tokens
  - [x] Color tokens (background, foreground, card, primary, etc.)
  - [x] Typography scale tokens
  - [x] Radii & shadow tokens
  - [x] Spacing tokens (if needed beyond Tailwind defaults)
- [x] **3.2** Define light theme tokens (`:root`)
- [x] **3.3** Define dark theme tokens (`.dark`)
- [x] **3.4** Create token documentation in `docs/design-tokens.md`

### 4️⃣ Wire Tokens into Tailwind
- [ ] **4.1** Update `tailwind.config.ts` to use CSS variables for colors
- [ ] **4.2** Create enhanced `src/styles/globals2.css` with proper layers
  - [ ] `@layer base` for base styles
  - [ ] `@layer components` for component classes
  - [ ] `@layer utilities` for utility classes
- [ ] **4.3** Import new styles in app layout
- [ ] **4.4** Test token integration across components

### 5️⃣ Standardize Component Primitives
- [ ] **5.1** Create enhanced versions of core primitives:
  - [ ] `Button2.tsx` with CVA variants and semantic tokens
  - [ ] `Input2.tsx` with proper theming
  - [ ] `Card2.tsx` with semantic backgrounds
  - [ ] `Badge2.tsx` with token-based colors
  - [ ] `Alert2.tsx` with semantic variants
  - [ ] `Table2.tsx` with dark mode support
  - [ ] `Tabs2.tsx` with proper theming
  - [ ] `Dialog2.tsx` with backdrop and content theming
- [ ] **5.2** Implement CVA variants for each primitive:
  - [ ] Variants (default, secondary, ghost, destructive, etc.)
  - [ ] Sizes (sm, md, lg)
  - [ ] States (disabled, focus, active, etc.)
- [ ] **5.3** Create component playground page for testing
- [ ] **5.4** Document component variants in `docs/component-variants.md`

### 6️⃣ Layout Utilities & Helpers
- [ ] **6.1** Create `src/components/layout/Container2.tsx` with responsive design
- [ ] **6.2** Create stack utilities (`VStack2.tsx`, `HStack2.tsx`)
- [ ] **6.3** Create `Section2.tsx` wrapper with standard spacing
- [ ] **6.4** Create `PageHeader2.tsx` with consistent styling
- [ ] **6.5** Document layout patterns in `docs/layout-patterns.md`

### 7️⃣ Non-destructive Component Refactor (Top 10)
Target components for modernization:
- [ ] **7.1** `Header2.tsx` - Navigation with semantic tokens
- [ ] **7.2** `Footer2.tsx` - Footer with proper theming  
- [ ] **7.3** `Hero2.tsx` - Hero section with token-based styling
- [ ] **7.4** `ProductCard2.tsx` - Product displays
- [ ] **7.5** `CaseStudyCard2.tsx` - Case study components
- [ ] **7.6** `CTABand2.tsx` - Call-to-action sections
- [ ] **7.7** `SearchModal2.tsx` - Enhanced search with tokens
- [ ] **7.8** `FormComponents2.tsx` - Form elements
- [ ] **7.9** `TableComponents2.tsx` - Data tables
- [ ] **7.10** `ModalComponents2.tsx` - Modal dialogs

For each component:
- [ ] Replace raw color utilities with semantic tokens
- [ ] Implement proper focus rings and interactive states
- [ ] Add dark mode variants automatically via tokens
- [ ] Capture before/after screenshots in `reports/visual/`
- [ ] Add TODO comments to existing usage sites

### 8️⃣ Images, Icons & Charts Dark Mode Strategy
- [ ] **8.1** Create `docs/dark-mode-strategy.md` with guidelines for:
  - [ ] Logo and image dark variants
  - [ ] Icon theming patterns
  - [ ] Chart color adaptation
- [ ] **8.2** Create `src/components/ui/ThemeAwareImage.tsx` component
- [ ] **8.3** Create `src/components/ui/ThemeAwareIcon.tsx` component
- [ ] **8.4** Document chart theming integration patterns

### 9️⃣ Linting, Formatting & CI
- [ ] **9.1** Install and configure `eslint-plugin-tailwindcss`
- [ ] **9.2** Add `prettier-plugin-tailwindcss` for class sorting
- [ ] **9.3** Create `scripts/style-check.js` for custom linting
- [ ] **9.4** Add npm scripts for style checking
- [ ] **9.5** Update CI workflow to include style checks
- [ ] **9.6** Create `.eslintrc` rules for new patterns

### 🔟 Documentation & Training
- [ ] **10.1** Complete `docs/design-tokens.md` with:
  - [ ] Token selection guidelines
  - [ ] Usage examples
  - [ ] Migration patterns
- [ ] **10.2** Create `docs/tw-migration-report.md` with:
  - [ ] Files touched during cleanup
  - [ ] New component counterparts
  - [ ] TODO items for team migration
- [ ] **10.3** Update `README.md` with:
  - [ ] Theme toggling instructions
  - [ ] Style check commands
  - [ ] Component migration guide
- [ ] **10.4** Create `docs/component-migration-guide.md`
- [ ] **10.5** Create visual comparison documentation

---

## 📊 Progress Tracking

### Completion Status
- **Discovery**: 4/4 tasks completed ✅
- **Dark Mode Setup**: 0/5 tasks completed  
- **Token System**: 0/4 tasks completed
- **Tailwind Integration**: 0/4 tasks completed
- **Component Primitives**: 0/5 tasks completed
- **Layout Utilities**: 0/5 tasks completed
- **Component Refactor**: 0/10 components completed
- **Media Strategy**: 0/4 tasks completed
- **Tooling**: 0/6 tasks completed
- **Documentation**: 0/5 tasks completed

### Overall Progress: 8% (4/52 tasks completed)

---

## 🎯 Acceptance Criteria Checklist
- [ ] No deletions of existing components/styles (non-destructive)
- [ ] Dark mode is class-based and consistent across all components
- [ ] Semantic tokens implemented in theme.css and tailwind.config.ts
- [ ] Core UI primitives standardized with CVA variants
- [ ] Top 10 components have tokenized counterparts with visual proof
- [ ] Complete audit report and migration documentation
- [ ] Lint/CI checks prevent regression to ad-hoc styling

---

## 📝 Notes
- Started: $(date)
- Branch: `chore/tw-cleanup-darkmode`  
- Approach: Non-destructive, side-by-side implementation
- Focus: Semantic tokens, component variants, consistent theming

---

*Last Updated: $(date) - Initial checklist creation*
