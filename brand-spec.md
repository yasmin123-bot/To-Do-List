# DOVIA — brand and page structure

DOVIA means **Daily Organization • Vision • Intent • Action**. The visual direction follows the latest supplied DOVIA symbol and centered-navigation reference: deep-green and warm-cream dark mode, a light paper-and-emerald mode, mint details, a staged first-visit welcome, a feature story on scroll, then the working planner.

## Identity assets

- Latest supplied DOVIA symbol reference: `assets/brand/dovia-logo-reference.png`
- Supplied header and navigation layout reference: `assets/brand/dovia-header-reference.png`
- DOVIA symbol used in the onboarding header, homepage, Portfolio, focus page, and favicon: `assets/dovia-logo-mark.png`
- Homepage planning illustration (notebook, focus timer, and coffee): `assets/dovia-planner-illustration.png`
- Dark-green-background variation used to blend the planner illustration into the hero without a surrounding card: `assets/dovia-planner-illustration-dark-solid.png`
- Clear, user-supplied illustration used for the light theme: `assets/dovia-planner-illustration-light.jpeg`
- Six supplied selectable characters (3 boys + 3 girls): `assets/characters/`
- Five feature illustrations: `assets/features/`
- Existing supplied mascot and NOTED sticker: `assets/todo-logo-ui.png`, `assets/todo-logo-transparent.png`, `assets/todo-logo.jpeg`, and `assets/noted-sticker.jpeg`
- Daily and focus completion screens use the same DOVIA palette and accessible foreground colors.

## Typography and color

- Latin: **Plus Jakarta Sans**.
- Arabic: **Tajawal**.
- Deep Green: `#073D32`
- Mint Green: `#70C6A6`
- Cream: `#F4F1E8`
- Light Mint: `#D5F0E4`
- Dark palette: deep green `#052F27` page, `#073D32` surfaces, warm cream `#F4F1E8` text, mint `#70C6A6` accents, and light mint `#D5F0E4` for readable emphasis. Light palette: warm paper backgrounds, emerald text and controls, and soft mint illustration accents.

## First-visit flow and page structure

1. A welcome screen showing the DOVIA wordmark and full tagline.
2. A nickname screen; nickname is optional and stored only in this browser.
3. A character screen with the six supplied choices, grouped as boys and girls; skipping remains available.
4. Main homepage hero with the planner illustration, then the feature story on scroll.
5. Planner section with progress summary, monthly calendar, and To-Do List.
6. FAQ and persistent NOTED sticker.
7. Portfolio page showing the saved nickname and selected character, current level, completed tasks, daily progress, completion history, and milestones.

## Profile, privacy, and completion

No account or server-side profile is created. On first visit, DOVIA presents the three welcome/personalization screens in sequence; name and character can be skipped, and the character can be changed later. The six supplied character files are mapped by their current labels; older uploads in the workspace are not used as missing character choices without a reliable gender/identity mapping. Uploaded profile images are resized before local storage.

Tasks retain the existing `daymark.tasks.v1` key. The legacy `daymark.theme.v1` key is preserved and pinned to `dark`. Nickname and character continue to use `daymark.profileName.v1` and `daymark.profileAvatar.v1`; onboarding completion is stored separately as `daymark.onboardingComplete.v1`. Completing the last task dated today shows the in-page success screen with “You did it!” and “One more win. One step ahead.”; finishing a focus timer retains the dedicated focus celebration.
