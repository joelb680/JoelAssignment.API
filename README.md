# Person Registration & Map Drawing

A small full-stack app where you register a person, draw a shape on a Google Map, and save both together. You can then browse everyone you've saved, open any single record to see its shape drawn back on a map, and delete records you no longer want.

Built as my submission for the .NET full-stack assessment.

## What it does

The app is split across three pages:

- **Register** – a form for the person's name, phone, and email, alongside a Google Map you can draw a polygon, rectangle, or circle on. Hit submit and the person and their drawing are saved together.
- **Records** – a table of everyone saved so far. Each row has a button to view that person in detail, and a delete button (with a confirmation prompt, so you don't wipe something by accident).
- **Detail** – a single person's details with their saved shape redrawn on a map, so you can actually see what they drew rather than just reading coordinates.

## Tech I used

- **Frontend:** React (with Vite) and the official `@vis.gl/react-google-maps` library, with React Router for the three pages.
- **Backend:** ASP.NET Core Web API on .NET 10, in C#.
- **Database:** SQLite via Entity Framework Core, using a Code First approach.
- **Maps:** Google Maps JavaScript API.
- **API testing:** Swagger, which made it easy to test the backend on its own before the frontend existed.

## How it's structured

I went with a layered backend split into three projects rather than a single one, to keep responsibilities separate:

```
JoelAssignment/
├── JoelAssignment.API/        Web API – controllers (thin) + a service layer for the logic
├── JoelAssignment.DTO/        Data transfer objects, with validation rules
├── JoelAssignment.Database/   EF Core entities (Person, MapDrawing) and the DbContext
├── frontend/                  The React app
└── JoelAssignment.slnx
```

The assessment showed a `backend/ frontend/` layout as an example. I kept the React app in `frontend/` but used the three .NET projects above as the backend, since the layered separation reads more clearly. The API project depends on the DTO and Database projects; those two depend on nothing.

## The API

| Method | Endpoint | What it does |
| ------ | -------- | ------------ |
| POST | `/api/persons` | Save a person + their drawing |
| GET | `/api/persons` | Get everyone |
| GET | `/api/persons/{id}` | Get one person |
| DELETE | `/api/persons/{id}` | Delete a person (and their drawing) |

Everything goes back and forth as JSON. Validation lives in two places on purpose: in the React form so you get instant feedback, and on the server (via DTO attributes) because you can't really trust whatever the client sends.

## The database

It's Code First, so the C# entity classes are the source of truth and the database is generated from them. On the very first run, `EnsureCreated()` builds the SQLite file and tables automatically — no manual migration step needed.

The two tables:

- **Person** – Id (GUID), Name, PhoneNumber, Email, CreatedAt
- **MapDrawing** – Id (GUID), PersonId (foreign key), ShapeType, GeometryJson, CreatedAt

The shape's geometry is stored as a JSON string in a single column. Different shapes naturally need different data — a circle is a centre and radius, a polygon is a list of points — so keeping it as JSON in one column was simpler than trying to force every shape into the same set of columns. Deleting a person cascades to their drawing, so there are no orphaned rows.

## Running it locally

You'll need the .NET 10 SDK (I used Visual Studio 2026), Node.js, and a Google Maps API key with the Maps JavaScript API enabled.

**1. Backend** – open `JoelAssignment.slnx`, set `JoelAssignment.API` as the startup project, and run it (F5). The database creates itself on first run. The API comes up at `https://localhost:7255`, and Swagger is at `https://localhost:7255/swagger`.

**2. Google Maps key** – create a file at `frontend/.env` with:

```
VITE_GOOGLE_MAPS_API_KEY=your_key_here
```

I deliberately kept the key out of the repo (it's git-ignored) for security reasons — so you'll need to drop in your own. For local use the key can be restricted to `http://localhost:5173`.

**3. Frontend**

```
cd frontend
npm install
npm run dev
```

It runs at `http://localhost:5173`.

One thing worth knowing: start the backend before the frontend. The frontend calls the API, so if the API isn't up yet you'll get a "failed to fetch". If a change ever doesn't show up in the browser, a hard refresh (Ctrl+Shift+R) usually sorts it.

## A few decisions worth explaining

- **Drawing approach.** The brief suggested the Google Drawing Manager or an HTML5 canvas overlay. The Drawing Manager is deprecated and on its way out, and a canvas overlay captures screen pixels rather than real map coordinates. So I used the native Google Maps shape classes (Polygon, Rectangle, Circle) with my own click handlers instead. The upshot is the drawings are stored as genuine lat/lng coordinates, which is what made it straightforward to redraw a saved shape back onto the map on the detail page.
- **EnsureCreated over migrations.** The schema here is small and stable, so automatic initialisation was the simpler choice and still satisfies the "create the schema on first run" requirement. For something with an evolving schema I'd reach for migrations.
- **DTOs separate from entities.** The incoming DTO doesn't include the Id or timestamp — the server sets those — so the client can't set fields it shouldn't.

## What's done and what isn't

Done: the registration form with validation, map drawing for all three shapes, saving with the geometry and timestamp, the records list, deleting, and the detail page that redraws the saved shape.

I left the bonus items out to keep the core solid and working: authentication, Docker, unit tests, freehand drawing, shape editing, CI/CD, deployment, and dark mode.

## Time spent

Roughly 5–10 hours all in, including the environment setup (Visual Studio, Node, the Google Cloud key), building the backend and frontend, the multi-page restructure, styling, and writing this up.
