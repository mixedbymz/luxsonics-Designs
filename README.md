# Luxesonics Designs Production Package

One site for planning a whole show: stage plot, cable routes, input list, console pick, touring rack builder and the full planner.

**Open it:** https://mixedbymz.github.io/luxsonics-Designs/
**Planner:** https://mixedbymz.github.io/luxsonics-Designs/app/

- `index.html`: the package home page, with cable route planning, the input list, the console pick and the rack builder.
- `app/`: the full planner for audio, lighting, video, production and installs.

## Install the planner on a phone or tablet
- **iPhone / iPad:** open the planner link in Safari, tap **Share**, then **Add to Home Screen**.
- **Android:** open it in Chrome, tap the menu, then **Install app**.

It opens full-screen and works offline after the first visit. Shows and gear are saved on each device.

## Updating the site
Everything is static HTML with no build step. When you change the planner, replace `app/index.html` and change `VERSION` in `app/sw.js` so installed copies pick up the update.

Rack heights come from maker and retailer spec sheets. Depths are approximate, so check the spec sheet before you build a case. Product names belong to their makers.
