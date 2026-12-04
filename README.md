# IMSA Connect

A student-built concept for campus life at IMSA: Residence Life events you can sign up for, student event requests, every club's meeting calendar, and club group chats in one app. Try it at **https://imsa-connect.vercel.app**. It is a concept, not an official IMSA service. Every post, count, and message is sample content.

## Versions

| Folder | What it is |
| --- | --- |
| `v4/` | The current app. Responsive desktop, tablet, and phone layouts in an Instagram-style design. Live at https://imsa-connect.vercel.app. |
| `v3/` | Instagram-style app: feed, REACH sign-ups, requests, club calendar, chats, campus screen, auto-playing demo. Open `v3/IMSA-Connect-v3.html`. |
| `v2/` | Club chat hub with ten switchable visual styles. |
| repo root | The first presentation demo (below). |

Code is MIT licensed (`LICENSE`). Fonts keep their own SIL Open Font License files.

## v1 presentation demo

A presentation-ready, interactive campus community concept by Alejandro Valadez. Built from the supplied residence life notes for an S&E discussion.

## Open the demo

Double-click **IMSA-Connect-Demo.html** in the delivered files, or open **index.html** from this source folder in Edge or Chrome. No installation, server, internet connection, or account is needed. Photography and fonts are embedded.

Choose **Guided tour** for the six-step walkthrough. Use the **Workspace view** selector to switch between **Student view**, **Residence Life**, and **Campus screen**. **Reset demo** in the footer prepares a fresh presentation. The address bar tracks the current screen (for example `#staff/planning`), so a refresh stays put.

The core moment: tap **I’m interested** on Chicago museum day, then switch to **Residence Life**. The same sample interest count changes from 36 to 37.

## What works

- Student interests and recommendations, profile editing, event filtering, and search.
- Event details, joining and leaving events, a personal calendar, bookmarks, and club membership.
- A community poll and locally saved demo messages and ideas.
- Student trip interest carried into a staff overview and an editable planning draft.
- A public campus event screen with no private student information.
- Clearly labeled REACH, locker, and scripted campus-assistant previews.
- Responsive phone, tablet, and desktop layouts; a six-step presentation guide.

Demo data stays in browser local storage when available. File-based storage behavior varies by browser; the demo remains usable without it. Resetting removes this prototype’s local changes only. The role selector is a presentation control, not authentication.

This is an independent concept, not an official school service. Activities, conversations, counts, and package notices are illustrative. No backend, real messaging, SSO, AI service, REACH connection, or locker control is implemented.

## Present it

See [docs/PRESENTATION.md](docs/PRESENTATION.md) for the four-minute speaking guide, exact clicks, and discussion prompts. `docs/presenter.html` is a five-slide concept briefing designed for landscape PDF export. The delivered briefing PDF can serve as a leave-behind or backup.

## Design

The identity is a residence hall bulletin board. Ink navy carries the interface. Marigold marks the student-to-staff interest signal: the interest button, the count, and the matching staff bar. Event flyers in Big Shoulders, a typeface made for the City of Chicago, are the one loud element. Text stays at 12px or larger so it reads on a projector.

Motion uses ease-out entrances at 220ms, exits about 20% shorter, ease-in-out for moves, and buttons that press to 0.97. Dialogs start at 0.95 scale and grow from the button that opened them. List rows stagger 30ms only when the page or filter changes. Changed counts pulse once, toggled icons crossfade with a slight blur, and the active nav highlight slides between items. The one choreographed moment: when Residence Life opens after a student shows interest, the Chicago count rolls from 36 to 37 behind a mask on a no-bounce spring while its bar grows. Only `transform` and `opacity` animate, and reduced motion turns everything off.

## Develop

The app uses plain HTML, CSS, and JavaScript so the presentation can travel as one offline file.

```bash
npm install
npm run build
npm test
```

Source lives in `src/`. The build embeds the font and photo assets into `index.html` and `deliverables/IMSA-Connect-Demo.html`. Never edit the generated HTML directly. Tests use Playwright and open the file directly. If Chromium is not installed, run `npx playwright install chromium`; an existing executable can be selected with `CHROMIUM_PATH`.

## Credits

- Chicago photograph: [Unsplash](https://images.unsplash.com/photo-1494522358652-f30e61a60313). Illustrative destination photography, not an image of IMSA.
- Big Shoulders and DM Sans: SIL Open Font License; license texts in `assets/licenses/`.
- Interface, concept identity, posters, icons, and interactions are local presentation assets. The supplied document's staff headshot and personal contact details are not used in the demo.
