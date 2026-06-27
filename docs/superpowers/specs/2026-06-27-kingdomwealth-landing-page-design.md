# KingdomWealth Landing Page — Design Spec

**Date:** 2026-06-27  
**Type:** Lead-gen landing page  
**Stack:** Next.js 14 (App Router), React, TypeScript  
**Status:** Approved

---

## Overview

Single-focus squeeze page for the **KingdomWealth** weekly newsletter. Goal: capture email addresses by offering a free PDF guide. No distractions, no navigation, one clear call to action.

**Target audience:** Christians who follow Jesus Christ  
**Value proposition:** Biblical principles for building wealth God's way  
**Lead magnet:** "7 Biblical Principles to Build Wealth God's Way" (PDF)

---

## Page Design

### Layout

Single-column, centered, max-width 560px. Mobile-first. No navigation bar. No footer links.

**Sections (top to bottom):**

1. **Wordmark** — `KingdomWealth` logo/wordmark, top-center
2. **Hero headline** — "Build Wealth the Way God Intended."
3. **Subheadline** — "Get the free PDF guide: *7 Biblical Principles to Build Wealth God's Way*"
4. **Email form** — inline email input + submit button ("Get Free Guide →")
5. **Benefits row** — 3 checkmark bullets: Biblical · Practical · Weekly wisdom
6. **Scripture quote** — "The blessing of the LORD brings wealth." — Proverbs 10:22

### Visual Style

- **Palette:**
  - Background: `#FAF6EF` (warm cream)
  - Text: `#3D2B1F` (warm brown)
  - CTA button: `#2D5016` (deep forest green)
  - Accent: `#C9963A` (gold)
- **Typography:**
  - Headline: Playfair Display (serif)
  - Body/UI: Inter or similar clean sans-serif
- **Aesthetic:** Warm, faith-inspired, earthy — organic and inviting, not corporate

---

## Architecture

```
app/
  page.tsx              ← root landing page (server component)
  layout.tsx            ← fonts, metadata, viewport
components/
  Hero.tsx              ← headline + subheadline
  LeadForm.tsx          ← email input + submit ('use client')
  Benefits.tsx          ← 3-item checkmark row
  ScriptureQuote.tsx    ← verse + reference
public/
  guide.pdf             ← free resource download
  logo.svg              ← KingdomWealth wordmark
```

All components are server components except `LeadForm`, which is a client component for form state.

---

## Data Flow

1. User enters email in `LeadForm`
2. Client-side validation on submit (email format check)
3. On valid: form transitions to success state — shows confirmation message + download link pointing to `/guide.pdf`
4. Browser initiates PDF download
5. No API call. No server. No database. Static only.

---

## Error Handling

| Scenario | Behavior |
|---|---|
| Invalid email format | Inline error below input, no submit |
| Empty submission | Same inline validation |
| PDF missing from `/public` | Success message still shows; download silently skips |
| No JS | Form renders but no client-side validation (acceptable for MVP) |

---

## Constraints

- No analytics, no cookies, no third-party scripts — no consent banner required
- Static form only — no email service integration in this phase
- No testimonials, about section, FAQ, or additional sections for MVP
- Mobile-first responsive; single column on all breakpoints

---

## Out of Scope (MVP)

- Email service integration (Mailchimp, ConvertKit, Beehiiv)
- Analytics / conversion tracking
- A/B testing
- Thank-you redirect page
- Additional page sections (testimonials, about, FAQ)
