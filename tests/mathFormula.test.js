import assert from 'node:assert/strict';
import test, { after, before } from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

let vite;
let BillOfMaterials;
let ControllerTransferMath;
let GainControls;
let MathText;
let StageInspector;
let TransferFunctionMath;

before(async () => {
  vite = await createServer({
    appType: 'custom',
    logLevel: 'error',
    server: { middlewareMode: true }
  });
  ({ default: BillOfMaterials } = await vite.ssrLoadModule('/src/components/BillOfMaterials.jsx'));
  ({ default: GainControls } = await vite.ssrLoadModule('/src/components/GainControls.jsx'));
  ({ ControllerTransferMath, MathText, TransferFunctionMath } = await vite.ssrLoadModule('/src/components/MathFormula.jsx'));
  ({ default: StageInspector } = await vite.ssrLoadModule('/src/components/StageInspector.jsx'));
});

after(async () => {
  await vite?.close();
});

test('renders plant transfer functions as monospace stacked fractions with polynomial powers', () => {
  const markup = renderToStaticMarkup(React.createElement(TransferFunctionMath, {
    numerator: [1],
    denominator: [1e-9, 3e-6, 0.003, 1]
  }));

  assert.match(markup, /role="math" class="math-equation"/);
  assert.match(markup, /class="math-equation-name">G\(s\) =<\/span>/);
  assert.match(markup, /class="math-fraction-numerator"/);
  assert.match(markup, /class="math-fraction-denominator"/);
  assert.match(markup, /s<sup>3<\/sup>/);
  assert.match(markup, /1\.00×10⁻⁹/);
  assert.doesNotMatch(markup, /<math|<mrow|<mfrac/);
});

test('renders inline math indices as subscript and superscript text', () => {
  const markup = renderToStaticMarkup(React.createElement(MathText, null, 'V_ref + τ_f + s^-1 + s^2'));

  assert.match(markup, /V<sub>ref<\/sub>/);
  assert.match(markup, /τ<sub>f<\/sub>/);
  assert.match(markup, /s<sup>−1<\/sup>/);
  assert.match(markup, /s<sup>2<\/sup>/);
});

test('formats gain labels and stage details with typographic indices', () => {
  const components = {
    hasP: true,
    hasI: true,
    hasD: true,
    kpEff: 3.6,
    kiEff: 1350,
    kdEff: 0.0022,
    tauF: 6.11e-5,
    rpOhm: 36000,
    riOhm: 7407,
    rdOhm: 22000,
    rfdOhm: 611.1
  };
  const gainMarkup = renderToStaticMarkup(React.createElement(GainControls, {
    state: { kp: 3.6, ki: 1350, kd: 0.0022 },
    components,
    onGainChange() {}
  }));
  const inspectorMarkup = renderToStaticMarkup(React.createElement(StageInspector, {
    stageKey: 'u1a',
    state: { vRef: 2 },
    components
  }));

  assert.match(gainMarkup, /Proportional Gain \(K<sub>p<\/sub>\)/);
  assert.match(gainMarkup, /s<sup>−1<\/sup>/);
  assert.match(inspectorMarkup, /V<sub>err<\/sub>\(s\)/);
  assert.match(inspectorMarkup, /I<sub>ref<\/sub> \+ I<sub>fb<\/sub> \+ I<sub>f<\/sub>/);
});

test('formats indexed notation throughout every stage inspector state', () => {
  const state = {
    num: [1],
    den: [1, 1],
    vRef: 2,
    nFilter: 10,
    tauF: 1e-4
  };
  const components = {
    hasP: true,
    hasI: true,
    hasD: true,
    kpEff: 3.6,
    kiEff: 1350,
    kdEff: 0.0022,
    tauF: 1e-4,
    rpOhm: 36000,
    riOhm: 7407,
    rdOhm: 22000,
    rfdOhm: 611.1
  };

  for (const stageKey of ['ref', 'u1a', 'u1b', 'u1c', 'u1d', 'u2a', 'u2b', 'output', 'plant_gen']) {
    const markup = renderToStaticMarkup(React.createElement(StageInspector, {
      stageKey,
      state,
      components
    }));
    const visibleText = markup.replace(/<[^>]*>/g, '');

    assert.doesNotMatch(visibleText, /[A-Za-zτ]_[A-Za-z0-9]+/, `${stageKey} should not expose raw indexed notation`);
  }
});

test('renders controller branches as stacked fractions and respects bypassed branches', () => {
  const markup = renderToStaticMarkup(React.createElement(ControllerTransferMath, {
    components: {
      hasP: true,
      hasI: true,
      hasD: true,
      kpEff: 3.6,
      kiEff: 1350,
      kdEff: 0.0022,
      tauF: 6.11e-5
    }
  }));

  assert.match(markup, /class="math-equation-name">C\(s\) =<\/span>/);
  assert.equal((markup.match(/class="math-fraction"/g) ?? []).length, 2);
  assert.match(markup, /6\.11×10⁻⁵·s \+ 1/);
  assert.doesNotMatch(markup, /<math|<mrow|<mfrac/);

  const bypassedMarkup = renderToStaticMarkup(React.createElement(ControllerTransferMath, {
    components: { hasP: false, hasI: false, hasD: false }
  }));
  assert.match(bypassedMarkup, /class="math-equation-term">0<\/span>/);
});

test('uses the same readable plant formula in inspector and bill of materials', () => {
  const state = {
    ctrlType: 'PID',
    vRef: 2,
    num: [1],
    den: [1e-9, 3e-6, 0.003, 1]
  };
  const components = {
    hasP: true,
    hasI: true,
    hasD: true,
    kpEff: 3.6,
    kiEff: 1350,
    kdEff: 0.0022,
    tauF: 6.11e-5,
    rpOhm: 36000,
    riOhm: 7407,
    rdOhm: 22000,
    rfdOhm: 611.1
  };
  const inspectorMarkup = renderToStaticMarkup(React.createElement(StageInspector, {
    stageKey: 'plant_gen',
    state,
    components
  }));
  const billMarkup = renderToStaticMarkup(React.createElement(BillOfMaterials, {
    state,
    components,
    controllerSummary: { expression: 'C(s) = 3.60 + 1350 / s' }
  }));

  for (const markup of [inspectorMarkup, billMarkup]) {
    assert.match(markup, /class="math-expression-shell text-emerald-300"/);
    assert.match(markup, /class="math-fraction"/);
    assert.match(markup, /role="math" class="math-equation"/);
    assert.doesNotMatch(markup, /<math|<mrow|<mfrac/);
  }

  assert.match(billMarkup, /R<sub>ref<\/sub> = 10\.0 kΩ/);
  assert.match(billMarkup, /V<sub>−<\/sub> = −15 V/);
  assert.match(billMarkup, /R<sub>fd<\/sub> = 611\.1 Ω, C<sub>d<\/sub> = 100 nF/);
});
