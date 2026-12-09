import { CONFIG } from '../config.js';
import { MagmaTachometerGauge } from '../src/ui/tachometerGauge.js';
import { createMachineInstance, syncMachineDerivedState } from '../src/game/machineComponents.js';
import { RpmController } from '../src/game/rpmController.js';

function assertEqual(actual, expected, label = '') {
  if (actual !== expected) {
    throw new Error(`${label}: expected ${expected}, got ${actual}`);
  }
}

function assertAlmostEqual(actual, expected, tol = 0.001, label = '') {
  if (Math.abs(actual - expected) > tol) {
    throw new Error(`${label}: expected ${expected}, got ${actual}`);
  }
}

function assertTrue(cond, label = '') {
  if (!cond) {
    throw new Error(`${label}: expected true`);
  }
}

export function runTachometerTests() {
  const results = [];

  function test(name, fn) {
    try {
      fn();
      results.push({ name, passed: true });
    } catch (err) {
      results.push({ name, passed: false, error: err.message });
    }
  }

  test('MagmaTachometerGauge maps 0..maxRpm onto calibrated sweep arc', () => {
    const gauge = new MagmaTachometerGauge();
    const minAngle = gauge.rpmToAngle(0, 1300);
    const midAngle = gauge.rpmToAngle(650, 1300);
    const maxAngle = gauge.rpmToAngle(1300, 1300);

    assertAlmostEqual(minAngle, Math.PI * 0.85, 0.001, '0 RPM at startAngle');
    assertAlmostEqual(midAngle, Math.PI * 1.5, 0.001, '650 RPM at half sweep');
    assertAlmostEqual(maxAngle, Math.PI * 2.15, 0.001, '1300 RPM at full sweep');
    assertAlmostEqual(gauge.rpmToAngle(-100, 1300), minAngle, 0.001, 'Negative RPM clamped to start');
    assertAlmostEqual(gauge.rpmToAngle(5000, 1300), maxAngle, 0.001, 'Excess RPM clamped to max');
  });

  test('MagmaTachometerGauge zone colors and peak-RPM hold decay work accurately', () => {
    const gauge = new MagmaTachometerGauge();
    assertEqual(gauge.getZoneColor('NORMAL'), '#7ee787', 'NORMAL color');
    assertEqual(gauge.getZoneColor('WARNING'), '#f5c451', 'WARNING color');
    assertEqual(gauge.getZoneColor('REDLINE'), '#ff8c42', 'REDLINE color');
    assertEqual(gauge.getZoneColor('CRITICAL'), '#ff4d4d', 'CRITICAL color');

    gauge.updatePeak(920, 0.1);
    assertEqual(gauge.peakRpm, 920, 'Peak captures new high');
    gauge.updatePeak(600, 0.5);
    assertEqual(gauge.peakRpm, 920, 'Peak holds during holdTimer');
    gauge.updatePeak(600, 1.5);
    assertTrue(gauge.peakRpm < 920 && gauge.peakRpm >= 600, 'Peak decays smoothly after hold expires');
  });

  test('Machine rpmPreview aligns with RpmController single-driver physics', () => {
    const m = createMachineInstance({
      id: 'drv-1',
      stationId: 'st-1',
      name: 'Test Driver',
      wx: 0,
      wy: 0,
      initialActive: true,
      initialLever: 2,
      initialGear: 1,
      isDriver: true,
    });
    syncMachineDerivedState(m);

    const rpmCtrl = new RpmController(CONFIG.MECHANICS.RPM);
    const coupledDrive = rpmCtrl.computeCoupledDriveRpm([m]);
    assertEqual(m.rpmPreview, coupledDrive, 'rpmPreview matches single-driver coupled drive RPM');

    const passive = createMachineInstance({
      id: 'pas-1',
      stationId: 'st-1',
      name: 'Passive Coupled',
      wx: 1,
      wy: 0,
      initialActive: true,
      initialLever: 3,
      initialGear: 3,
      isDriver: false,
    });
    assertEqual(passive.rpmPreview, 0, 'Non-driver machine rpmPreview stays 0');
  });

  return {
    total: results.length,
    passed: results.filter((r) => r.passed).length,
    failed: results.filter((r) => !r.passed).length,
    results,
  };
}
