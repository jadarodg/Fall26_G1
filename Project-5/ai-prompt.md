# Campus Navigator: prompt for AI (Project 5)

**Jada Rodgers · CSCI 4221 · Group 1**

Use this prompt to generate a React Native Expo app that runs on iPhone and Android. The sections below were prepared as the course instructions describe.

## Section 1. Brief statement of the application

Campus Navigator is a phone app that helps students, faculty, staff, and visitors find classrooms and other spaces on the Albany State University campus. Build the first release for one building: Billy C. Black Building (BCB), Floor 1.

Users can search for a room (for example "BCB 119") or go through the building: Home, Find a Building, Floor 1, then a room. A room page shows the building, floor, and room details, and highlights the room on the Floor 1 map when its position is known. If a room has no confirmed position on the map, show its details and say the map position is not available yet. If a search finds nothing, show a short message.

Users can save a room and open it again from Saved. Settings lets them switch between light and dark appearance. Saved rooms and settings stay on the phone. Floors 2 and 3, live location, and turn-by-turn directions are not part of this release.

Build it with Expo (create it with `npx create-expo-app`), using Expo Router with the bottom tabs Map, Saved, and Settings. The Home screen must be `app/index.tsx` (or `src/app/index.tsx`) and must show the prototype designed in Project 2. At least two taps must work from the Home screen (for example: Find a Building, then Floor 1, then a room). Use blue (#0033a0) and gold (#eaaa00) as the main colors.

## Section 2. Product vision statement (Project 1)

> FOR students, faculty, staff, and visitors WHO need an easier way to locate classrooms and offices on campus, THE Campus Navigator is a campus navigation application THAT allows users to search for classrooms, offices, and other campus locations and receive information to help them find their destination. UNLIKE relying on campus signs, printed maps, or asking others for directions, OUR PRODUCT will provide a simple and convenient way to search for specific campus locations.

## Section 3. Prototypes from Project 2

| Prototype | Made by | What to build from it |
| --------- | ------- | --------------------- |
| Main/Search screen | Jada Rodgers, Amirah Muhammad | A search box on Home. Typing a room such as "BCB 119" lists matching rooms. A "Find a Building" button opens the building. |
| Building details and floor selection | Jada Rodgers | Building name and code, an About card, and a list of floors. Only Floor 1 can be opened. Floors 2 and 3 show "Coming soon". |
| Floor 1 location list | Jada Rodgers | The rooms and spaces on Floor 1 with a search box. Each row opens that room. |
| Settings screen | Garret Godwin | Gold header, blue accents, grouped rows, and the bottom tab bar. Include a working light/dark switch. |
| Back-end prototype | Garret Godwin | An Express and SQLite API for buildings and indoor locations. The mobile app uses a bundled copy of the BCB Floor 1 directory so it works without a server. |
| BCB interior mockup | Amirah Muhammad | The inside of the building, used as design context for the Floor 1 map. Floor 2 data is out of scope. |

Details and the Figma link are in [Project-2/Front_End_Prototype.md](../Project-2/Front_End_Prototype.md). Flow to follow: search, then building, then floor, then room.

## Section 4. Features, persona, scenario, and user story (Project 3)

**Feature: Classroom Search.** The user enters a room number, and a building name or abbreviation when needed, then picks a matching result. Results name the building and floor. The selected room shows the full building name, floor, and room number, and is highlighted on the indoor map when a position is available. If there is no map position, show the recorded information and say the map is unavailable. If nothing matches, ask the user to check the room number or building. The feature does not change any records or settings.

**Persona: Dr. Phillip Journey.** A new ASU cybersecurity professor, 46, who recently moved to the area. He is comfortable with smartphones and digital maps but does not know the campus layout. His schedule lists a building abbreviation and a room number without the floor or position.

**Scenario: Finding an assigned classroom.** Twenty minutes before class, Dr. Journey opens the app and searches for his room number with the building abbreviation. He picks the matching result and sees the building, floor, and room. The room is highlighted on the floor map, so he walks to it and gets there before class starts.

**User story GP-1-1.** As a new professor, I want to search for my assigned classroom using its room number and building so that I can find the correct floor and room inside the building before my class begins.

**Features in this release:** room search, building and floor browsing, room page with map highlight, Saved rooms, and Settings with light/dark appearance. Live indoor positioning and turn-by-turn directions are out of scope.

These came from the group's Project 3 work (feature, persona, scenario, and user story written by Garret Godwin).

## Section 5. Architecture (Project 4)

The group chose a client-server design with three layers:

1. **Client (presentation).** The app screens: Home/Search, Building, Floor 1 list, Room, Saved, and Settings. The web version uses React; this Project 5 version is React Native with Expo.
2. **Server (logic).** An Express API that handles building search and building details, indoor locations, and map requests (`GET /api/buildings/search`, `GET /api/buildings/:id`, `GET /api/maps/bcb-level-1/locations`).
3. **Database (data).** SQLite. The `buildings` table owns `locations`; maps have `map_destinations`. Only the server reads the database; the client never touches it.

The database is shared by all users through the API. Preferences such as saved rooms and appearance stay on the device. The proposed deployment runs the API in a Docker container on one cloud host with a persistent disk, behind HTTPS.

**Implementation notes for the AI.**
- Put the Expo project in `Project-5/campus-navigator-app/`.
- Bundle the BCB Floor 1 room list (`bcb-level-1-destinations.json`) and the clean floor plan image so search works offline. Show the marker for a room using its pixel position on the image.
- Keep saved rooms and the appearance setting on the phone with AsyncStorage.
- Include instructions to run it with `npx expo start` and open it with Expo Go.

See [Project-4/JadaG1_minutes_5.md](../Project-4/JadaG1_minutes_5.md) for the meeting notes about the architecture.
