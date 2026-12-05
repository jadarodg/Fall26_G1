## Project 5

## Jada Rodgers_G1

## Meeting 6 (final meeting) — Tuesday, Dec 1, 11:00 AM–12:00 PM | Duration: 1 hour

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

- Put the back-end files and the finished front end in the group repository.
- Test search, room page, Saved, and dark mode before submitting. **(confirm who tests which screen)**
- Submit the final repository link. **(confirm who submits)**

### Task assignment

| Member | Item | Status |
| ------ | ---- | ------ |
| Jada | Front end: room search, room page, Saved, General Map, Settings appearance. Project minutes and repository | Implemented |
| Garret | Back end: Express API, SQLite database, Floor 1 directory and map data | Delivered |
| Amirah | Home/Search screen and BCB interior design | **(confirm final status)** |

*Items marked (confirm) were not recorded at the meeting and need to be checked with the team before this is submitted.*
