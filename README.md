# Multiverse Index

A React + Vite explorer for the [Rick and Morty API](https://rickandmortyapi.com/api/character). Scroll the multiverse two beings at a time, search across dimensions, and watch a UFO drift by.

![Multiverse Index screenshot](screenshots/app.png)

## Features

- **Two characters at a time** — fetches `/character/{n},{n+1}` with infinite, scroll-snap panels
- **Alternating layout** — image right / details left, flipped on each next panel
- **Portal search** — debounced `?name=` lookup, paginated 2-at-a-time
- **UFO ship** — glides across the screen as you scroll

## Run

```bash
npm install
npm run dev
```

Open the printed localhost URL (default http://localhost:5173/).

## Build

```bash
npm run build     # production bundle → dist/
npm run preview   # serve the built bundle locally
```

## Project structure

| Path | Role |
| --- | --- |
| `src/App.jsx` | State, pagination cursor, search, scroll logic |
| `src/api.js` | API helpers |
| `src/components/CharacterPanel.jsx` | One full-viewport character panel |
| `src/components/SearchBar.jsx` | Portal search input |
| `src/components/Ship.jsx` | The UFO |
| `src/index.css` | Theme, keyframes, layout (accent: `--accent`, default `#7ef0c8`) |

## Tech

React 18 · Vite 5 · Rick and Morty REST API
