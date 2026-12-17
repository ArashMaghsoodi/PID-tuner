import assert from 'node:assert/strict';
import test, { after, before } from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

let vite;
let SchematicSvg;
let SchematicPanel;
let StageInspector;
let OutputBlock;
let ConfigurationPanel;

before(async () => {
  vite = await createServer({
    appType: 'custom',
    logLevel: 'error',
    server: { middlewareMode: true }
  });
  ({ default: SchematicSvg } = await vite.ssrLoadModule('/src/components/schematic/SchematicSvg.jsx'));
  ({ default: SchematicPanel } = await vite.ssrLoadModule('/src/components/SchematicPanel.jsx'));
  ({ default: StageInspector } = await vite.ssrLoadModule('/src/components/StageInspector.jsx'));
  ({ default: OutputBlock } = await vite.ssrLoadModule('/src/components/schematic/stages/OutputBlock.jsx'));
  ({ default: ConfigurationPanel } = await vite.ssrLoadModule('/src/components/ConfigurationPanel.jsx'));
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
    selectedStage: 'u1b',
    onStageSelect() {},
    ...overrides
  };

  return renderToStaticMarkup(React.createElement(SchematicSvg, props));
}

function renderSchematicPanel() {
  return renderToStaticMarkup(React.createElement(SchematicPanel, {
    state: {
      num: [1],
      den: [1, 1],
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
      kdEff: 0.0022,
      tauF: 6.11e-5
    }
  }));
}

function renderConfigurationPanel() {
  const components = {
    hasP: true,
    hasI: true,
    hasD: true,
    kpEff: 3.6,
    kiEff: 1350,
    kdEff: 0.0022,
    tauF: 6.11e-5
  };
  return renderToStaticMarkup(React.createElement(ConfigurationPanel, {
    simulator: {
      state: {
        num: [1],
        den: [1, 1],
        vRef: 2,
        tMaxMs: 25,
        nFilter: 10,
        ctrlType: 'PID'
      },
      plantPreset: 'lag1',
      numInput: '1',
      denInput: '1, 1',
      plantError: null,
      components,
      controllerSummary: { activeBranches: ['P', 'I', 'D'] },
      setNumInput() {},
      setDenInput() {},
      applyPlant() {},
      applyPlantPreset() {},
      setControllerType() {},
      setSimulationParameter() {},
      autoScaleWindow() {}
    }
  }));
}

test('removes the schematic phase selector while preserving current animation control', () => {
  const markup = renderSchematicPanel();

  assert.doesNotMatch(markup, /id="current-phase-mode"|>Phase:<\/span>/);
  assert.match(markup, /Animate Current/);
});

test('removes the schematic summary background rectangle', () => {
  const markup = renderSchematic();

  assert.doesNotMatch(markup, /<rect x="0" y="0" width="1332" height="112"[^>]*fill="#0b1120"/);
});

test('sizes the Apply G(s) button to its contents', () => {
  const markup = renderConfigurationPanel();
  const button = markup.match(/<button\b[^>]*>[\s\S]*?Apply G\(s\)[\s\S]*?<\/button>/)?.[0];

  assert.ok(button);
  assert.match(button, /class="[^"]*\bw-fit\b/);
  assert.match(button, /class="[^"]*\bwhitespace-nowrap\b/);
  assert.match(button, /class="[^"]*\bw-full sm:w-fit\b/);
  assert.match(markup, /class="flex flex-wrap items-end gap-2"/);
  assert.match(markup, /<div class="w-full min-w-0 sm:min-w-\[12\.5rem\] sm:flex-1"><label for="input-num"/);
  assert.match(markup, /<label for="input-num" class="block text-\[11px\] font-mono text-slate-400 mb-1 sm:whitespace-nowrap"/);
  assert.match(markup, /<input id="input-num"[^>]*placeholder="e\.g\. 1, 2, 3 or s\^2 \+ 3s - 1"/);
  assert.match(markup, /<div class="w-full min-w-0 sm:min-w-\[12\.5rem\] sm:flex-\[1\.5\]"><label for="input-den"/);
  assert.match(markup, /<label for="input-den" class="block text-\[11px\] font-mono text-slate-400 mb-1 sm:whitespace-nowrap"/);
  assert.match(markup, /<input id="input-den"[^>]*placeholder="e\.g\. 1, 2, 3 or s\^2 \+ 3s - 1"/);
  assert.match(markup, /Step V<sub>ref<\/sub>:/);
  assert.match(markup, /<div class="w-full sm:ml-auto sm:w-auto"><button[^>]*>[\s\S]*?Apply G\(s\)/);
});

test('wires the error summer and keeps pin labels clear of the wiring', () => {
  const markup = renderSchematic();
  const errorStage = markup.match(/<g id="stage-u1a"[\s\S]*?<\/g>/)?.[0];

  assert.ok(errorStage);
  assert.match(errorStage, /<rect class="stage-box" x="136" y="185" width="150" height="195"/);
  assert.match(errorStage, /<line x1="137" y1="260" x2="150" y2="260"/);
  assert.match(errorStage, /<rect x="150" y="256" width="22" height="8"[^>]*stroke="#34d399"/);
  assert.match(errorStage, /<line x1="172" y1="260" x2="182" y2="260"/);
  assert.match(errorStage, /<line x1="182" y1="260" x2="198" y2="260"/);
  assert.match(errorStage, /<line x1="238" y1="229" x2="266" y2="229"/);
  assert.match(errorStage, /<line x1="266" y1="229" x2="266" y2="275"/);
  assert.match(errorStage, /<line x1="250" y1="275" x2="285" y2="275" stroke="#94a3b8"/);
  assert.match(errorStage, /<circle cx="266" cy="275" r="2\.5" fill="#94a3b8"/);
  assert.match(errorStage, /<line x1="182" y1="291" x2="182" y2="260" stroke="#fb7185"/);
  assert.match(errorStage, /<line x1="182" y1="260" x2="198" y2="260" stroke="#94a3b8"/);
  assert.match(errorStage, /<line x1="182" y1="333" x2="198" y2="333"[^>]*stroke-linecap="round"/);
  assert.match(errorStage, /<line x1="185" y1="337" x2="195" y2="337"[^>]*stroke-linecap="round"/);
  assert.match(errorStage, /<line x1="188" y1="341" x2="192" y2="341"[^>]*stroke-linecap="round"/);
  assert.match(errorStage, /R<tspan dy="2" font-size="7">f<\/tspan><tspan dy="-2" font-size="9">=10k<\/tspan>/);
  assert.match(errorStage, /<text x="195" y="256" text-anchor="end"[^>]*>2<\/text>/);
  assert.match(errorStage, /<text x="190" y="284"[^>]*>3<\/text>/);
  assert.match(errorStage, /<text x="200" y="264"[^>]*>-<\/text>/);
  assert.match(errorStage, /<text x="200" y="293"[^>]*>\+<\/text>/);
  assert.match(errorStage, /<text x="250" y="270"[^>]*>1<\/text>/);
  assert.match(errorStage, /<line class="stage-divider" x1="136" y1="348" x2="286" y2="348"/);
  assert.match(errorStage, /<text x="211" y="367"[^>]*>[\s\S]*V<tspan dy="2" font-size="9">err<\/tspan><tspan dy="-2" font-size="11"> = R - Y<\/tspan>/);
  assert.match(markup, /id="wire-err-trunk"[^>]*x1="286" y1="274" x2="304" y2="274"/);
  assert.match(markup, /id="wire-ref"[^>]*d="M 110 290 L 142 290"/);
  assert.match(markup, /id="wire-feedback"[^>]*points="540,550 520,550 520,640 120,640 120,321 142,321"/);
});

test('matches the error-summer size and completes P-stage ground and output wiring', () => {
  const markup = renderSchematic();
  const proportionalStage = markup.match(/<g id="stage-u1b"[\s\S]*?<\/g>/)?.[0];

  assert.ok(proportionalStage);
  assert.match(proportionalStage, /<rect class="stage-box" x="334" y="48" width="150" height="180"/);
  assert.match(proportionalStage, /<rect x="369" y="162" width="8" height="16"[^>]*stroke="#94a3b8"/);
  assert.doesNotMatch(proportionalStage, /Rg=10k/);
  assert.match(proportionalStage, /<line x1="365" y1="186" x2="381" y2="186"[^>]*stroke-linecap="round"/);
  assert.match(proportionalStage, /<line x1="368" y1="190" x2="378" y2="190"[^>]*stroke-linecap="round"/);
  assert.match(proportionalStage, /<line x1="371" y1="194" x2="375" y2="194"[^>]*stroke-linecap="round"/);
  assert.match(proportionalStage, /<polygon points="386,113 386,163 438,138"/);
  assert.match(proportionalStage, /<line x1="438" y1="138" x2="484" y2="138" stroke="#38bdf8"/);
  assert.match(proportionalStage, /<text x="390" y="128"[^>]*>-<\/text>/);
  assert.match(proportionalStage, /<text x="390" y="154"[^>]*>\+<\/text>/);
  assert.match(proportionalStage, /<text x="380" y="122" text-anchor="end"[^>]*>6<\/text>/);
  assert.match(proportionalStage, /<text x="380" y="146" text-anchor="end"[^>]*>5<\/text>/);
  assert.match(proportionalStage, /<text x="448" y="134"[^>]*>7<\/text>/);
  assert.match(proportionalStage, /<line class="stage-divider" x1="335" y1="200" x2="483" y2="200"/);
  assert.match(proportionalStage, /<text id="svg-kp-gain" x="409" y="215"/);
  assert.equal(markup.match(/x1="438" y1="138" x2="484" y2="138"/g)?.length, 1);
  assert.match(markup, /id="wire-out-p"[^>]*points="498,118 510,118 510,252 537,252"/);
});

test('uses the current viewBox, stage positions, and branch wiring', () => {
  const markup = renderSchematic();

  assert.match(markup, /viewBox="0 0 1360 680"/);
  assert.match(markup, /<g transform="translate\(15, -20\)"><g id="stage-u1b"/);
  assert.match(markup, /<g transform="translate\(15, 20\)"><g id="stage-u1c"/);
  assert.match(markup, /<g transform="translate\(15, 59\)"><g id="stage-u1d"/);
  assert.match(markup, /<rect class="stage-box" x="334" y="48" width="150" height="180"/);
  assert.match(markup, /<rect class="stage-box" x="334" y="205" width="150" height="180"/);
  assert.match(markup, /<rect class="stage-box" x="334" y="365" width="150" height="180"/);
  assert.match(markup, /id="svg-kp-gain" x="409" y="215"/);
  assert.match(markup, /id="wire-in-p"[^>]*points="304,275 304,75 335,75"/);
  assert.match(markup, /id="wire-in-i"[^>]*y1="273\.3" x2="335" y2="273\.3"/);
  assert.match(markup, /id="wire-in-d"[^>]*points="304,275 304,481 335,481"/);
  assert.match(markup, /id="wire-out-p"[^>]*points="498,118 510,118 510,252 537,252"/);
  assert.match(markup, /id="wire-out-i"[^>]*y1="313" x2="510" y2="313"/);
  assert.match(markup, /id="wire-out-d"[^>]*points="497,524 520,524 520,310 537,310"/);
});

test('completes the output summer feedback node and grounded input path', () => {
  const markup = renderSchematic();
  const outputSummer = markup.match(/<g id="stage-u2a"[\s\S]*?<\/g>/)?.[0];

  assert.ok(outputSummer);
  assert.match(outputSummer, /<rect class="stage-box" x="526" y="190" width="116" height="190"/);
  assert.match(outputSummer, /<rect x="576" y="229" width="34" height="11"/);
  assert.match(outputSummer, /<text x="593" y="249"[^>]*>R<tspan[^>]*>2<\/tspan><tspan[^>]*>=10k<\/tspan><\/text>/);
  assert.match(outputSummer, /<line x1="562" y1="235" x2="576" y2="235"/);
  assert.match(outputSummer, /<line x1="610" y1="235" x2="628" y2="235"/);
  assert.match(outputSummer, /<line x1="628" y1="235" x2="628" y2="278"/);
  assert.match(outputSummer, /<line x1="620" y1="278" x2="642" y2="278"[^>]*stroke="#34d399" stroke-width="1.5"/);
  assert.match(outputSummer, /<circle cx="628" cy="278" r="2\.5" fill="#34d399"/);
  assert.match(outputSummer, /<line x1="564" y1="291" x2="564" y2="308"/);
  assert.match(outputSummer, /<rect x="560" y="308" width="8" height="16"/);
  assert.match(outputSummer, /<line x1="564" y1="324" x2="564" y2="332"/);
  assert.match(outputSummer, /<line x1="555" y1="332" x2="573" y2="332"[^>]*stroke-linecap="round"/);
  assert.match(outputSummer, /<line x1="559" y1="336" x2="569" y2="336"[^>]*stroke-linecap="round"/);
  assert.match(outputSummer, /<line x1="562" y1="340" x2="566" y2="340"[^>]*stroke-linecap="round"/);
  assert.match(outputSummer, /<line class="stage-divider" x1="527" y1="350" x2="641" y2="350"/);
  assert.match(outputSummer, /<text x="584" y="367"/);
  assert.match(markup, /<line id="wire-u-plant"[^>]*x1="657" y1="278" x2="725" y2="278"/);
});

test('places a mirrored output amplifier in the plant feedback path', () => {
  const markup = renderSchematic();
  assert.match(markup, /<line id="wire-output-probe"[^>]*x1="1168" y1="225" x2="1215" y2="225"/);
  assert.match(markup, /id="wire-plant-feedback"[^>]*points="1190,225 1190,468 636,468"/);
  assert.match(markup, /transform="translate\(1136 190\) scale\(-1 1\)" class="stage-mirror-x"><g id="stage-u2b"/);
  assert.match(markup, /id="stage-u2b"[^>]*aria-label="Inspect u2b stage"/);
  assert.match(markup, /U2:B/);
  assert.match(markup, /id="wire-feedback"[^>]*points="540,550 520,550 520,640 120,640 120,321 142,321"/);
  assert.doesNotMatch(markup, /id="stage-u3a"/);
});

test('adds an accessible output block matching the reference-input SVG style', () => {
  const markup = renderSchematic();
  const outputBlock = renderToStaticMarkup(
    React.createElement(OutputBlock, { selectedStage: 'output' })
  );

  assert.match(markup, /id="wire-output-probe"[^>]*x1="1168" y1="225" x2="1215" y2="225"/);
  assert.match(markup, /<g transform="translate\(1190 -40\)"><g id="stage-output" class="stage-group"/);
  assert.match(outputBlock, /id="stage-output" class="stage-group selected" data-stage="output" role="button" tabindex="0" aria-label="Inspect output stage"/);
  assert.match(outputBlock, /<rect class="stage-box" x="26" y="220" width="84" height="88" rx="8" stroke="#34d399"/);
  assert.match(outputBlock, /<text class="stage-title" x="68" y="240" text-anchor="middle" fill="#34d399">Y<tspan dy="2" font-size="9">out<\/tspan><\/text>/);
  assert.match(outputBlock, /<polyline points="42,268 50,268 50,251 66,251 66,268 82,268 82,251 94,251"/);
  assert.match(outputBlock, /Output y\(t\)/);
});

test('renders controller stages as accessible selectable SVG groups', () => {
  const markup = renderSchematic();

  for (const stage of ['ref', 'u1a', 'u1b', 'u1c', 'u1d', 'u2a', 'plant_gen', 'output', 'u2b']) {
    assert.match(markup, new RegExp(`id="stage-${stage}"`));
    assert.match(markup, new RegExp(`data-stage="${stage}"`));
    assert.match(markup, new RegExp(`aria-label="Inspect ${stage} stage"`));
  }
  assert.match(markup, /id="stage-u1b" class="stage-group selected"/);
  assert.match(markup, /=36\.0k/);
  assert.match(markup, /id="svg-ri-val"[^>]*>\s*7\.41k\s*<\/text>/);
  assert.match(markup, /R<tspan dy="2" font-size="9">d<\/tspan><tspan dy="-2" font-size="9\.5">=22\.0k<\/tspan>/);
  assert.match(markup, /id="stage-plant_gen"/);
  assert.match(markup, /R=10kΩ C=100nF/);
});

test('uses the confirmed TL074 references for every schematic block', () => {
  const markup = renderSchematic();
  const stageIds = [...markup.matchAll(/<g id="stage-([^"]+)"/g)].map(([, id]) => id);

  assert.deepEqual(stageIds, [
    'ref',
    'u1a',
    'u1b',
    'u1c',
    'u1d',
    'u2a',
    'plant_gen',
    'output',
    'u2b'
  ]);
  assert.match(markup, /U1:A \(Error\)/);
  assert.match(markup, /U1:B \(P-Stage\)/);
  assert.match(markup, /U1:C \(I-Stage\)/);
  assert.match(markup, /U1:D \(D-Stage\)/);
  assert.match(markup, /U2:A \(Sum\)/);
  assert.match(markup, /GENERAL TRANSFER-FUNCTION PLANT/);
  assert.match(markup, /POLES \(3\)/);
});

test('uses the matching op-amp references in stage inspection details', () => {
  const state = {
    num: [1],
    den: [1e-9, 3e-6, 0.003, 1],
    vRef: 2,
    nFilter: 10,
    tauF: 6.11e-5
  };
  const components = {
    hasP: true,
    hasI: true,
    hasD: true,
    rpOhm: 36000,
    kpEff: 3.6,
    riOhm: 7407,
    kiEff: 1350,
    rdOhm: 22000,
    rfdOhm: 2200,
    kdEff: 0.0022,
    tauF: 6.11e-5
  };
  const stageLabels = [
    ['u1a', 'U1:A (Error)'],
    ['u1b', 'U1:B (P-Stage)'],
    ['u1c', 'U1:C (I-Stage)'],
    ['u1d', 'U1:D (D-Stage)'],
    ['u2a', 'U2:A (Summer)'],
    ['u2b', 'U2:B (Feedback Amp)'],
    ['plant_gen', 'G(s) Plant'],
    ['output', 'Plant Output']
  ];

  for (const [stageKey, label] of stageLabels) {
    const markup = renderToStaticMarkup(
      React.createElement(StageInspector, { stageKey, state, components })
    );
    assert.ok(markup.includes(label), `${stageKey} should display ${label}`);
  }

  const plantDetails = renderToStaticMarkup(
    React.createElement(StageInspector, { stageKey: 'plant_gen', state, components })
  );
  assert.match(plantDetails, /3 pole\(s\) and 0 zero\(s\)/);
  assert.match(plantDetails, /second-order sections with Q/);
});

test('applies shared frame, heading, and equation-divider styling to each schematic stage', () => {
  const markup = renderSchematic();
  const stageGroups = markup.match(/<g id="stage-[\s\S]*?<\/g>/g) ?? [];

  assert.equal(stageGroups.length, 9);
  for (const stage of stageGroups) {
    assert.match(stage, /<rect class="stage-box"/);
    assert.match(stage, /stroke="[^"]+"/);
    assert.match(stage, /<text class="stage-title"/);
  }
  assert.match(markup, /<line class="stage-divider"/);
});

test('keeps animated current wires outside stage blocks and reflects flow state', () => {
  const markup = renderSchematic({ phase: 'overshoot' });
  const stageGroups = markup.match(/<g id="stage-[\s\S]*?<\/g>/g) ?? [];

  assert.equal(stageGroups.length, 9);
  for (const stage of stageGroups) {
    assert.doesNotMatch(stage, /flow-(?:forward|reverse|idle)/);
  }
  assert.match(markup, /id="wire-in-p"[^>]*class="current-wire flow-reverse"/);
  assert.match(markup, /id="wire-feedback"[^>]*class="current-wire flow-forward"/);
  assert.match(markup, /id="wire-output-probe"[^>]*class="current-wire flow-reverse"/);
  assert.match(markup, /id="wire-plant-feedback"[^>]*class="current-wire flow-forward"/);
  assert.doesNotMatch(markup, /id="svg-flow-legend-text"/);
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

  assert.match(markup, /id="stage-u1b" class="stage-group stage-bypassed selected"/);
  assert.match(markup, /id="wire-in-p"[^>]*class="current-wire"/);
  assert.match(markup, /id="wire-output-probe"[^>]*class="current-wire"/);
  assert.match(markup, /id="wire-plant-feedback"[^>]*class="current-wire"/);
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
  const plantStage = markup.match(/<g id="stage-plant_gen"[\s\S]*?<\/g>/)?.[0];

  assert.ok(plantStage);
  assert.match(plantStage, /<rect class="stage-box"/);
  assert.match(plantStage, /<text class="stage-title"/);
  assert.match(plantStage, /<text class="stage-subtitle"/);
  assert.match(markup, /id="stage-plant_gen" class="stage-group selected"/);
  assert.match(markup, /N\(s\) = <tspan>2500<\/tspan><tspan>·<\/tspan><tspan>s<\/tspan><tspan> \+ <\/tspan><tspan>30<\/tspan>/);
  assert.match(markup, /D\(s\) = <tspan>s²<\/tspan><tspan> \+ <\/tspan><tspan>30<\/tspan><tspan>·<\/tspan><tspan>s<\/tspan><tspan> \+ <\/tspan><tspan>2500<\/tspan>/);
  assert.match(markup, /data-stage="u2b"/);
});

test('renders one plant block with one colored component rectangle per pole and zero', () => {
  const markup = renderSchematic({
    state: {
      num: [2500, 30],
      den: [1, 30, 2500],
      vRef: 2
    },
    selectedStage: 'plant_gen'
  });
  const plantStage = markup.match(/<g id="stage-plant_gen"[\s\S]*?<\/g>/)?.[0];

  assert.ok(plantStage);
  assert.equal((plantStage.match(/class="pole-section"/g) ?? []).length, 2);
  assert.equal((plantStage.match(/class="zero-section"/g) ?? []).length, 1);
  assert.ok(plantStage.indexOf('N(s) =') < plantStage.indexOf('D(s) ='));
  assert.match(plantStage, /stroke="#38bdf8"/);
  assert.match(plantStage, /stroke="#fb7185"/);
  assert.match(plantStage, /2nd-order/);
  assert.match(markup, /id="wire-output-probe"/);
  assert.doesNotMatch(markup, /Pole 1 \(U3:A\)/);
  assert.doesNotMatch(markup, /stage-u3a/);
});

test('renders every repeated cascade pole inside the general plant block', () => {
  const markup = renderSchematic();
  const plantStage = markup.match(/<g id="stage-plant_gen"[\s\S]*?<\/g>/)?.[0];

  assert.ok(plantStage);
  assert.equal((plantStage.match(/class="pole-section"/g) ?? []).length, 3);
  assert.equal((plantStage.match(/class="zero-section"/g) ?? []).length, 0);
  assert.match(plantStage, /R=10kΩ C=100nF/);
  assert.doesNotMatch(markup, /data-stage="u3a"/);
  assert.doesNotMatch(markup, /data-stage="u2c"/);
  assert.doesNotMatch(markup, /data-stage="u2d"/);
});

test('renders the plant reference-resistance index as an SVG subscript', () => {
  const markup = renderSchematic();
  const plantStage = markup.match(/<g id="stage-plant_gen"[\s\S]*?<\/g>/)?.[0];

  assert.ok(plantStage);
  assert.match(plantStage, /R<tspan dy="2" font-size="8">ref<\/tspan><tspan dy="-2" font-size="9"> = 10kΩ<\/tspan>/);
});

test('uses typographic indices and powers throughout the schematic labels', () => {
  const markup = renderSchematic();

  assert.match(markup, /\+I<tspan dy="2" font-size="7">ref<\/tspan>/);
  assert.match(markup, /C<tspan dy="2" font-size="9">i<\/tspan><tspan dy="-2" font-size="9\.5">=100nF<\/tspan>/);
  assert.match(markup, /K<tspan dy="2" font-size="9">i<\/tspan><tspan dy="-2" font-size="11"> = 1350 s⁻¹<\/tspan>/);
  assert.match(markup, /C<tspan dy="2" font-size="7">d<\/tspan><tspan dy="-2" font-size="8">=100nF<\/tspan>/);
  assert.match(markup, /s³/);
  assert.match(markup, /s²/);
});

test('labels plant poles and zeros with their s-plane roots', () => {
  const markup = renderSchematic({
    state: {
      num: [1, 2],
      den: [1, 3],
      vRef: 2
    }
  });

  assert.match(markup, /Pole 1: s = -3/);
  assert.match(markup, /Zero 1: s = -2/);
  assert.doesNotMatch(markup, /-3 s⁻¹|-2 s⁻¹/);
});

test('marks a zero at the origin without assigning it a finite RC value', () => {
  const markup = renderSchematic({
    state: {
      num: [1, 0],
      den: [1, 1],
      vRef: 2
    }
  });
  const plantStage = markup.match(/<g id="stage-plant_gen"[\s\S]*?<\/g>/)?.[0];

  assert.ok(plantStage);
  assert.equal((plantStage.match(/class="zero-section"/g) ?? []).length, 1);
  assert.match(plantStage, /C=— \(s=0\)/);
});
