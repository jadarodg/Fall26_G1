## Project 4

## Jada Rodgers_G1

## Meeting 5 — Thursday, Oct 22, 11:00 AM–12:00 PM | Duration: 1 hour

### Issues discussed

**1. What is an architecture, and what are the three major templates?**
The architecture is the high-level structure of the system: its major parts and how they talk to each other. The three templates we covered are Client-Server, Layered (three-tier), and MVC (Model-View-Controller).
Campus Navigator is Client-Server and layered: a React front end (presentation) calls a back-end API (logic), which reads a database (data).

**2. What is cloud-based software?**
Software that runs on remote servers and is used over the internet instead of being installed locally. Campus Navigator is cloud-based: the front end and the API run in the cloud, and users reach them from a phone or browser.

**3. What is Docker and a container?**
Docker is the tool that packages an app with everything it needs to run. A container is one running, isolated copy of that package, so it runs the same on every machine.

**4. What is a daemon and an image?**
The Docker daemon is the background service that builds images and starts, stops, and manages containers. An image is the read-only blueprint a container is created from. Image = recipe, container = the dish.

**5. What are the major components?**

1. Front end (React): the screens the user sees.
2. Back-end API (Garret): handles requests and returns building and room data.
3. Database: stores buildings, floors, and locations.

**6. Sub-components inside each major component**

- Front end: Home/Search screen (Amirah), Building detail/floor selection screen, Floor 1 location list screen, Settings screen, shared parts (tab bar, icons, toast messages), and the router that moves between screens.
- Back-end API: routes (GET /api/buildings/search, /api/buildings/:id, /api/buildings/:id/floors, /api/floors/:floorId/locations), request handling and validation, and the data-access layer that talks to the database.
- Database: Buildings, Floors, and Locations tables.

**7. How is the database used? Local or shared?**
Shared. One cloud database holds the building and room data for all users, and only the back-end API reads it; the front end never touches it directly. User preferences such as the accessible-routes setting stay local on the device. **(confirm database type with Garret)**

**8. What is inside our containers?**

- Front-end container: the built React files served by a web server such as nginx.
- Back-end container: the API code and its dependencies, running on Node.
- Database: its own container, or a managed cloud database. **(confirm)**

### Next steps

- Each member documents one component, how it uses the database, and its files.
- Each member defines the structure of one table.
- Next meeting: everyone reports status on their assigned items.

### Task assignment

| Member | Component                                                 | Database usage and files                                                  | Table structure |
| ------ | --------------------------------------------------------- | ------------------------------------------------------------------------- | --------------- |
| Jada   | Front end (Building detail, Floor list, Settings screens) | Calls the API only, no direct database access. Files: `Nav FrontEnd/src/` | Floors          |
| Garret | Back-end API                                              | Reads from the database through the data-access layer. Files: API routes  | Locations       |
| Amirah | Home/Search screen                                        | Search calls /api/buildings/search. Files: `HomeScreen.jsx`, `home.css`   | Buildings       |
