# DOVIA — To-Do List

DOVIA stands for Daily Organization • Vision • Intent • Action. It is a responsive, browser-only planner for organizing tasks by day, focusing on one task at a time, and celebrating progress.

## Features

- Add tasks, mark them complete, and remove them.
- Filter tasks by all, to-do, or completed; see live counts and daily progress.
- Organize tasks by date with the monthly calendar.
- Open a **dedicated full-page focus session** from any active task.
- Choose 15, 25, or 45 minutes, or set a custom duration from 1 to 180 minutes.
- Start, pause, resume, or end a session. A running session survives page refreshes and completes based on its saved end time.
- Automatically check off the associated task at the end of a focus session, then show a centered DOVIA celebration with the saved name or nickname and a confetti animation.
- Ask for a name or nickname on first visit; update it later from the header. The greeting profile is saved locally.
- Switch between light and dark themes; the choice is remembered on this device.
- Keep the supplied NOTED sticker visible while scrolling, and show the supplied mascot logo and welcome artwork.
- Support desktop and mobile layouts, keyboard access, screen-reader labels, empty states, and reduced-motion preferences.

## Run locally

Open `index.html` in a modern browser, or serve the project with:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Project files

| File | Purpose |
| --- | --- |
| `index.html` | Welcome page, planner, calendar, and task list |
| `style.css` | Shared brand tokens, planner styling, themes, and profile dialog |
| `script.js` | Task interactions, filtering, calendar, progress, and persistence |
| `focus.html` | Dedicated focus-session experience and completion screen |
| `focus.css` | Full-page timer, responsive focus layout, and celebration styles |
| `focus.js` | Duration selection, persistent countdown, and automatic task completion |
| `profile.js` | First-visit name prompt and editable local profile |
| `assets/noted-sticker.jpeg` | Supplied floating sticker image |
| `assets/todo-logo-transparent.png` | Full-resolution background-removed mascot logo |
| `assets/todo-logo-ui.png` | Optimized transparent logo for the header and favicon |
| `assets/study-welcome.jpeg` | Supplied welcome illustration |
| `brand-spec.md` | Visual identity, assets, and interaction notes |

## Data and privacy

The app does not send tasks or profile data to a server. Tasks stay under the existing `daymark.tasks.v1` local-storage key, and the theme remains under `daymark.theme.v1` to preserve earlier data. The profile name, focus session, and one-time completion handoff use `daymark.profileName.v1`, `daymark.focus.v1`, and `daymark.justCompleted.v1`. A running session is saved with an absolute end time so it can be reconciled after refresh or returning to the planner. Clearing browser site data removes saved tasks, preferences, and profile information. Google Fonts are requested for the display and body typefaces; system fallbacks are included.
