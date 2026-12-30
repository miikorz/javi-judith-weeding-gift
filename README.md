# Javi & Judit · Una historia para celebrar

A wedding gift told through seven chapters, from the first congratulations to the final envelope. The site is a static project built with Vite, vanilla CSS and JavaScript, GSAP ScrollTrigger, self-hosted Fontsource fonts and Sharp. It is prepared to run on GitHub Pages at `/javi-judith-weeding-gift/`.

## Local development

Use Node.js 22.12 or newer and npm.

```bash
npm ci
npm run dev
```

Open the address printed by Vite. The development server prepares responsive WebP photos and the share image from the PNG originals before starting.

To preview the production build:

```bash
npm run build
npm run preview
```

## Editing the story

- Edit the Spanish text, chapter order, photo references and gift letter in `index.html`.
- Put original PNGs in `assets/`. The photo script creates optimized WebP images in `public/photos/` and `public/share.jpg` during development and builds. Generated photos and the share image are ignored by Git.
- Adjust crop margins in `scripts/prepare-photos.mjs` if a source contains gallery controls.
- Styles are split by chapter in `src/styles/` and imported from `src/styles.css`. Motion, navigation state and the envelope reveal live in `src/main.js`.
- Names are written as **Judit**, **Maria** and **Saul** in the visible copy.

The original photos remain unchanged. Without JavaScript the whole story and the gift letter stay visible; with JavaScript the envelope becomes an interactive reveal that works with click, tap, Enter and Space. `prefers-reduced-motion` removes scroll-linked motion, autoplaying marquees and animation.

## GitHub Pages

The Pages workflow builds and deploys on pushes to `main`. In the repository settings, select **GitHub Actions** as the Pages source. The Vite base path is `/javi-judith-weeding-gift/`; update it in `vite.config.js` if the repository is renamed.

`og:image` points to `share.jpg` under that base path. Social networks may require an absolute URL, so set it to the final deployed address when the site is published.
