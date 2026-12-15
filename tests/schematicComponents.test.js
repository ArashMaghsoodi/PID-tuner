import assert from 'node:assert/strict';
import test, { after, before } from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

let vite;
let SchematicSvg;

before(async () => {
  vite = await createServer({
    appType: 'custom',
    logLevel: 'error',
    server: { middlewareMode: true }
  });
  ({ default: SchematicSvg } = await vite.ssrLoadModule('/src/components/schematic/SchematicSvg.jsx'));
});

after(async () => {
  await vite?.close();
});

function renderSchematic(overrides = {}) {
  const props = {
    state: {
      num: [1],
      den: [1e-9, 3e-6, 0.003, 1],
      vRef: 2
    },
    components: {
      hasP: true,
      hasI: true,
      hasD: true,
      rpOhm: 36000,
      kpEff: 3.6,
      riOhm: 7407,
      kiEff: 1350,
      rdOhm: 22000,
      rfdOhm: 2200,
      kdEff: 0.0022
    },
    controllerSummary: { expression: 'C(s) = 3.60 + 1350/s + 0.0022s' },
    phase: 'transient',
    flowEnabled: true,
    selectedStage: 'u2c',
    onStageSelect() {},
    ...overrides
  };

  return renderToStaticMarkup(React.createElement(SchematicSvg, props));
}

test('renders controller stages as accessible selectable SVG groups', () => {
  const markup = renderSchematic();

  for (const stage of ['ref', 'u2b', 'u2c', 'u2d', 'u3a', 'u1a']) {
    assert.match(markup, new RegExp(`id="stage-${stage}"`));
    assert.match(markup, new RegExp(`data-stage="${stage}"`));
    assert.match(markup, new RegExp(`aria-label="Inspect ${stage} stage"`));
  }
  assert.match(markup, /id="stage-u2c" class="stage-group selected"/);
  assert.match(markup, /Rp=36\.0k/);
  assert.match(markup, /id="svg-ri-val"[^>]*>\s*7\.41k\s*<\/text>/);
  assert.match(markup, /Rd=22\.0k/);
  assert.match(markup, /id="stage-u2a"/);
  assert.match(markup, /Rf=10\.0k/);
  assert.match(markup, /Rg=10k/);
});

test('keeps animated current wires outside stage blocks and reflects flow state', () => {
  const markup = renderSchematic({ phase: 'overshoot' });
  const stageGroups = markup.match(/<g id="stage-[\s\S]*?<\/g>/g) ?? [];

  assert.ok(stageGroups.length >= 10);
  for (const stage of stageGroups) {
    assert.doesNotMatch(stage, /flow-(?:forward|reverse|idle)/);
  }
  assert.match(markup, /id="wire-in-p"[^>]*class="current-wire flow-reverse"/);
  assert.match(markup, /id="wire-feedback"[^>]*class="current-wire flow-forward"/);
  assert.match(markup, /id="svg-flow-legend-text"/);
});

test('marks disabled controller branches idle and removes animated classes when animation is off', () => {
  const markup = renderSchematic({
    components: {
      hasP: false,
      hasI: true,
      hasD: true,
      rpOhm: 36000,
      kpEff: 3.6,
      riOhm: 7407,
      kiEff: 1350,
      rdOhm: 22000,
      rfdOhm: 2200,
      kdEff: 0.0022
    },
    flowEnabled: false
  });

  assert.match(markup, /id="stage-u2c" class="stage-group stage-bypassed selected"/);
  assert.match(markup, /id="wire-in-p"[^>]*class="current-wire"/);
  assert.doesNotMatch(markup, /class="[^"]*flow-(?:forward|reverse|idle)/);
});

test('renders a general plant model as one inspectable block', () => {
  const markup = renderSchematic({
    state: {
      num: [2500, 30],
      den: [1, 30, 2500],
      vRef: 2
    },
    selectedStage: 'plant_gen'
  });

  assert.match(markup, /id="stage-plant_gen" class="stage-group selected"/);
  assert.match(markup, /N\(s\) = 2500·s \+ 30/);
  assert.match(markup, /D\(s\) = s\^2 \+ 30·s \+ 2500/);
  assert.doesNotMatch(markup, /data-stage="plant1"/);
});
