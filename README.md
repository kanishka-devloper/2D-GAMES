# Bioluminescent Reef: Autoclave Network Control

A self-contained, five-level underwater network puzzle built with HTML5 Canvas
and vanilla JavaScript. Route energy through the reef, stabilize the autoclave,
and restore the network before time or pressure runs out.

## Project overview

The player connects energy nodes along predefined rails, then keeps the
network's objective conditions satisfied while sterilization progresses.
Later sectors add charge matching, pressure regulation, countdowns, and tidal
gates. The game runs directly in a modern browser and does not need a build step
or third-party libraries.

## Objective

Complete the mission shown in the HUD for each sector. Create valid node
connections, preserve charge where required, keep pressure within its safe
range, and time routes through moving gates. Completing a sector unlocks the
next one. Progress and preferences are saved in the browser.

## Features

- Five distinct, progressively challenging levels with sequential unlocks and
  replay support.
- Layered, level-specific Canvas scenery, energy nodes, rails, and barriers:
  bright shallow reef light and reef fish in Sector 1, electric currents in
  Sector 2, deep-sea organisms and pressure-depth rings in Sector 3, tidal
  flows and barrier pylons in Sector 4, and an advanced bioluminescent network
  atmosphere in Sector 5.
- Cached reef backdrops, bioluminescent coral and node lighting reactive to
  sector restoration, swimming fish schools, drifting bubbles, pooled effect
  particles, and non-blocking environmental events.
- Subtle level-introduction transitions and environmental motion that respects
  the operating system's reduced-motion preference.
- Node selection and constrained dragging with rail endpoints that follow.
- Charge matching and reserve requirements in later levels.
- Pressure regulation, sterilization progress, timers, and tidal barriers.
- Introduction screen, story briefings for each campaign sector, a five-level
  preview, interactive instructions, settings, credits/project showcase,
  progress dashboard, pause, and victory screens.
- A connected five-sector campaign story with skippable briefings,
  story-aware transitions, and a final narrative conclusion.
- One optional, clickable reef discovery and one inspectable environmental reef
  feature per campaign sector, saved in the Field Journal with locked story
  records and per-level mission progress.
- Two optional side missions per sector, based on existing discovery, routing,
  charge-reserve, and timer mechanics. Score rewards are claimed once and never
  gate campaign progression.
- Game Modes screen offering Single Player Campaign, turn-based Local Co-op
  (Player 1 Arrows/Enter/H/E, Player 2 WASD/F/Q/R) with a Team Progress
  dashboard, co-op missions/challenges/achievements, and no-save Practice mode.
- Seven event-based achievements, unlocked only by their corresponding valid
  gameplay events or sector completions.
- Easy, Normal, and Hard difficulty modes that adjust level timers, hint
  allowances, and supported resource limits.
- Optional adaptive assistance that responds to recent failures and slower
  clears between dives without changing the selected difficulty. It can be
  disabled in Settings.
- Contextual, difficulty-limited hints and a three-star result rating based on
  hint use, connection efficiency, and remaining time.
- Consecutive-connection combo feedback with capped score bonuses.
- An optional date-seeded daily challenge with repeatable standard, mirrored,
  vertical-flip, or rotated layouts, a rotating bonus objective, and a one-time
  daily reward. It does not change campaign progression.
- Persistent campaign statistics for attempts, completions, successful
  connections, failures, hints, stars, average clear time, success rate,
  total playtime, retries, mistake breakdowns, and per-level best performance.
  Daily challenge completions and bonus rewards are tracked separately.
- Personalized recommendations, suggested challenges, dismissible contextual
  tips, and replay progress indicators on the Progress and Level Select screens.
- Seeded layout variations validated against level connection, charge,
  reserve, and route requirements before use.
- Responsive 1280×720 logical canvas scaling.
- Saved 100%, 90%, and 80% display-scale preferences without changing the
  logical game resolution.
- Synthesized underwater ambience and event-based bubble, connection,
  achievement, completion, and victory cues. Audio starts only after user
  interaction and follows saved sound, music, and volume settings.
- Local browser save data for level progression, difficulty, daily challenge,
  story discoveries, side-mission rewards, achievements, level ratings,
  statistics, audio preferences, and display scale.

## Levels

| Level | Name | Challenge |
| --- | --- | --- |
| 1 | Reef Awakening | Learn basic energy-node connections. |
| 2 | Charged Currents | Match charge types and preserve the charge reserve. |
| 3 | Pressure Depths | Route through the regulator and sterilize before time expires. |
| 4 | Tidal Barriers | Time connections around moving gates. |
| 5 | The Final Autoclave | Combine charge, pressure, timing, and network-routing challenges. |

## Technologies

- HTML5 and the Canvas 2D API
- CSS3
- Vanilla JavaScript
- Web Audio API
- `localStorage`

## Project structure

```text
.
├── .gitignore
├── README.md
├── index.html
├── style.css
├── game.js
├── hud.js
├── level-config.js
└── assets/
    ├── images/
    │   └── favicon.svg
    ├── sounds/
    │   └── .gitkeep
    └── sprites/
        └── .gitkeep
```

The sounds and sprites folders are placeholders. The only image asset is the
original SVG favicon; reef graphics are drawn by Canvas code, and audio is
synthesized in the browser.

## Installation

There are no package dependencies to install. Clone the repository:

```sh
git clone https://github.com/kanishka-devloper/2D-GAMES.git
cd 2D-GAMES
```

## Run locally

From the project root, start a static web server:

```sh
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) in a modern browser. You
can also open `index.html` directly, but a local server more closely matches
deployment. Audio begins only after a click or other user interaction.

## Gameplay controls

1. Choose **Start Game** to open the first available sector's story briefing,
   or open **Level Select** to replay an unlocked sector. Begin the mission or
   skip the story text before diving.
2. Click two nodes to attempt a connection. Connections are limited to the
   rails configured for the current level.
3. Click the endpoints of an active connection again to disconnect it.
4. Drag nodes to reposition them within the playable area. Invalid moves are
   rejected.
5. Follow the objective and telemetry panels. Depending on the sector, match
   charges, manage pressure and reserve, watch the timer, or wait for gates.
6. Use **Pause Dive** to pause. **Settings** adjusts audio, display scale, and
   adaptive assistance, or resets progression; reset confirmation preserves
   audio, display, difficulty, and adaptive-assistance preferences.
7. Choose **Easy**, **Normal**, or **Hard** in Settings. Hint allowances are 3,
   2, and 1 per run, respectively. Hints describe a current objective without
   providing a complete route.
8. Use **Hint** for a contextual hint. Successful consecutive connections
   build a combo; an incorrect connection or disconnect resets it.
9. **Daily Challenge** offers a UTC-date-seeded level and optional bonus
   objective. The bonus can be replayed, but its reward is claimed only once
   per day; daily records do not change campaign completion or unlocks.
10. **Progress** shows completed sectors, highest unlocked sector, best score,
    completion percentage, level stars, campaign performance statistics, and
    earned achievements. The game tracks a best score, not a cumulative
    campaign score.
11. **Credits** contains the project overview and technical showcase. No
   developer name or third-party assets are identified in the project.
12. During a dive, click the glowing discovery marker or environmental reef
    feature (or focus the canvas and press **E** / **R** in co-op) to log it.
    Open **Field Log** to read unlocked story entries, discoveries, reef
    features, main missions, and optional side-mission status. The journal
    pauses an active dive and resumes it when closed.
13. During a dive, focus the game canvas and use **Arrow keys** to move node
    focus, **Enter** or **Space** to select, **H** to request a hint, and
    **Escape** to pause or resume. The on-screen controls remain available.

Progress is stored per browser and site origin. A local save does not
automatically carry over to the GitHub Pages origin.

## GitHub Pages deployment

This is a static site: `index.html` is at the repository root, all referenced
files use relative paths, and no build step is required. It is compatible with
GitHub Pages using the root of the `main` branch:

1. On GitHub, open the repository's **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch `main` and folder `/(root)`, then save.
4. Wait for the Pages deployment to finish and open the URL GitHub reports.
5. Verify the game loads, level progression works, and the browser console has
   no errors.

Expected URL for this repository, **not yet verified as live**:
`https://kanishka-devloper.github.io/2D-GAMES/`

No deployment was initiated as part of this preparation.

## Automated regression tests

A zero-dependency regression suite in `tests/regression.js` verifies puzzle
solvability, five-level campaign progression, all three difficulty modes,
discoveries/clues, achievements, and corrupted save-data recovery:

```sh
/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc tests/regression.js
```

## Browser requirements

Requires a modern desktop or mobile browser with HTML5 Canvas 2D, ES2020
JavaScript, `localStorage`, and Web Audio API support (Chrome, Edge, Firefox,
or Safari).

## Future improvements

- Add optional, properly licensed authored music or field recordings if
  desired.
- Extend keyboard-only gameplay beyond node selection and pause controls.
- Add additional visual settings while retaining the lightweight static setup.

## Credits and asset acknowledgements

No developer name or third-party image, sprite, sound, font, or library assets
are identified in the project materials. The underwater visuals are rendered
with Canvas and CSS; ambient audio and effects are synthesized with the Web
Audio API. A distribution license has not been selected for this project; add
an appropriate `LICENSE` file before granting reuse rights.
