import { InputManager } from '../src/core/InputManager.js';

function assertEqual(actual, expected, label = '') {
  if (actual !== expected) {
    throw new Error(`${label}: expected ${expected}, got ${actual}`);
  }
}

function assertAlmostEqual(actual, expected, tol = 0.01, label = '') {
  if (Math.abs(actual - expected) > tol) {
    throw new Error(`${label}: expected ${expected}, got ${actual}`);
  }
}

export function runInputTests() {
  const results = [];

  function test(name, fn) {
    try {
      fn();
      results.push({ name, passed: true });
    } catch (err) {
      results.push({ name, passed: false, error: err.message });
    }
  }

  function createMockCanvas() {
    return {
      listeners: {},
      addEventListener(type, fn) {
        this.listeners[type] = fn;
      },
      removeEventListener(type) {
        delete this.listeners[type];
      },
      getBoundingClientRect() {
        return { left: 100, top: 50, width: 640, height: 360 };
      },
    };
  }

  test('InputManager tracks key presses, prevents default on game keys, and resets on blur', () => {
    const canvas = createMockCanvas();
    const input = new InputManager(canvas, 1280, 720);

    let prevented = false;
    input._handleKeyDown({
      code: 'Space',
      preventDefault() {
        prevented = true;
      },
    });

    assertEqual(prevented, true, 'Space key calls preventDefault');
    assertEqual(input.isKeyDown('Space'), true, 'Space key down');
    assertEqual(input.wasKeyPressed('Space'), true, 'Space key pressed');

    input.endFrame();
    assertEqual(input.wasKeyPressed('Space'), false, 'Pressed flag cleared at endFrame');
    assertEqual(input.isKeyDown('Space'), true, 'Still held down');

    input.resetState();
    assertEqual(input.isKeyDown('Space'), false, 'resetState clears held keys on blur');
  });

  test('InputManager scales pointer coordinates to logical 1280x720 space', () => {
    const canvas = createMockCanvas();
    const input = new InputManager(canvas, 1280, 720);

    // Rect is 640x360 at (100, 50) -> 2x logical scale
    input._handlePointerDown({ clientX: 420, clientY: 230 });
    assertAlmostEqual(input.pointer.x, 640, 0.1, 'Scaled logical X');
    assertAlmostEqual(input.pointer.y, 360, 0.1, 'Scaled logical Y');
    assertEqual(input.pointer.pressed, true, 'Pointer pressed');
    assertEqual(input.pointer.down, true, 'Pointer down');

    input.endFrame();
    assertEqual(input.pointer.pressed, false, 'Pointer pressed cleared at endFrame');

    input._handlePointerUp({ clientX: 420, clientY: 230 });
    assertEqual(input.pointer.released, true, 'Pointer released');
    assertEqual(input.pointer.down, false, 'Pointer no longer down');
  });

  return {
    total: results.length,
    passed: results.filter((r) => r.passed).length,
    failed: results.filter((r) => !r.passed).length,
    results,
  };
}
