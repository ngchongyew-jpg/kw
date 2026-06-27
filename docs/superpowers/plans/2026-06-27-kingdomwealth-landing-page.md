# KingdomWealth Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a single-page lead-gen squeeze page for the KingdomWealth newsletter that captures email addresses and delivers a free PDF guide download.

**Architecture:** Static Next.js 14 App Router site — no backend, no API routes. A single root page composes four React components. `LeadForm` is the only client component (owns email state + validation). All other components are server components. On valid submission, the form transitions to a success state with a PDF download link pointing to `/guide.pdf` in `/public`.

**Tech Stack:** Next.js 14, React 18, TypeScript, Tailwind CSS 3, next/font (Playfair Display + Inter), Jest, React Testing Library

## Global Constraints

- Next.js 14 App Router — no Pages Router
- No backend, no API routes, no database, no email service
- No analytics, cookies, or third-party scripts
- Max content width: 560px, centered, mobile-first responsive
- Background: `#FAF6EF` (cream) · Text: `#3D2B1F` (warm brown) · CTA: `#2D5016` (forest green) · Accent: `#C9963A` (gold)
- Headline font: Playfair Display (serif) · Body/UI font: Inter (sans-serif)
- TypeScript strict mode throughout

---

## File Map

| File | Role |
|---|---|
| `app/layout.tsx` | Root layout: Google Fonts, metadata, body classes |
| `app/globals.css` | Tailwind directives only — no custom CSS |
| `app/page.tsx` | Root page: composes all components |
| `components/Hero.tsx` | Headline + subheadline (server component) |
| `components/Benefits.tsx` | Three checkmark benefit bullets (server component) |
| `components/ScriptureQuote.tsx` | Proverbs 10:22 verse + citation (server component) |
| `components/LeadForm.tsx` | Email input, validation, success state (`'use client'`) |
| `lib/utils.ts` | `isValidEmail(email: string): boolean` |
| `tailwind.config.ts` | Custom color + font-family tokens |
| `jest.config.ts` | Jest + next/jest configuration |
| `jest.setup.ts` | Import @testing-library/jest-dom matchers |
| `__tests__/utils.test.ts` | Unit tests for `isValidEmail` |
| `__tests__/LeadForm.test.tsx` | Integration tests for `LeadForm` |
| `public/guide.pdf` | PDF resource — **user must replace with real file before deploy** |

---

### Task 1: Scaffold Next.js 14 project

**Files:**
- Create: all project files via `create-next-app`

**Interfaces:**
- Produces: runnable Next.js dev server at `localhost:3000`

- [ ] **Step 1: Run create-next-app in the project directory**

Open PowerShell and navigate to the project directory:

```powershell
cd "C:\Users\Andrew Ng\Documents\LEAD-vibe-claude-27jun2026\landing-page-kw"
npx create-next-app@14 . --typescript --tailwind --app --no-src-dir --import-alias "@/*" --eslint
```

The directory already contains `docs/` — when prompted about the non-empty directory, type `y` to continue. For all other prompts, accept defaults.

Expected output ends with: `Success! Created your Next.js app`

- [ ] **Step 2: Verify dev server starts**

```bash
npm run dev
```

Open `http://localhost:3000` — default Next.js welcome page should appear. Stop server (`Ctrl+C`).

- [ ] **Step 3: Strip default boilerplate**

Replace `app/page.tsx` with an empty shell:

```typescript
export default function Page() {
  return <main />
}
```

Replace `app/globals.css` with Tailwind directives only:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

- [ ] **Step 4: Initialize git and commit**

```bash
git init
git add .
git commit -m "feat: scaffold Next.js 14 project"
```

---

### Task 2: Design system — Tailwind tokens + fonts

**Files:**
- Modify: `tailwind.config.ts`
- Modify: `app/layout.tsx`

**Interfaces:**
- Produces: CSS variables `--font-playfair`, `--font-inter`; Tailwind classes `bg-cream`, `text-warm-brown`, `bg-forest-green`, `text-gold` usable in all components

- [ ] **Step 1: Add custom color and font tokens to tailwind.config.ts**

```typescript
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FAF6EF',
        'warm-brown': '#3D2B1F',
        'forest-green': '#2D5016',
        gold: '#C9963A',
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
```

- [ ] **Step 2: Update app/layout.tsx with fonts and page metadata**

```typescript
import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: "KingdomWealth — Build Wealth God's Way",
  description:
    "Get the free PDF guide: 7 Biblical Principles to Build Wealth God's Way. Weekly newsletter for Christians who want to honor God with their finances.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${inter.variable} bg-cream text-warm-brown font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  )
}
```

- [ ] **Step 3: Verify design tokens apply**

```bash
npm run dev
```

Open `http://localhost:3000` — background should be warm cream (`#FAF6EF`), not white. Stop server.

- [ ] **Step 4: Commit**

```bash
git add tailwind.config.ts app/layout.tsx app/globals.css
git commit -m "feat: add design tokens and Google Fonts"
```

---

### Task 3: Presentational server components

**Files:**
- Create: `components/Hero.tsx`
- Create: `components/Benefits.tsx`
- Create: `components/ScriptureQuote.tsx`

**Interfaces:**
- Consumes: Tailwind tokens from Task 2 (`font-serif`, `text-warm-brown`, `text-forest-green`, `text-gold`, `border-gold`)
- Produces: `Hero`, `Benefits`, `ScriptureQuote` — zero-prop server components, import path `@/components/<Name>`

- [ ] **Step 1: Create components/Hero.tsx**

```typescript
export default function Hero() {
  return (
    <div className="text-center mb-8">
      <h1 className="font-serif text-4xl md:text-5xl font-bold text-warm-brown leading-tight mb-4">
        Build Wealth the Way<br />God Intended.
      </h1>
      <p className="text-lg text-warm-brown/80">
        Get the free PDF guide:{' '}
        <em>7 Biblical Principles to Build Wealth God&apos;s Way</em>
      </p>
    </div>
  )
}
```

- [ ] **Step 2: Create components/Benefits.tsx**

```typescript
const BENEFITS = ['Biblical', 'Practical', 'Weekly wisdom'] as const

export default function Benefits() {
  return (
    <div className="flex justify-center gap-6 flex-wrap text-sm text-warm-brown/70 mt-4">
      {BENEFITS.map((benefit) => (
        <span key={benefit} className="flex items-center gap-1">
          <span className="text-forest-green font-bold">✓</span> {benefit}
        </span>
      ))}
    </div>
  )
}
```

- [ ] **Step 3: Create components/ScriptureQuote.tsx**

```typescript
export default function ScriptureQuote() {
  return (
    <blockquote className="mt-10 pt-8 border-t border-gold/30 text-center">
      <p className="font-serif text-lg italic text-warm-brown/70">
        &ldquo;The blessing of the LORD brings wealth.&rdquo;
      </p>
      <cite className="text-sm text-gold mt-2 block not-italic tracking-wide">
        — Proverbs 10:22
      </cite>
    </blockquote>
  )
}
```

- [ ] **Step 4: Commit**

```bash
git add components/
git commit -m "feat: add Hero, Benefits, ScriptureQuote components"
```

---

### Task 4: LeadForm with tests (TDD)

**Files:**
- Create: `jest.config.ts`
- Create: `jest.setup.ts`
- Create: `__tests__/utils.test.ts`
- Create: `lib/utils.ts`
- Create: `__tests__/LeadForm.test.tsx`
- Create: `components/LeadForm.tsx`
- Modify: `package.json` (add `test` script)

**Interfaces:**
- Consumes: Tailwind tokens from Task 2; `isValidEmail` from `@/lib/utils`
- Produces:
  - `isValidEmail(email: string): boolean` — exported from `@/lib/utils`
  - `<LeadForm />` — client component, import path `@/components/LeadForm`; renders email input (`aria-label="Email address"`), submit button (`"Get Free Guide →"`); on success renders `<a href="/guide.pdf" download>Download Guide →</a>`

- [ ] **Step 1: Install testing dependencies**

```bash
npm install -D jest jest-environment-jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event @types/jest
```

Expected: packages added to `devDependencies` in `package.json`.

- [ ] **Step 2: Create jest.setup.ts**

```typescript
import '@testing-library/jest-dom'
```

- [ ] **Step 3: Create jest.config.ts**

```typescript
import type { Config } from 'jest'
import nextJest from 'next/jest.js'

const createJestConfig = nextJest({ dir: './' })

const config: Config = {
  testEnvironment: 'jsdom',
  setupFilesAfterFramework: ['<rootDir>/jest.setup.ts'],
}

export default createJestConfig(config)
```

- [ ] **Step 4: Add test script to package.json**

In the `"scripts"` object inside `package.json`, add:

```json
"test": "jest",
"test:watch": "jest --watch"
```

- [ ] **Step 5: Write failing tests for isValidEmail**

Create `__tests__/utils.test.ts` — `lib/utils.ts` does not exist yet, so these will fail:

```typescript
import { isValidEmail } from '@/lib/utils'

describe('isValidEmail', () => {
  it('accepts standard email', () => {
    expect(isValidEmail('user@example.com')).toBe(true)
  })

  it('accepts email with plus tag', () => {
    expect(isValidEmail('user+tag@domain.co')).toBe(true)
  })

  it('rejects empty string', () => {
    expect(isValidEmail('')).toBe(false)
  })

  it('rejects string without @', () => {
    expect(isValidEmail('notanemail')).toBe(false)
  })

  it('rejects missing domain after @', () => {
    expect(isValidEmail('user@')).toBe(false)
  })

  it('rejects missing local part before @', () => {
    expect(isValidEmail('@domain.com')).toBe(false)
  })
})
```

- [ ] **Step 6: Run utils tests and verify they fail**

```bash
npx jest __tests__/utils.test.ts
```

Expected: FAIL — `Cannot find module '@/lib/utils'`

- [ ] **Step 7: Create lib/utils.ts**

```typescript
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}
```

- [ ] **Step 8: Run utils tests and verify they pass**

```bash
npx jest __tests__/utils.test.ts
```

Expected: 6 tests pass.

- [ ] **Step 9: Write failing tests for LeadForm**

Create `__tests__/LeadForm.test.tsx` — `components/LeadForm.tsx` does not exist yet:

```typescript
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import LeadForm from '@/components/LeadForm'

describe('LeadForm', () => {
  it('shows error when submitted empty', async () => {
    render(<LeadForm />)
    await userEvent.click(screen.getByRole('button', { name: /get free guide/i }))
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Please enter your email address.'
    )
  })

  it('shows error when submitted with invalid email', async () => {
    render(<LeadForm />)
    await userEvent.type(screen.getByLabelText(/email address/i), 'notanemail')
    await userEvent.click(screen.getByRole('button', { name: /get free guide/i }))
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Please enter a valid email address.'
    )
  })

  it('shows success state after valid email submission', async () => {
    render(<LeadForm />)
    await userEvent.type(
      screen.getByLabelText(/email address/i),
      'test@example.com'
    )
    await userEvent.click(screen.getByRole('button', { name: /get free guide/i }))
    expect(screen.getByText(/you're in/i)).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: /download guide/i })
    ).toHaveAttribute('href', '/guide.pdf')
  })
})
```

- [ ] **Step 10: Run LeadForm tests and verify they fail**

```bash
npx jest __tests__/LeadForm.test.tsx
```

Expected: FAIL — `Cannot find module '@/components/LeadForm'`

- [ ] **Step 11: Create components/LeadForm.tsx**

```typescript
'use client'

import { useState } from 'react'
import { isValidEmail } from '@/lib/utils'

export default function LeadForm() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email) {
      setError('Please enter your email address.')
      return
    }
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="text-center py-4">
        <p className="text-forest-green font-semibold text-lg mb-3">
          You&apos;re in! Your guide is ready.
        </p>
        <a
          href="/guide.pdf"
          download
          className="inline-block bg-forest-green text-cream px-6 py-3 rounded-lg font-semibold hover:bg-forest-green/90 transition-colors"
        >
          Download Guide →
        </a>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full">
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email"
          aria-label="Email address"
          className="flex-1 px-4 py-3 rounded-lg border border-warm-brown/20 bg-white text-warm-brown placeholder:text-warm-brown/40 focus:outline-none focus:ring-2 focus:ring-gold"
        />
        <button
          type="submit"
          className="bg-forest-green text-cream px-6 py-3 rounded-lg font-semibold hover:bg-forest-green/90 transition-colors whitespace-nowrap"
        >
          Get Free Guide →
        </button>
      </div>
      {error && (
        <p role="alert" className="text-red-600 text-sm mt-2">
          {error}
        </p>
      )}
    </form>
  )
}
```

- [ ] **Step 12: Run all tests and verify they pass**

```bash
npx jest
```

Expected: 9 tests pass (6 utils + 3 LeadForm). Fix any failures before continuing.

- [ ] **Step 13: Commit**

```bash
git add lib/ components/LeadForm.tsx jest.config.ts jest.setup.ts __tests__/ package.json package-lock.json
git commit -m "feat: add LeadForm with email validation and tests"
```

---

### Task 5: Compose page and add placeholder assets

**Files:**
- Modify: `app/page.tsx`
- Create: `public/guide.pdf` (placeholder)

**Interfaces:**
- Consumes: `Hero` (`@/components/Hero`), `LeadForm` (`@/components/LeadForm`), `Benefits` (`@/components/Benefits`), `ScriptureQuote` (`@/components/ScriptureQuote`)
- Produces: fully assembled landing page at `localhost:3000`

- [ ] **Step 1: Update app/page.tsx**

```typescript
import Hero from '@/components/Hero'
import LeadForm from '@/components/LeadForm'
import Benefits from '@/components/Benefits'
import ScriptureQuote from '@/components/ScriptureQuote'

export default function Page() {
  return (
    <main className="min-h-screen bg-cream flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-[560px]">
        <header className="text-center mb-10">
          <span className="font-serif text-2xl font-bold text-gold tracking-widest uppercase">
            KingdomWealth
          </span>
        </header>
        <Hero />
        <div className="mt-8">
          <LeadForm />
        </div>
        <Benefits />
        <ScriptureQuote />
      </div>
    </main>
  )
}
```

- [ ] **Step 2: Add placeholder PDF to public/**

```powershell
New-Item -ItemType File "public\guide.pdf"
```

> **Note:** `public/guide.pdf` is an empty placeholder. Replace it with the real "7 Biblical Principles to Build Wealth God's Way" PDF before deploying.

- [ ] **Step 3: Run dev server and verify the full page**

```bash
npm run dev
```

Open `http://localhost:3000`. Verify each item:

- [ ] Background is warm cream (not white)
- [ ] "KINGDOMWEALTH" wordmark appears in gold at top
- [ ] Headline "Build Wealth the Way God Intended." renders in Playfair Display serif
- [ ] Subheadline with PDF guide name appears below headline
- [ ] Email input and green "Get Free Guide →" button are visible
- [ ] Submitting empty form shows: "Please enter your email address."
- [ ] Submitting `notanemail` shows: "Please enter a valid email address."
- [ ] Submitting `test@example.com` shows success state with "Download Guide →" link
- [ ] Benefits row: ✓ Biblical · ✓ Practical · ✓ Weekly wisdom
- [ ] Scripture quote with gold citation visible at bottom
- [ ] Page looks correct at 375px viewport width (mobile)

Stop server.

- [ ] **Step 4: Commit**

```bash
git add app/page.tsx public/guide.pdf
git commit -m "feat: compose landing page and add PDF placeholder"
```

---

## Before Deploy Checklist

- [ ] Replace `public/guide.pdf` with the real PDF
- [ ] Add a real `public/logo.svg` if desired (current build uses text wordmark)
- [ ] Connect a real email service (Beehiw, ConvertKit, Mailchimp) to actually capture leads
