# mireu.org

My portfolio site. GitHub Pages serves it straight from `main`.

Don't scrape my site. No data harvesting. No spam mail pls. Thanks.

## What's in here

- `index.html`, `css/site.css`: the page and the styles
- `src/`: the actual code
  - `main.js`: routing, menu, project pages
  - `carousel.js`: the project ring on the home page
  - `water.js`: ocean background
  - `viewer.js`: 3D model viewer
  - `flipbook.js`: flip-through books for manuals and docs
  - `kessler-preview.js`: the little orbit on the Kessler page
  - `dbd-orbit.js`: the five objects circling on the Disposable by Design page
  - `audio.js`: sounds and music (both on by default, you can turn them off)
  - `projects.js`: all the project write-ups
- `js/app.js`: the built file the site actually loads. Don't edit it, edit `src/` and rebuild
- `assets/`: images, models, books, tiles, audio
- `kessler/`: my Kessler game (p5.js)
- `disposablebydesign/`: my Disposable by Design essay

## Building

```
npm install
npm run build
```

Commit `js/app.js` with your changes since Pages doesn't build anything.
If you add or swap gallery images, run `python3 tools/image_sizes.py` first.
