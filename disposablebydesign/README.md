# Disposable by Design

My visual essay about five everyday things that are hard to fix. Lives at mireu.org/disposablebydesign.

- `index.html`, `css/dbd.css`: the page
- `src/`: the code. All the writing is in `content.js`, the 3D viewer is `stage.js`
- `js/dbd.js`: the built file the page loads
- `models/`: the five 3D models
- `img/`: the little spinning icons in the bottom dock, and the screen images for the phone and laptop
- `audio/`: UI sounds (the music comes from the main site)

Rebuild after changing `src/`:

```
npx esbuild disposablebydesign/src/main.js --bundle --minify --format=esm --target=es2022 --legal-comments=eof --outfile=disposablebydesign/js/dbd.js
```
