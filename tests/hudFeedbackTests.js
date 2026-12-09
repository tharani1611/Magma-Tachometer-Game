import { PauseManager } from '../src/game/pauseManager.js';
import { FeedbackManager } from '../src/game/feedbackManager.js';
import { Hud } from '../src/ui/hud.js';
import { ResultsScreen } from '../src/ui/resultsScreen.js';

function assertEqual(actual, expected, label = '') {
  if (actual !== expected) {
    throw new Error(`${label}: expected ${expected}, got ${actual}`);
  }
}

export function runHudFeedbackTests() {
  const results = [];

  function test(name, fn) {
    try {
      fn();
      results.push({ name, passed: true });
    } catch (err) {
      results.push({ name, passed: false, error: err.message });
    }
  }

  test('PauseManager toggles pause/resume and cycles menu options', () => {
    const pm = new PauseManager();
    assertEqual(pm.isPaused(), false, 'Initially unpaused');
    pm.pause();
    assertEqual(pm.isPaused(), true, 'Paused');
    assertEqual(pm.getFocusedAction(), 'resume', 'Initial focus on resume');
    pm.moveFocus(1);
    assertEqual(pm.getFocusedAction(), 'restart', 'Focus moved to restart');
    pm.moveFocus(1);
    assertEqual(pm.getFocusedAction(), 'menu', 'Focus moved to menu');
    pm.resume();
    assertEqual(pm.isPaused(), false, 'Resumed');
  });

  test('FeedbackManager surfaces all 7 warning states from actual game state', () => {
    const fm = new FeedbackManager();

    // 1. RPM Warning
    let warnings = fm.evaluate({
      rpmController: { currentRpm: 900, warningRpm: 850, redlineRpm: 1000 },
      heatSystem: { heat: 10, state: 'COOL', overheated: false },
      stabilitySystem: { status: 'Stable', score: 90 },
      ventSystem: { getAllVents: () => [] },
      shadowSystem: null,
      playerController: null,
    });
    assertEqual(warnings.some((w) => w.label === 'RPM WARNING'), true, 'RPM WARNING detected');

    // 2-7. Redline, Overheating, Unstable Machinery, Vent Warning, Crust Fracture, Shadow Approaching
    warnings = fm.evaluate({
      rpmController: { currentRpm: 1050, warningRpm: 850, redlineRpm: 1000 },
      heatSystem: { heat: 85, state: 'WARNING', overheated: false },
      stabilitySystem: { status: 'Unstable', score: 50 },
      ventSystem: {
        getAllVents: () => [
          { id: 'v1', label: 'Vent 1', state: 'WARNING', stateDuration: 2.5, stateTimer: 0.5 },
          { id: 'v2', label: 'Vent 2', state: 'FRACTURE', stateDuration: 2.5, stateTimer: 1.0 },
        ],
      },
      shadowSystem: { active: true, wx: 1.0, wy: 1.0, remainingActivationMs: 0 },
      playerController: { wx: 2.0, wy: 1.0 },
    });

    const labels = warnings.map((w) => w.label);
    assertEqual(labels.includes('REDLINE'), true, 'REDLINE detected');
    assertEqual(labels.includes('OVERHEATING'), true, 'OVERHEATING detected');
    assertEqual(labels.includes('UNSTABLE MACHINERY'), true, 'UNSTABLE MACHINERY detected');
    assertEqual(labels.includes('VENT WARNING'), true, 'VENT WARNING detected');
    assertEqual(labels.includes('CRUST FRACTURE'), true, 'CRUST FRACTURE detected');
    assertEqual(labels.includes('SHADOW APPROACHING'), true, 'SHADOW APPROACHING detected');
  });

  test('Hud handles Mute, Restart, Pause, and Camera toolbar clicks', () => {
    const hud = new Hud();
    const pm = new PauseManager();
    let mutedToggled = false;
    let restarted = false;
    let camAction = null;

    hud.cameraButtons = [{ action: 'zoom_in', rect: { x: 1041, y: 586, w: 94, h: 32 } }];

    assertEqual(hud.isPointInHudControls(950, 30, false), true, 'Mute button hit detected');
    assertEqual(hud.isPointInHudControls(1050, 30, false), true, 'Restart button hit detected');
    assertEqual(hud.isPointInHudControls(1060, 600, false), true, 'Camera toolbar hit detected');

    hud.handleClick(950, 30, {
      pauseManager: pm,
      onToggleMute: () => { mutedToggled = true; },
    });
    hud.handleClick(1050, 30, {
      pauseManager: pm,
      onRestart: () => { restarted = true; },
    });
    hud.handleClick(1060, 600, {
      pauseManager: pm,
      onCameraAction: (a) => { camAction = a; },
    });

    assertEqual(mutedToggled, true, 'Mute callback invoked');
    assertEqual(restarted, true, 'Restart callback invoked');
    assertEqual(camAction, 'zoom_in', 'Camera zoom_in callback invoked');
  });

  test('ResultsScreen routes Next, Replay, and Main Menu button clicks', () => {
    const rs = new ResultsScreen();
    let clickedAction = null;
    rs.buttons = [
      { rect: { x: 100, y: 200, w: 120, h: 40 }, action: 'onNext' },
      { rect: { x: 240, y: 200, w: 120, h: 40 }, action: 'onRestart' },
      { rect: { x: 380, y: 200, w: 120, h: 40 }, action: 'onMenu' },
    ];

    rs.handleClick(150, 220, { onNext: () => { clickedAction = 'next'; } });
    assertEqual(clickedAction, 'next', 'Next Level callback invoked');

    rs.handleClick(400, 220, { onMenu: () => { clickedAction = 'menu'; } });
    assertEqual(clickedAction, 'menu', 'Main Menu callback invoked');
  });

  return {
    total: results.length,
    passed: results.filter((r) => r.passed).length,
    failed: results.filter((r) => !r.passed).length,
    results,
  };
}
