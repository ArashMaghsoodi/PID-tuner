import assert from 'node:assert/strict';
import test from 'node:test';
import { createPlantModel } from '../src/lib/plantModel.js';

test('describes a lag plant as a general transfer function with component values per pole', () => {
  const model = createPlantModel({
    num: [1],
    den: [0.01, 1]
  });

  assert.equal(model.type, 'general');
  assert.equal(model.order, 1);
  assert.equal(model.poles.length, 1);
  assert.ok(Math.abs(model.poles[0].real + 100) < 1e-10);
  assert.equal(model.poles[0].sectionOrder, 1);
  assert.equal(model.poles[0].resistance, 10000);
  assert.ok(Math.abs(model.poles[0].capacitance - 1e-6) < 1e-15);
  assert.equal(model.zeros.length, 0);
});

test('describes real and complex poles and zeros for arbitrary plants', () => {
  const model = createPlantModel({
    num: [2500, 30],
    den: [1, 30, 2500]
  });

  assert.equal(model.type, 'general');
  assert.equal(model.order, 2);
  assert.equal(model.numerator, '2500·s + 30');
  assert.equal(model.denominator, 's^2 + 30·s + 2500');
  assert.equal(model.poles.length, 2);
  assert.ok(model.poles.every(pole => pole.sectionOrder === 2));
  assert.ok(model.poles.every(pole => Math.abs(pole.real + 15) < 1e-8));
  assert.ok(Math.abs(Math.abs(model.poles[0].imaginary) - Math.sqrt(2275)) < 1e-8);
  assert.ok(model.poles.every(pole => Math.abs(pole.capacitance - 2e-6) < 1e-12));
  assert.ok(model.poles.every(pole => Math.abs(pole.qualityFactor - 50 / 30) < 1e-8));
  assert.equal(model.zeros.length, 1);
  assert.ok(Math.abs(model.zeros[0].real + 0.012) < 1e-12);
  assert.ok(Math.abs(model.zeros[0].capacitance - 1 / 120) < 1e-12);
});

test('preserves repeated roots and resolves the full supported sixth order', () => {
  const repeatedModel = createPlantModel({
    num: [1],
    den: [1e-9, 3e-6, 0.003, 1]
  });
  const sixthOrderModel = createPlantModel({
    num: [1],
    den: [1, 21, 175, 735, 1624, 1764, 720]
  });

  assert.equal(repeatedModel.poles.length, 3);
  assert.ok(repeatedModel.poles.every(pole => Math.abs(pole.real + 1000) < 1e-6));
  assert.ok(repeatedModel.poles.every(pole => pole.imaginary === 0));
  assert.deepEqual(
    sixthOrderModel.poles.map(pole => Math.round(pole.real)),
    [-6, -5, -4, -3, -2, -1]
  );
});

test('represents a zero at the origin without inventing a finite capacitor value', () => {
  const model = createPlantModel({
    num: [1, 0],
    den: [1, 1]
  });

  assert.equal(model.zeros.length, 1);
  assert.equal(model.zeros[0].real, 0);
  assert.equal(model.zeros[0].imaginary, 0);
  assert.equal(model.zeros[0].capacitance, null);
});

test('finds roots when polynomial leading coefficients are negative', () => {
  const model = createPlantModel({
    num: [-1, -2],
    den: [-1, -3]
  });

  assert.equal(model.poles.length, 1);
  assert.equal(model.zeros.length, 1);
  assert.ok(Math.abs(model.poles[0].real + 3) < 1e-12);
  assert.ok(Math.abs(model.zeros[0].real + 2) < 1e-12);
});
