import test from 'node:test';
import assert from 'node:assert/strict';
import { createPlantMarkup } from '../src/lib/plantSvg.js';

test('renders cascaded plant stages and output amplifier resistor network', () => {
  const { feedbackOutputY, markup } = createPlantMarkup({
    num: [1],
    den: [1e-9, 3e-6, 0.003, 1]
  });

  assert.equal(feedbackOutputY, 285);
  assert.match(markup, /data-stage="plant1"/);
  assert.match(markup, /data-stage="plant2"/);
  assert.match(markup, /data-stage="plant3"/);
  assert.match(markup, /data-stage="u2a"/);
  assert.match(markup, /Rf=10\.0k/);
  assert.match(markup, /Rg=10k/);
  assert.match(markup, /class="plant-flow-wire flow-forward"/);
  assert.doesNotMatch(markup.match(/<g id="stage-u2a"[\s\S]*?<\/g>/)[0], /flow-forward/);
});

test('renders a general plant model instead of cascaded lag stages', () => {
  const { feedbackOutputY, markup } = createPlantMarkup({
    num: [2500, 30],
    den: [1, 30, 2500]
  });

  assert.equal(feedbackOutputY, 278);
  assert.match(markup, /data-stage="plant_gen"/);
  assert.match(markup, /N\(s\) = 2500·s \+ 30/);
  assert.match(markup, /D\(s\) = s\^2 \+ 30·s \+ 2500/);
  assert.doesNotMatch(markup, /data-stage="plant1"/);
});
