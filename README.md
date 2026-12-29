# Javi & Judit · Una historia de amor

A wedding gift told through six photographic chapters. The site is built with HTML, CSS, JavaScript, Vite, GSAP ScrollTrigger and Sharp. It runs as a static site on GitHub Pages.

## Local development

Use Node.js 22.12 or newer and npm.

```bash
npm ci
npm run dev
```

Open the address printed by Vite. The development server prepares WebP photos from the PNG originals before starting.

To preview the production build:

```bash
npm run build
npm run preview
```

## Editing the story

- Edit the Spanish text, chapter order and photo references in `index.html`.
- Put original PNGs in `assets/`. The photo preparation script creates optimized WebP files in `public/photos/` during development and builds. Generated photos are ignored by Git.
- Adjust crop margins in `scripts/prepare-photos.mjs` if a source contains gallery controls.
- Change colours, layouts and typography in `src/styles.css`. Motion and the envelope interaction live in `src/main.js`.

The original photos remain unchanged. The story is visible without motion, and the gift is shown when JavaScript is unavailable.

## GitHub Pages

The Pages workflow builds and deploys on pushes to `main`. In the repository settings, select **GitHub Actions** as the Pages source. The Vite base path is `/javi-judith-weeding-gift/`; update it in `vite.config.js` if the repository is renamed.
