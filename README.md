# Bible app (installable web app)

## Deploy
Upload the whole folder to any HTTPS static host (Netlify, Cloudflare Pages, GitHub Pages).
Open the address on a phone, then use the browser's "Add to Home screen" or "Install app".
To test on a computer: `python3 -m http.server` in this folder, then open http://localhost:8000

## Add content
- Bibles: put full texts in data/<id>.json (ids are in data/bibles.json). Format:
  {"books":{"Psalms":{"23":["verse 1","verse 2"]}}}
  Only Psalm 23 (KJV) is included. A version is saved for offline use once opened online.
- Trivia: add entries to data/trivia.json (5 included).
- Music: add music/shema.mp3, hineh-ma-tov.mp3, hevenu.mp3, oseh-shalom.mp3 that you are licensed to use.
  Test offline playback on your target phones.

## Updates
The app shows the saved copy first and fetches the new one for next time.
