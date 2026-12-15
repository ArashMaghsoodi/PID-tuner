import assert from 'node:assert/strict';
import test from 'node:test';
import { createPlantModel } from '../src/lib/plantModel.js';

test('describes a cascaded lag plant and output amplifier parameters', () => {
  const model = createPlantModel({
    num: [1],
    den: [1e-9, 3e-6, 0.003, 1]
  });

  assert.equal(model.type, 'cascade');
  assert.equal(model.order, 3);
  assert.equal(model.feedbackOutputY, 285);
  assert.ok(Math.abs(model.timeConstant - 0.001) < Number.EPSILON);
  assert.equal(model.capacitorLabel, '100.0nF');
  assert.equal(model.gainResistance, 10);
});

test('describes unsupported cascade forms as a general analog plant', () => {
  const model = createPlantModel({
    num: [2500, 30],
    den: [1, 30, 2500]
  });

  assert.equal(model.type, 'general');
  assert.equal(model.order, 2);
  assert.equal(model.feedbackOutputY, 278);
  assert.equal(model.numerator, '2500·s + 30');
  assert.equal(model.denominator, 's^2 + 30·s + 2500');
});
