# LEAP English landing page

React + Vite + TypeScript + Tailwind v4. UZ/EN toggle.

    npm install
    npm run dev      # local
    npm run build    # outputs dist/

Deploy: the build output (`dist/`) uses a relative base, so it works on Vercel/Netlify/any static host (build: `npm run build`, output: `dist`).
To use GitHub Pages, copy `deploy/github-pages.yml` to `.github/workflows/deploy.yml` and set Settings → Pages → Source: GitHub Actions.
