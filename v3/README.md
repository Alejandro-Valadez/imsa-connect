# IMSA Connect v3

Instagram-style build based on look 6 from v2. v1 (repo root) and v2 (`../v2`) are untouched.

Open `IMSA-Connect-v3.html` in Chrome or Edge. It works offline because the font is embedded.

- **Home feed:** Residence Life trips you sign up for through REACH (with spots left), events your clubs post, and student requests anyone can back with "I'd go." Stories show your clubs and Res Life.
- **+ (Request an event):** post an idea for Res Life. It goes to the top of the feed and onto the campus screen ticker.
- **Club calendar:** every club's meetings by day, with time, room, and topic. Search, follow, and filter by clubs you follow.
- **Chats:** group chats for your 11 clubs, with quick notes ("I can't make this meeting" sends an absence note to officers).
- **Profile:** a structured bio, what you signed up for, and your counts.
- **Campus screen:** switch in the left panel. A lobby TV view that rotates REACH trips, upcoming big events, tonight's club meetings, and the most-wanted student requests.

Your clubs, role, and schedule are real. Posts, counts, messages, rooms, and other clubs' meeting times are sample content. Competitions, hall, and contact details are left out.

**Play demo** (left panel) runs a 70-second guided walkthrough with captions, then opens a **Notes** slide with the five meeting agenda items. Notes save in the browser, and **Copy notes** puts them on the clipboard. `?demo=autoplay` starts the walkthrough on load. `IMSA-Connect-Demo-Video.mp4` is a recording of it (not committed).

Build: `node v3/build.mjs` (source in `v3/src`). Font: Bricolage Grotesque, SIL Open Font License (`assets/OFL.txt`).
