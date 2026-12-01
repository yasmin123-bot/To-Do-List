# DOVIA — visual reference

DOVIA stands for Daily Organization • Vision • Intent • Action. The interface keeps a warm, editorial planner style. The user-supplied mascot logo is the recognizable mark; the welcome illustration and the persistent NOTED sticker are supplied assets. The header pairs the logo and DOVIA name with the expanded name centered above the page.

## Assets

- Transparent, full-resolution logo: `assets/todo-logo-transparent.png`
- Optimized transparent logo for header and favicon: `assets/todo-logo-ui.png`
- Welcome artwork: `assets/study-welcome.jpeg`
- Floating sticker: `assets/noted-sticker.jpeg`
- Original supplied mascot source: `assets/todo-logo.jpeg`

## Typography and palette

Fraunces is the organic display face for the hero and headings; DM Sans is the interface face. Georgia and Helvetica Neue/sans-serif fallbacks remain in `style.css`. The light and dark palettes are defined by shared CSS custom properties and the `html[data-theme="dark"]` block. New components use those tokens rather than introducing unrelated surface colors.

## Interaction

The monthly calendar selects the day whose tasks and progress are shown. Each active task opens a separate full-screen focus page with 15-, 25-, or 45-minute presets and a custom 1–180 minute duration. The session can be paused, resumed, or ended; its end time is stored locally so reloads do not reset a running countdown. At zero, the associated task is marked complete in the existing task store and the focus page shows a centered DOVIA celebration, the expanded name, a personalized Arabic “برافو يا [name]!” message, and a short confetti animation.

On first visit, a required dialog asks for the user's name or nickname; the value is stored on-device and can be changed from the header. Tasks and theme remain in their existing `daymark.*` stores; the profile and active timer use separate local-storage keys. No task or profile data is sent to a server. Respect `prefers-reduced-motion` and keep the focus flow usable with keyboard and assistive technology.
