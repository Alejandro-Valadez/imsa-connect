# IMSA Connect v2

A new, separate build. The original demo (`index.html`, `src/`, `deliverables/`) is untouched.

- `IMSA-Connect-v2.html`: the clickable app. Every club chat in one place, plus events, today's calendar, and a structured bio. Ten looks switch from the side panel or from the Me tab. Add `?look=6` (1 to 10) to the address to open a specific look.
- `IMSA-Connect-UI-Options.html`: all ten looks side by side as static mockups.
- `src/`: source. `themes.css` holds the ten looks, `app.css` the shared layout, `app.js` the data and behavior. Run `node v2/build.mjs` to rebuild.

Clubs, roles, and Friday's schedule are Alejandro's own. Chat messages, member counts, and some events are sample content. Competitions, hall, and contact details are left out. Fonts load from Google Fonts, so the looks need an internet connection; without one, they fall back to system fonts.
