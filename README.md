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
