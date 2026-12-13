# Yash Vardhan — Portfolio

Personal portfolio for GitHub Pages: [yashvardhan45.github.io](https://yashvardhan45.github.io).

## Local preview

Open `index.html` in a browser, or serve this folder with any static web server. The site has no build step; its CDN-powered enhancements require an internet connection.

The page uses Tailwind's browser CDN and Three.js from jsDelivr, so those interactive enhancements need an internet connection. If WebGL is unavailable, the CSS orbital illustration remains as a fallback. Motion includes scroll reveals, count-up highlights, animated project artwork, pointer-responsive card lighting, and a contextual cursor with magnetic links on mouse/trackpad. The playground includes Signal Catch (pointer, touch, or arrow keys), Pulse Check (reaction-time test), and a three-question visitor quiz. Work, experience, and about sections include technical-term scramble games: decode each signal to unlock a checkpoint, earn XP, and reveal detailed work notes. Seven hidden Easter eggs and progressive hints are also included. Quiz responses stay in the browser; no answer data is sent or saved. The 3D scene can be paused with its control, and system reduced-motion settings are respected.

## Optional Blender model

The Three.js scene is generated procedurally and works without any model asset. To create its optional Blender-authored GLB replacement, install Blender and run:

```sh
blender --background --python blender/orbital_core.py
```

This saves `blender/orbital_core.blend` and exports `assets/orbital-core.glb`; the page loads the GLB automatically when it is present.

The résumé download links to `Yash_Vardhan.pdf` in the repository root.