## Project 5

## Jada Rodgers_G1

## Meeting 6 (final meeting) — Tuesday, Dec 1, 11:00 AM–12:00 PM | Duration: 1 hour

**Date:** Tuesday, December 1, 2026, 11:00 AM–12:00 PM

**Attendees:** Jada Rodgers, Garret Godwin, Amirah Muhammad

### Issues discussed

**1. Where the project stands**
This was our final meeting. The goal was to get the front end and the back end working together as one Campus Navigator app and to decide what goes into the final submission.

**2. Front-end status (Jada, Amirah)**
The React front end in `Nav FrontEnd/` already had the Home screen, Building detail, Floor 1 list, and Settings screens. What was still missing: searching for a room, a page for a single room, Saved rooms, a General Map page, and a Settings option that actually changes something.

**3. Back-end status (Garret)**
Garret's Express and SQLite back end is finished and delivered as `school-map-backend`. It serves the Billy C. Black Building Floor 1 directory at `GET /api/maps/bcb-level-1/locations` (rooms 116–143, 1003–1008, 1018–1024, the Auditorium, and the Student area), plus the building and indoor-location routes from Project 4. It reads from `campus.db`.

**4. How the two connect**
The front end asks the API for the Floor 1 directory. If the API is not running (for example on the Vercel site, which only hosts the front end), it uses a copy of the same directory that ships with the app, so search still works.

**5. Known limits for this release**
- Only the Billy C. Black Building, Floor 1 is mapped. Floors 2 and 3 are future work.
- No routing or turn-by-turn directions. Hallway connections are not confirmed yet.
- The accessible-routes switch is saved but does not change anything until routing exists.
- Some rooms have no confirmed marker on the floor plan, so they show details only.

### Next steps

- Put the back-end files and the finished front end in the group repository. **(Done, Dec 4)**
- Test search, room page, Saved, and dark mode before submitting. **(Done, Dec 4, see below)**
- Submit the final repository link. **(Everyone)**

### Work completed after the meeting (Dec 4)

**What I added to the front end**
- Home search for rooms, such as "BCB 119", with an empty message when nothing matches.
- A room page with the Floor 1 plan and a red pin on the room, plus a Save room button.
- A Saved screen that keeps saved rooms on the device.
- A General Map page with the Floor 1 plan.
- A working light/dark choice under Settings, App appearance. It is remembered after a reload.
- The Floor 1 list now shows the real room list from the back end instead of sample rooms.
- The Campus setting now says Albany State.

**Project 5 files I added**
- `ai-prompt.md`: the prompt document for the AI, with the five sections from the instructions.
- `campus-navigator-app/`: a React Native Expo version of the Campus Navigator prototype. It was created with `npx create-expo-app` and the screens were generated with AI from the prompt. Tapping Find a Building opens the building, Floor 1 opens the room list, and a room opens its page with the map and a Save button. It also has Saved and Settings tabs.

**What I tested**
- Back end starts with `npm start` and prints "Server running on http://localhost:3000" and "Connected to the campus database."
- Front end runs with `npm run dev` and the lint and build commands pass.
- Searching "BCB 119" finds Room 119, and its page shows the pin on the map.
- Searching "zzz" shows the "No room matches" message.
- Room 130 has no confirmed spot on the map, so its page shows the details and a note instead of a pin.
- Saving the Auditorium puts it on the Saved screen.
- The Expo app has no type errors and bundles for web and Android. 
- Dark mode works on Settings and Saved. I found the header text hard to read in dark mode and fixed it.

**Problem found while testing**
- On my computer the back end would not start at first because the `sqlite3` package's install step was blocked by npm, so its compiled file was missing. Running `npx --no-install prebuild-install -r napi` inside `school-map-backend/node_modules/sqlite3` fixed it.

### Task assignment

| Member | Item | Status |
| ------ | ---- | ------ |
| Jada | Front end: room search, room page, Saved, General Map, Settings appearance. Project minutes and repository | Delivered and tested |
| Garret | Back end: Express API, SQLite database, Floor 1 directory and map data | Delivered |
| Amirah | Home/Search screen and BCB interior design | Delivered |
