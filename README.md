# Daymark — To-Do List

A focused, responsive task list for planning the day one step at a time. Daymark runs entirely in the browser: no framework, build step, account, or server required.

## Features

- Add tasks, mark them complete, and remove them.
- Filter the list by all, to-do, or completed tasks.
- See live task counts and completion progress.
- Keep tasks between visits with browser `localStorage`.
- Use the interface on desktop and mobile, with keyboard and screen-reader support.
- Respect reduced-motion preferences and provide clear empty states.
- Keep the supplied “NOTED” sticker visible as a small floating element while scrolling.
- Show the supplied mascot image as the logo and on a welcome screen before the task list.

## Run locally

Open `index.html` in a modern browser. For a local web server, run:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Project files

| File | Purpose |
| --- | --- |
| `index.html` | Semantic page structure and metadata |
| `style.css` | Responsive styles and design tokens |
| `script.js` | Task interactions, filtering, progress, and persistence |
| `assets/noted-sticker.jpeg` | Supplied floating sticker image |
| `assets/todo-logo.jpeg` | Supplied mascot used as the header logo, browser icon, and welcome illustration |

## Data and privacy

Tasks are stored in this browser on this device under the `daymark.tasks.v1` local-storage key. The app does not send task data to a server. Clearing browser site data removes saved tasks. Google Fonts are requested for the display and body typefaces; system fallbacks are included.

## Customization

The visual palette, typography, spacing, and corner radii are declared as CSS custom properties near the top of `style.css`. Update `STORAGE_KEY` in `script.js` only if you intentionally want to start a separate saved task list.
