# DOVIA — To-Do List

DOVIA stands for **Daily Organization • Vision • Intent • Action**. It is a browser-only planner for organizing tasks by day, focusing on one task at a time, and celebrating daily progress.

## First visit and planner flow

- First visit opens three screens in order: DOVIA welcome, optional nickname, then character selection. The nickname and character can be skipped; this is local personalization, not an account or sign-in.
- Choose from six supplied characters (three boys and three girls), or later upload a personal image from the profile dialog. The Portfolio reflects the saved name and selected character.
- The homepage begins with the planner illustration (task list, timer, and coffee) on a deep-green background matched to the hero, without a surrounding card; scrolling reveals five feature stories, then the monthly calendar and To-Do List.
- Add tasks, assign dates, mark them complete with a visual celebration and a soft chime, filter the list, and review daily progress.
- Open a dedicated focus page from any active task. Choose 15, 25, or 45 minutes, or a custom 1–180 minute duration.
- The focus timer counts down live. At the end of a focus session, a distinct chime plays, the task is marked complete, and an encouraging trophy celebration appears. Completing the last task for today shows a similar daily-wins screen with a Continue action.
- Switch between Arabic and English; the page direction, dates, labels, and dynamic progress copy follow the selected language. Choose a light paper-and-emerald palette or the deep-green dark palette. Language and theme preferences persist across the planner, focus timer, and Portfolio.
- Open the Portfolio to see the local profile, current level, completed tasks, daily progress, streak, recent wins, and milestones.
- Tasks and profile stay in this browser. The app does not send them to a server. The supplied NOTED sticker remains visible while scrolling.

## Run locally

Open `index.html` in a modern browser, or serve the project with:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Project files

| File | Purpose |
| --- | --- |
| `index.html` | Three-step first-visit flow, landing page, feature stories, calendar, To-Do List, FAQ, and daily celebration |
| `style.css` | Shared light/dark brand tokens, language controls, RTL support, onboarding gallery, landing layout, planner, profile dialog, and daily celebration |
| `preferences.js` | Persisted Arabic/English and theme switching, translations, and direction-aware page updates |
| `feedback.js` | Soft Web Audio chimes for completing a task and finishing a focus session |
| `onboarding.js` | First-visit welcome, nickname, and character sequence |
| `script.js` | Task interactions, calendar, progress, and persistence |
| `profile.js` | Local nickname, six character choices, optional image upload, and profile sync |
| `portfolio.html` | Personal progress portfolio |
| `portfolio.css` / `portfolio.js` | Portfolio design, level, activity, and completion stats |
| `focus.html` / `focus.css` / `focus.js` | Dedicated focus timer and task-completion celebration |
| `assets/dovia-logo-mark.png` | Latest user-supplied DOVIA symbol used in the site headers and favicons |
| `assets/brand/dovia-logo-reference.png` | Original user-supplied logo symbol reference |
| `assets/brand/dovia-header-reference.png` | User-supplied header screenshot showing the centered navigation layout |
| `assets/dovia-planner-illustration.png` | User-supplied homepage illustration of a planner, timer, and coffee |
| `assets/dovia-planner-illustration-dark-solid.png` | Dark-green-background variation used to blend the hero illustration into the page without a separate card |
| `assets/dovia-planner-illustration-light.jpeg` | Clear user-supplied illustration used for the light theme |
| `assets/characters/` | Six user-supplied character portraits, grouped three boys / three girls |
| `assets/features/` | Five feature illustrations |
| `assets/noted-sticker.jpeg` | Persistent sticker artwork |
| `brand-spec.md` | Brand identity, assets, color roles, and page flow |

## Local data

The app reuses `daymark.tasks.v1` and `daymark.theme.v1` to preserve existing browser data. Language is stored in `dovia.language.v1`; the theme preference is stored in `daymark.theme.v1`. The profile uses `daymark.profileName.v1` and `daymark.profileAvatar.v1`; first-visit flow completion is stored separately in `daymark.onboardingComplete.v1`. Uploaded character images are resized before being stored on-device. Focus sessions and one-time completion notices use `daymark.focus.v1` and `daymark.justCompleted.v1`. Clearing browser site data removes locally saved tasks, preferences, and profile information.
