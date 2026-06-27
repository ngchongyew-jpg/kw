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

