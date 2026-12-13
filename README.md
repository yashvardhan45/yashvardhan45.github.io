# Yash Vardhan — Portfolio

Personal portfolio for GitHub Pages: [yashvardhan45.github.io](https://yashvardhan45.github.io).

## Local preview

Open `index.html` in a browser, or serve this folder with any static web server. The site has no build step; its CDN-powered enhancements require an internet connection.

The page uses Tailwind's browser CDN and Three.js from jsDelivr, so those interactive enhancements need an internet connection. If WebGL is unavailable, the CSS orbital illustration remains as a fallback. Motion includes scroll reveals, count-up highlights, animated project artwork, pointer-responsive card lighting, and a contextual cursor with magnetic links on mouse/trackpad. All mini-games start behind small golden pill buttons with hover-reactive fireflies and a pointer-following glow; clicking any one reveals every game, while a golden spark roams around visible buttons. Signal Catch, Pulse Check, the visitor quiz, and all technical-term arena scrambles award XP to one shared score for the current page visit. The arena games also track their own run scores and streaks. Seven hidden Easter eggs and progressive hints are included. Quiz responses and scores stay in the browser; no answer or score data is sent or persisted. The 3D scene can be paused with its control, and system reduced-motion settings are respected.

## Optional Blender model

The Three.js scene is generated procedurally and works without any model asset. To create its optional Blender-authored GLB replacement, install Blender and run:

```sh
blender --background --python blender/orbital_core.py
```

This saves `blender/orbital_core.blend` and exports `assets/orbital-core.glb`; the page loads the GLB automatically when it is present.

The résumé download links to `Yash_Vardhan.pdf` in the repository root.