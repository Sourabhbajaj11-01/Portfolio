# Sourabh Bajaj — Portfolio

Single-page portfolio built with **Vite + React + React Three Fiber**, styled after the *Obsidian Atelier* design system (see `DESIGN.md`).

- Deep-navy night theme by default, pale dawn light theme, switched with a **circular reveal** from the toggle button
- **Scroll-driven 3D night world** (custom GLSL, ~64k particles + lake reflections): a glowing ring over a still lake, mountain ridges, a starry sky and moon, and towers rising from a block field, with the camera flying through as you scroll
- Headline assembles letter by letter
- Live canvas visuals for the IDS project and freelance work, plus a real ParkSight screenshot
- Lenis smooth scrolling, scroll reveals, count-up achievements
- Respects `prefers-reduced-motion`, pauses animations that are off-screen, falls back gracefully without WebGL

## Run locally

Requires Node 18+.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build into /dist
npm run preview   # preview the production build
```

## Edit content

Everything lives in **`src/data/content.js`** — profile, projects, experience, skills, testimonials.

Before going live:
1. Replace `YOUR_USERNAME` / `YOUR_HANDLE` in `socials` with your real GitHub, LinkedIn and Codeforces URLs.
2. Add project repo links (`link: 'https://github.com/...'`) for each project.
   (Links still containing `YOUR_` are hidden automatically until you fill them in.)
3. Your photo is `public/portrait.webp`; project screenshots go in `public/projects/`.
4. `public/resume.pdf` is what the "Resume / Get CV" buttons download — replace it whenever your resume changes.

## Deploy (GitHub → Vercel)

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git push -u origin main
```

Then on vercel.com → **Add New Project** → import the repo. Vercel detects Vite automatically (`vercel.json` is included): build `npm run build`, output `dist`.

## Structure

```
src/
  data/content.js        ← all text & links
  hooks/                 theme (circular reveal), smooth scroll, in-view, clock
  components/
    Background3D.jsx     scroll-driven 3D night world (R3F + GLSL)
    CanvasStage.jsx      canvas runner (DPR, resize, pause off-screen, theme colours)
    scenes.js            the 2 canvas animations (IDS network, request cycle)
    ui.jsx               Reveal, Counter, ThemeToggle, icons
  sections/              Nav, Hero, Work, Experience, Stack, Achievements, Contact, Footer
  styles/global.css      design tokens (light + dark) and all styles
```
