---
mode: agent
---
Copilot Agent Prompt — SpecChem Website Project
Core Instructions

Do not delete any code or files you have already created. Only add or extend functionality.

At the outset of this project, generate a clear checklist of tasks based on this prompt.

Work through the checklist sequentially, marking progress in comments as you go.

Treat this checklist as the single source of truth for execution order.

Each deliverable must be modular and non-destructive.

Project Context

Company: SpecChem — U.S. manufacturer of concrete construction chemicals.

Audiences: Contractors, Distributors, DOT officials, Specifiers/Architects/Engineers.

Stack: Next.js + React, TailwindCSS, shadcn/ui, Vercel.

Digital Strategy: Move from WordPress to a unified Next.js ecosystem. Priorities: speed, trust, compliance clarity, role-based UX, Application Center, Specifier Portal, mobile/app alignment.

High-Level Goal

Build a modern industrial B2B website for SpecChem that:

Reflects state-of-the-art design trends (clean, grid-based, white space, crisp typography, subtle motion).

Prioritizes compliance and technical docs (SDS/TDS, DOT approvals) as first-class citizens.

Provides role-based clarity for each audience segment.

Elevates trust through case studies, KPIs, training, U.S. manufacturing footprint.

Integrates seamlessly with existing digital ecosystem (CRM, app, tools).

Pages to Build (Site Map)

Homepage

Hero (role-based entry, 2 CTAs)

KPI trust strip

Product highlights (cards, quick SDS access)

Application Center teaser

Specifier / DOT quick-start panel

SDS/TDS fast-find (search + filters, shows type/region/version/date, “Latest” flag)

Case studies carousel

Training & Events (SpecMasters)

Resources / Blog (SpecPros) preview

Find a Rep (ZIP lookup → contact card)

CTA band (“Talk to an Expert” / “Email me this submittal”)

Footer (deep links to products, docs, apps, policies)

Product Line Pages (Categories)

Product Detail Pages (SDS/TDS downloads, specs, calculators)

Document Library (SDS/TDS/Certifications)

Application Center (step-by-step guides, calculators, QR jobsite links)

Specifier Portal (CSI specs, VOC/LEED tools, bundles)

DOT Approvals Hub (state filter → approved products/docs)

Resources Hub (SpecPros)

Case Studies Library

Training & Events (SpecMasters)

About

Careers

Find a Rep

Contact Us

Support / FAQ

Legal (Privacy, Terms, Cookies)

Design & UX Goals

Visual Tone: Industrial-modern. Neutral base palette with bold brand accents. Grid-based, balanced whitespace. Accessible typography.

Motion: Subtle easing on hover/reveal (150–250ms). Respect “reduce motion.”

Responsiveness: Mobile-first, 1-col on small screens → 12-col grid on desktop.

Accessibility: WCAG 2.2 AA. Keyboard navigable menus/tables. High-contrast modes supported.

Trust Signals: KPI strip, DOT approvals, specifier portal, training promos, case studies.

Performance: Core Web Vitals focus (optimized images, lightweight JS, LCP <2.5s).

Functional Highlights

SDS/TDS Fast-Find: Search + filters, show type, region, version, date. Highlight “Latest.”

Rep Locator: Input ZIP/state → show rep card with name/phone/email.

Specifier Toolkit: Direct access to 3-part CSI spec, BIM/Revit, LEED data.

Application Steps: Numbered, jobsite-printable, QR deep links from product labels.

Case Studies: Grid or carousel with outcome metrics and PDF downloads.

Training & Events: Calendar of sessions (live + on-demand).

Resources Hub: Persona-filterable content (Contractor / Distributor / Specifier).

Acceptance Criteria

Agent creates a checklist first that includes all pages, components, and system requirements from this prompt.

Homepage and core page templates render with modular sections.

All docs (SDS/TDS) expose version, date, region fields; “Latest” clearly labeled.

Key CTAs (Hero, Specifier, Rep Locator, SDS download) are present and trackable.

Components are accessible, responsive, performant.

Nothing previously built is deleted — only extended.

Execute this prompt by generating the checklist first, then working through each item step by step. Do not overwrite or delete prior work; build iteratively and cumulatively.