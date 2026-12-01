# DOVIA — To-Do List

DOVIA stands for **Daily Organization • Vision • Intent • Action**. It is a browser-only planner for organizing tasks by day, focusing on one task at a time, and celebrating daily progress.

## Page flow and features

- Start with a welcoming hero; scroll to five feature stories, then the monthly calendar and To-Do List.
- Add tasks, assign dates, mark them complete, filter the list, and review daily progress.
- Open a dedicated focus page from any active task. Choose 15, 25, or 45 minutes, or a custom 1–180 minute duration.
- At the end of a focus session, the task is marked complete and an encouraging trophy celebration appears. Completing the last task for today shows a similar daily-wins screen with a Continue action.
- Switch between light and dark themes; the choice is remembered on this device.
- Open the optional Portfolio to see a name, selected character photo (if added), current level, completed tasks, daily progress, streak, recent wins, and milestones.
- No account or setup is required. A nickname and optional character image may be added later from the profile button; the image is resized and stored locally.
- Tasks and profile data stay in the browser. The app does not send them to a server.
- The supplied NOTED sticker remains visible while scrolling.

## Run locally

Open `index.html` in a modern browser, or serve the project with:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Project files

| File | Purpose |
| --- | --- |
| `index.html` | Landing page, feature stories, calendar, To-Do List, FAQ, and daily celebration |
| `style.css` | Brand tokens, landing layout, planner styles, themes, profile dialog, and daily celebration |
| `script.js` | Task interactions, calendar, progress, and persistence |
| `profile.js` | Optional nickname and local character-photo profile |
| `portfolio.html` | Optional user progress portfolio |
| `portfolio.css` / `portfolio.js` | Portfolio design, level, activity, and completion stats |
| `focus.html` / `focus.css` / `focus.js` | Dedicated focus timer and task-completion celebration |
| `assets/dovia-list-layers-icon.png` | DOVIA mark |
| `assets/dovia-study-scene.jpeg` | Hero illustration with planning scene |
| `assets/features/` | Five compressed feature illustrations |
| `assets/noted-sticker.jpeg` | Persistent sticker artwork |
| `brand-spec.md` | Brand identity and page-flow notes |

## Local data

The app reuses `daymark.tasks.v1` and `daymark.theme.v1` to preserve existing browser data. The optional profile uses `daymark.profileName.v1` and `daymark.profileAvatar.v1`; uploaded character images are resized before being stored on-device. Focus sessions and one-time completion notices use `daymark.focus.v1` and `daymark.justCompleted.v1`. Clearing browser site data removes locally saved tasks, preferences, and profile information.
