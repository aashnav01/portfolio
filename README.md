# Aashna Vundavalli — Portfolio
React · Vite · TypeScript · Framer Motion · React Three Fiber · Lucide

## Run locally
    npm install
    npm run dev          # http://localhost:5173
    npm run build        # outputs dist/

## Before you deploy
- Put your resume PDF at `public/Aashna_Vundavalli_Resume.pdf` (the Download Resume button points to it).
- Optionally replace `public/og.svg` with a 1200×630 PNG (some platforms ignore SVG previews) and update the og:image tag in `index.html`.

## Deploy on Render (static site)
1. Push this folder to a GitHub repo.
2. Render dashboard → New → Blueprint (uses `render.yaml`), or New → Static Site manually:
   - Build command: `npm install && npm run build`
   - Publish directory: `dist`
3. Deploy. Render serves the SPA; the rewrite rule is already in `render.yaml`.

All content lives in `src/data.ts` and `src/App.tsx`.
