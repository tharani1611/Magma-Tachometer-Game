/**
 * Headless Node.js test runner for all MAGMA TACHOMETER unit test suites.
 * Usage: node tests/runTests.mjs
 */

function createLocalStorageMock() {
  const store = new Map();
  return {
    getItem(key) {
      return store.has(key) ? store.get(key) : null;
    },
    setItem(key, value) {
      store.set(key, String(value));
    },
    removeItem(key) {
      store.delete(key);
    },
    clear() {
      store.clear();
    },
  };
}

if (typeof globalThis.window === 'undefined') {
  globalThis.window = {
    localStorage: createLocalStorageMock(),
    addEventListener() {},
    removeEventListener() {},
  };
}
if (typeof globalThis.document === 'undefined') {
  globalThis.document = {
    hidden: false,
    addEventListener() {},
    removeEventListener() {},
  };
}

const [
  { runCoreSystemsTests },
  { runCoupledFlywheelTests },
  { runBasaltVentTests },
  { runShadowTests },
  { runHudFeedbackTests },
  { runLevel1Tests },
  { runLevel2Tests },
  { runLevel3Tests },
  { runLevel4Tests },
  { runLevel5Tests },
  { runAnimationEffectsTests },
  { runAudioTests },
  { runProgressionTests },
  { runTachometerTests },
  { runInputTests },
] = await Promise.all([
  import('./coreSystemsTests.js'),
  import('./coupledFlywheelTests.js'),
  import('./basaltVentTests.js'),
  import('./shadowTests.js'),
  import('./hudFeedbackTests.js'),
  import('./level1Tests.js'),
  import('./level2Tests.js'),
  import('./level3Tests.js'),
  import('./level4Tests.js'),
  import('./level5Tests.js'),
  import('./animationEffectsTests.js'),
  import('./audioTests.js'),
  import('./progressionTests.js'),
  import('./tachometerTests.js'),
  import('./inputTests.js'),
]);

const suites = [
  ['Core Systems', runCoreSystemsTests()],
  ['Coupled Flywheel', runCoupledFlywheelTests()],
  ['Basalt Vent', runBasaltVentTests()],
  ['3s Shadow', runShadowTests()],
  ['HUD & Feedback', runHudFeedbackTests()],
  ['Level 1', runLevel1Tests()],
  ['Level 2', runLevel2Tests()],
  ['Level 3', runLevel3Tests()],
  ['Level 4', runLevel4Tests()],
  ['Level 5', runLevel5Tests()],
  ['Animation & Effects', runAnimationEffectsTests()],
  ['Audio & Settings', runAudioTests()],
  ['Progression & Save', runProgressionTests()],
  ['Tachometer Gauge', runTachometerTests()],
  ['Input Manager', runInputTests()],
];

let total = 0;
let passed = 0;
let failed = 0;

for (const [label, res] of suites) {
  total += res.total;
  passed += res.passed;
  failed += res.failed;
  const status = res.failed === 0 ? 'PASS' : 'FAIL';
  console.log(`[${status}] ${label}: ${res.passed}/${res.total}`);
  for (const item of res.results) {
    if (!item.passed) {
      console.error(`  FAIL: ${item.name} — ${item.error}`);
    }
  }
}

console.log(`\nTotal: ${passed}/${total} passed, ${failed} failed`);
if (failed > 0) {
  process.exitCode = 1;
}
