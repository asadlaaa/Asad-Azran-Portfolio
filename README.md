# As’ad Maula Azran — Portfolio

A responsive marketing portfolio built with React, TypeScript, and Vite. It features work with ZALORA, Under Armour Malaysia, and Tabi Talks.

## Run locally

Use Node.js 22.12+.

```sh
npm ci
npm run dev
```

Open [the local site](http://127.0.0.1:5173/).

## Build

```sh
npm run build
npm run preview
```

The production files are written to `dist/`. For Netlify, use `npm run build` as the build command and `dist` as the publish directory.

## GitHub Pages

In **Settings → Pages**, select **GitHub Actions** as the source. Then run **Publish portfolio to GitHub Pages** from the Actions tab. After setup, pushes to `main` publish updates automatically.

## Update the portfolio

- Project content and links live in `src/content.ts`.
- The page structure and styles live in `src/App.tsx` and `src/styles.css`.
- Images, fonts, the downloadable PDF, and both Selected Work video sizes live in `public/`.
- The Selected Work animation is pre-rendered. Its generator and render notes are in `scripts/render_fluid_v3.py` and `public/media/ink-flow-info-v3.json`. The finished assets are included, so running the site does not require Python or FFmpeg.
- Spotify and Apple Podcasts players use provider embeds and require an internet connection.
