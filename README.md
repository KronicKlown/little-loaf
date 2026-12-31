# Little Loaf

A hand-illustrated sourdough companion game. Name a starter, learn to read its rise, take it on a picnic, and bake together.

[Play Little Loaf](https://little-loaf-penelope.vercel.app/)

## Run locally

From this directory run `python3 -m http.server 8080` and open http://localhost:8080 in a browser. No package install, build command, API keys, or external asset service is required.

## Project layout

- `index.html` loads the classic scripts in order.
- `game.js` handles the kitchen, jar, feeding, baking, and browser saves.
- `together.js` handles picnics, training, sound effects, and photos.
- `living.js` manages behavior, incidents, items, family, and daily rituals.
- `rolls.js` contains the spiced roll workshop.
- `atelier.js` renders starter texture, the bakery window, and the rise explorer.
- `journal.js` handles the menus and starts the game.
- Artwork and audio sit alongside the scripts.

## Quick checks

Open `/?practice=welcome` for starter selection, `/?practice=rise` for the rise explorer, `/?practice=oops` for cleanup, or `/?practice=rolls` for the workshop. These routes leave the regular save untouched.

## Deployment

Serve the repository root as a static site on Vercel with the Other framework preset. The game stores progress under `littleLoafV1` in local storage. Saves belong to the browser and origin. Changing the hostname starts a separate save.
