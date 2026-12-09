# MAGMA TACHOMETER

**GOVERN THE FIRE. MASTER THE MACHINE.**

**MAGMA TACHOMETER** is a standalone, **frontend-only** 2D HTML5 Canvas and Vanilla JavaScript puzzle-arcade game rendered in an isometric 2.5D perspective across five volcanic industrial levels. It runs directly in a web browser with **no backend server and no database** (all progress and audio/display preferences are persisted locally in `localStorage`).

---

## Project Overview

You operate ancient bronze mechanical stations perched above molten magma rivers and volcanic craters. Navigate across connected station graphs, govern coupled flywheels within safe RPM limits on a calibrated analog tachometer, balance thermal heat and basalt vent lifecycles, and evade your own **exact three-second delayed shadow**.

---

## Game Description & Objectives

Each level challenges you to restore and stabilize volcanic foundry machinery without triggering critical overheating (`100%` heat) or unrecoverable system faults:

1. **Maintain Safe RPM**: Keep active flywheels within the **400–800 RPM** normal operating window (Target: **650 RPM**), avoiding the **850 RPM** warning zone, **1000 RPM** redline, and **1100 RPM** critical overspeed threshold.
2. **Govern Thermal Heat**: Operating above redline builds heat; returning RPM to safe ranges cools the machinery and recovers stability.
3. **Adapt to Volcanic Hazards**: Read deterministic 7-state **Basalt Vent** cycles and **Lava Surges** that periodically block passages or expose temporary basalt crossings.
4. **Evade Your 3-Second Shadow**: After a 3.0-second history collection warmup, your shadow echo replays your exact recorded path 3000 ms later—keep moving to break overlap.
5. **Complete All 5 Levels**: Progress sequentially from the Infernal Kingdom tutorial through the Primordial Caldera to achieve final reactor synchronization.

---

## Gameplay Instructions

### Level 1 — Infernal Kingdom *(Interactive Tutorial)*
- Complete **Lessons 1–7** in order by performing real mechanical and navigation actions:
  1. Understanding the tachometer (`Space` / `F` at `TACH`)
  2. Controlling flywheel speed (`Z` / `X` / `C` lever notches or `[` / `]` gear ratios)
  3. Understanding coupled flywheels (`COUPLED` station)
  4. Redline and overheating recovery
  5. Basalt vent cycles & Fortress Gate Drive
  6. Three-second delayed shadow evasion
  7. Completing the machine (hold Gate Drive stable at 400–800 RPM for 3.0s)
- **Retry Lesson** resets the current lesson's progress; **Skip Lesson** requires confirmation and marks the lesson `SKIPPED` (no mastery awarded). Lesson 7 cannot be skipped.

### Levels 2–5
- **Level 2 — Ashen Rift Valley**: Balance limited shared power (`100%`) between Assembly A and Assembly B at `ST-C` (`<` / `>` or panel buttons) while navigating around periodic lava surges to stabilize both assemblies and activate the Shared Bridge at `ST-D`.
- **Level 3 — Obsidian Clockwork Empire**: Configure Route A and Route B gear tooth ratios at `ROUTER`, engage flywheels in strict order (`FW-WEST` → `FW-NORTH` → `FW-EAST` with `Enter`/`G` or UI button), and trigger the Chain Reaction at `CONSOLE`.
- **Level 4 — Shattered Magma Highlands**: Align moving mechanical bridges at `BRIDGE` and reconnect shaft junctions `J1` and `J2` at `JUNCTION` so all flywheels stabilize and `SEAL` becomes accessible.
- **Level 5 — Primordial Caldera**: Clear five connected reactor stages (Primary drive, Alpha coupled ring, Beta gear ring, Vent/Crust/3s Shadow reach to `TACH`, and Final Reactor Synchronization across all assemblies for 3.0s).

---

## Controls

### Main Menu
- **Navigate**: `W` / `S`, `Arrow Up` / `Arrow Down`, or mouse hover
- **Select / Adjust**: `Enter` / `Space`, `A` / `D` or `Left` / `Right` (in Settings), or Left Click
- **Back**: `Esc` / `Backspace` or click `Back to Menu (Esc)`

### In-Game Navigation & Camera
- **Move Between Connected Stations**: `W` / `A` / `S` / `D` or Left Click a connected station
- **Pan Camera**: `Arrow Keys` or Click-and-Drag on the map
- **Zoom Camera**: Mouse Wheel, `Q` / `E`, `-` / `+`, or the bottom-right `Camera & Viewport` buttons
- **Reset Camera**: `R` or click `Reset (R)`
- **Switch Unlocked Levels**: Keys `1`–`5`

### Mechanical Station & HUD Controls
- **Activate / Deactivate Machine**: `Space` / `F` or click `ACTIVATE / DEACTIVATE MACHINE`
- **Cycle Machines at Station**: `Tab` or click machine tabs in the Control Panel
- **Control Lever (Notch 1 / 2 / 3)**: `Z` / `X` / `C` or click Notch buttons
- **Gear Ratio (1:1 / 2:1 / 3:1)**: `[` / `]` or click Gear buttons
- **Level-Specific Controls**: `,` / `.` (Energy Shift in Level 2, Gear Routing in Level 3, Bridges & Shafts in Level 4, Beta Gear in Level 5), `Enter` / `G` (Engage / Trigger in Level 3), `Backspace` (Restart current stage in Level 5)
- **Mute / Unmute Audio**: `M` or top-bar `MUTE (M)` button
- **Pause / Resume**: `P` / `Esc` or top-bar `PAUSE (P)` button
- **Outcome Overlay**: `Enter` (Next Level / Retry), `R` (Restart), `Esc` (Main Menu)

---

## Features

- **Calibrated Analog Magma Tachometer**: Smoothly damped needle, peak-RPM hold tick, target (`650`) and redline (`1000`) markers, color-coded operating arcs, and live per-machine mini-tachometer in the Control Panel.
- **Coupled Flywheel, Gear & Shaft Physics**: Real-time inertia, external gear tooth ratios (`Driver RPM × Driver Teeth / Driven Teeth` with direction inversion), and 1:1 shaft coupling.
- **Deterministic Volcanic Hazards**: 7-state Basalt Vent lifecycle (`DORMANT` → `PRESSURE_BUILDING` → `WARNING` → `ERUPTION` → `BASALT_CRUSTING` → `FRACTURE` → `REACTIVATION`), periodic Lava Surges, and temporary basalt routes.
- **Exact Three-Second Delayed Shadow**: Millisecond-indexed `MovementHistory` interpolation with breadcrumb trail visualization and overlap hazard detection.
- **5-Level Campaign & Local Persistence**: Sequential unlocks (`Level 1`–`5`), best completion times, tutorial mastery tracking, and customizable audio/atmosphere settings stored locally in `localStorage`.
- **Synthesized Web Audio**: Autoplay-safe Web Audio API synthesizer for volcanic ambient drones and deduplicated mechanical/warning sound effects.
- **Responsive 16:9 Canvas Viewport**: Automatically scales `1280×720` logical space to fit desktop and smaller viewports cleanly with zero backend dependencies.

---

## Technologies Used

- **HTML5** (Semantic viewport, accessible `<canvas>` container, inline SVG icon)
- **CSS3** (Dynamic viewport layout, safe-area padding, responsive framing)
- **Vanilla JavaScript (ES Modules)** (Modular game loop, physics, state management, and UI)
- **HTML5 2D Canvas API** (8-layer isometric 2.5D renderer, analog gauges, particle effects)
- **Web Audio API** (Synthesized ambient soundscape and SFX)
- **Web Storage API (`localStorage`)** (Client-side settings and campaign save data)

---

## Project Folder Structure

```text
MAGMA_TACHOMETER/
├── index.html                      # Entry HTML viewport & canvas container
├── style.css                       # Responsive 16:9 layout & error banner styles
├── config.js                       # Centralized game, physics, camera & level config
├── game.js                         # Application bootstrap & scene registration
├── README.md
├── assets/
│   └── images/                     # Level 1–5 volcanic foundry background artwork
│       ├── level-1.png
│       ├── level-2.png
│       ├── level-3.png
│       ├── level-4.png
│       └── level-5.png
├── src/
│   ├── audio/
│   │   └── soundEvents.js          # Web Audio event profiles & deduplicating dispatcher
│   ├── core/
│   │   ├── AssetLoader.js
│   │   ├── AudioManager.js
│   │   ├── Engine.js
│   │   ├── ErrorReporter.js
│   │   ├── InputManager.js
│   │   ├── saveManager.js
│   │   ├── SceneManager.js
│   │   ├── settingsManager.js
│   │   └── StorageManager.js
│   ├── data/
│   │   └── levelData.js            # 2D station graphs, machinery, vents, surges & bridges
│   ├── effects/
│   │   └── Atmosphere.js           # Menu drifting embers, smoke & forge vignette
│   ├── game/
│   │   ├── chainReactionSystem.js
│   │   ├── crustSystem.js
│   │   ├── energyDistributor.js
│   │   ├── feedbackManager.js
│   │   ├── finalSynchronization.js
│   │   ├── flywheelSystem.js
│   │   ├── gearRoutingSystem.js
│   │   ├── gearSystem.js
│   │   ├── hazardManager.js
│   │   ├── heatSystem.js
│   │   ├── lavaSurgeSystem.js
│   │   ├── lessonManager.js
│   │   ├── levelObjectiveManager.js
│   │   ├── machineComponents.js
│   │   ├── machineManager.js
│   │   ├── movementHistory.js
│   │   ├── movingBridgeSystem.js
│   │   ├── pathManager.js
│   │   ├── pauseManager.js
│   │   ├── playerController.js
│   │   ├── progressionManager.js
│   │   ├── reactorManager.js
│   │   ├── reactorStageManager.js
│   │   ├── routeAccessManager.js
│   │   ├── rpmController.js
│   │   ├── sequenceManager.js
│   │   ├── shadowSystem.js
│   │   ├── shaftNetworkSystem.js
│   │   ├── shaftSystem.js
│   │   ├── stabilitySystem.js
│   │   ├── stationInteraction.js
│   │   ├── stationManager.js
│   │   ├── tutorialManager.js
│   │   └── ventSystem.js
│   ├── levels/
│   │   ├── level1.js               # Infernal Kingdom (7-lesson tutorial)
│   │   ├── level2.js               # Ashen Rift Valley
│   │   ├── level3.js               # Obsidian Clockwork Empire
│   │   ├── level4.js               # Shattered Magma Highlands
│   │   └── level5.js               # Primordial Caldera
│   ├── math/
│   │   └── IsoProjection.js        # 2D <-> isometric 2.5D projection math
│   ├── render/
│   │   ├── animationManager.js
│   │   ├── backgroundFallback.js
│   │   ├── Camera2D.js
│   │   ├── DepthSorter.js
│   │   ├── effectsManager.js
│   │   ├── IsoRenderer.js
│   │   ├── machineryRenderer.js
│   │   └── particleSystem.js
│   ├── scenes/
│   │   ├── BootScene.js
│   │   ├── LevelPlaceholderScene.js
│   │   └── TitleScene.js
│   └── ui/
│       ├── controlPanel.js
│       ├── hud.js
│       ├── levelSelect.js
│       ├── resultsScreen.js
│       ├── tachometerGauge.js
│       └── uiComponents.js
└── tests/
    ├── testRunner.html             # Browser test runner (15 suites, 59 tests)
    ├── runTests.mjs                # Headless Node.js test runner
    ├── animationEffectsTests.js
    ├── audioTests.js
    ├── basaltVentTests.js
    ├── coreSystemsTests.js
    ├── coupledFlywheelTests.js
    ├── hudFeedbackTests.js
    ├── inputTests.js
    ├── level1Tests.js
    ├── level2Tests.js
    ├── level3Tests.js
    ├── level4Tests.js
    ├── level5Tests.js
    ├── progressionTests.js
    ├── shadowTests.js
    └── tachometerTests.js
```

---

## How to Run Locally

Because the game uses standard ES Modules (`<script type="module">`), serve the repository folder over any local static HTTP server (no backend or build step required):

```bash
# Option 1: Python built-in static server
python -m http.server 8123

# Option 2: Node.js static server
npx serve -l 8123
```

Then open `http://localhost:8123` in any modern desktop or mobile browser.

---

## Testing Instructions

### Browser Test Runner
With the local static server running, open:
- `http://localhost:8123/tests/testRunner.html`

All **15 automated test suites (59 tests)** execute directly in the browser and display a pass/fail summary.

### Headless CLI Runner (Node.js)
```bash
node tests/runTests.mjs
```

---

## Future Improvements

- Additional volcanic foundry challenge levels or custom sandbox RPM/vent presets.
- Optional keyboard remap configuration saved in `localStorage`.
- Exportable local best-time summary / speedrun split display per level.
- Dedicated on-screen directional D-pad controls for mobile touch play.
