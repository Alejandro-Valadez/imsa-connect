# IMSA Connect v4

Desktop and mobile web app with an Instagram-style layout, built on v3. Live at https://imsa-connect.vercel.app.

- **Desktop:** left sidebar, a feed column with stories, and a right rail with clubs to try and the most-wanted requests. Chats use two panes. Request an event opens as a dialog.
- **Tablet:** icon-only sidebar, no right rail.
- **Phone:** top bar and bottom tabs. Chats open full screen.
- **Campus screen**, **Play demo** (a 13-step captioned walkthrough that ends on a notes slide), and **Meeting notes** sit at the bottom of the sidebar.

Design rules: warm white and navy ink carry the page, and blue appears only on primary actions. Inner corner radius equals outer radius minus padding. Counts use tabular numbers. Animations stay under 300ms with ease-out entrances, exits about 20% shorter, and buttons that press to 0.97. Reduced motion turns them off.

Build: `node v4/build.mjs` writes `dist/index.html` (deployed) and `IMSA-Connect-v4.html`. Source is in `src/`; `data.js` holds the sample content. The font (Bricolage Grotesque, SIL OFL) is embedded, so the page works offline.
