import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildStateSpace,
  calculateStepMetrics,
  formatNumberSci,
  formatPolynomial,
  formatResistor,
  getAnalogComponents,
  parsePolynomialInput,
  parseTransferFunction,
  simulateSingleController
} from '../src/lib/pidSimulation.js';

test('parses coefficient lists and symbolic polynomials', () => {
  assert.deepEqual(parsePolynomialInput('1e-9, 3e-6, 0.003, 1'), [1e-9, 3e-6, 0.003, 1]);
  assert.deepEqual(parsePolynomialInput('2s^2 - 3s + 1'), [2, -3, 1]);
});

test('accepts coefficient lists and polynomial expressions for both transfer-function fields', () => {
  assert.deepEqual(
    parseTransferFunction('1, 2, 3', '1, 2, 3'),
    { num: [1, 2, 3], den: [1, 2, 3] }
  );
  assert.deepEqual(
    parseTransferFunction('s^2 + 3s - 1', 's^3 + 2s^2 - 4'),
    { num: [1, 3, -1], den: [1, 2, 0, -4] }
  );
});

test('expands a parenthesized polynomial raised to an integer power', () => {
  assert.deepEqual(
    parseTransferFunction('1', '(0.001s + 1)^3'),
    { num: [1], den: [1e-9, 3e-6, 0.003, 1] }
  );
});

test('rejects empty and identically zero polynomials', () => {
  assert.throws(() => parsePolynomialInput('  '), /cannot be empty/i);
  assert.throws(() => parsePolynomialInput('0, 0'), /identically zero/i);
});

test('rejects improper and unsupported transfer functions', () => {
  assert.throws(() => parseTransferFunction('s + 1', '1'), /improper transfer function/i);
  assert.throws(() => parseTransferFunction('1', 's^7 + 1'), /maximum supported plant order/i);
});

test('formats polynomial terms and engineering values', () => {
  assert.equal(formatPolynomial([2, 0, 1]), '2·s^2 + 1');
  assert.equal(formatNumberSci(0.001), '0.001');
  assert.equal(formatResistor(1000), '1.00 kΩ');
});

test('calculates the default PID component values', () => {
  const components = getAnalogComponents({
    ctrlType: 'PID',
    kp: 3.6,
    ki: 1350,
    kd: 0.0022,
    nFilter: 10
  });

  assert.equal(components.rIn, 10000);
  assert.equal(components.rpOhm, 36000);
  assert.ok(Math.abs(components.riOhm - 1 / (1350 * 100e-9)) < 1e-8);
  assert.equal(components.hasP, true);
  assert.equal(components.hasI, true);
  assert.equal(components.hasD, true);
});

test('builds a first-order state-space model and approaches its closed-loop steady state', () => {
  const stateSpace = buildStateSpace([1], [1, 1]);
  const trace = simulateSingleController(stateSpace, 1, 0, 0, 0, 1, 10);

  assert.deepEqual(stateSpace, { n: 1, a: [1, 1], cVec: [1], dFeed: 0 });
  assert.equal(trace.length, 501);
  assert.ok(Math.abs(trace.at(-1).y - 0.5) < 0.01);
});

test('calculates step-response metrics from a trace', () => {
  const metrics = calculateStepMetrics([
    { t: 0, y: 0 },
    { t: 0.1, y: 0.2 },
    { t: 0.2, y: 1.1 },
    { t: 0.3, y: 1 }
  ], 1);
  assert.ok(Math.abs(metrics.overshootPct - 10) < 1e-10);
  assert.equal(metrics.riseTimeMs, 100);
  assert.equal(metrics.settlingTimeMs, 300);
  assert.equal(metrics.steadyErrorPct, 0);
});
