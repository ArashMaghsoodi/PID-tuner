import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import DerivativeStage from '../src/components/schematic/stages/DerivativeStage.jsx';
import ErrorSummerBlock from '../src/components/schematic/stages/ErrorSummerBlock.jsx';
import GeneralPlantBlock from '../src/components/schematic/stages/GeneralPlantBlock.jsx';
import IntegralStage from '../src/components/schematic/stages/IntegralStage.jsx';
import OutputAmplifierBlock from '../src/components/schematic/stages/OutputAmplifierBlock.jsx';
import OutputBlock from '../src/components/schematic/stages/OutputBlock.jsx';
import OutputSummerBlock from '../src/components/schematic/stages/OutputSummerBlock.jsx';
import ProportionalStage from '../src/components/schematic/stages/ProportionalStage.jsx';
import ReferenceInputBlock from '../src/components/schematic/stages/ReferenceInputBlock.jsx';
import { createPlantModel } from '../src/lib/plantModel.js';
import '../styles.css';
import './schematics-showcase.css';

const controllerValues = {
  hasP: true,
  hasI: true,
  hasD: true,
  rpOhm: 36000,
  kpEff: 3.6,
  riOhm: 7407.4,
  kiEff: 1350,
  rdOhm: 22000,
  rfdOhm: 611.1,
  kdEff: 0.0022
};

const generalModel = createPlantModel({
  num: [2500, 30],
  den: [1, 30, 2500]
});

const blocks = [
  {
    stageKey: 'ref',
    title: 'Reference input',
    description: 'Step input source',
    viewBox: '16 210 104 106',
    render: selectedStage => <ReferenceInputBlock selectedStage={selectedStage} vRef={2} />
  },
  {
    stageKey: 'u1a',
    title: 'Error summer',
    description: 'U1:A · inverting error amplifier',
    viewBox: '126 175 170 215',
    render: selectedStage => <ErrorSummerBlock selectedStage={selectedStage} />
  },
  {
    stageKey: 'u1b',
    title: 'Proportional stage',
    description: 'U1:B · independently adjustable P branch',
    viewBox: '324 38 170 215',
    render: selectedStage => <ProportionalStage selectedStage={selectedStage} components={controllerValues} />
  },
  {
    stageKey: 'u1c',
    title: 'Integral stage',
    description: 'U1:C · capacitive-feedback integrator',
    viewBox: '324 194 170 170',
    render: selectedStage => <IntegralStage selectedStage={selectedStage} components={controllerValues} />
  },
  {
    stageKey: 'u1d',
    title: 'Derivative stage',
    description: 'U1:D · filtered differentiator',
    viewBox: '324 355 170 180',
    render: selectedStage => <DerivativeStage selectedStage={selectedStage} components={controllerValues} />
  },
  {
    stageKey: 'u2a',
    title: 'Output summer',
    description: 'U2:A · combines the P, I, and D branches',
    viewBox: '516 180 136 210',
    render: selectedStage => <OutputSummerBlock selectedStage={selectedStage} />
  },
  {
    stageKey: 'u2b',
    title: 'Feedback output amplifier',
    description: 'U2:B · mirrored inverting stage on feedback return',
    viewBox: '488 180 160 210',
    render: selectedStage => (
      <OutputAmplifierBlock
        x={500}
        gainResistance={10}
        selectedStage={selectedStage}
        mirrorX
      />
    )
  },
  {
    stageKey: 'plant_gen',
    title: 'General transfer-function plant',
    description: '2 poles · 1 zero · root-derived RC sections',
    viewBox: '678 42 500 320',
    render: selectedStage => (
      <GeneralPlantBlock model={generalModel} selectedStage={selectedStage} />
    )
  },
  {
    stageKey: 'output',
    title: 'Plant output',
    description: 'Y_out · measured plant response signal',
    viewBox: '16 210 104 106',
    render: selectedStage => <OutputBlock selectedStage={selectedStage} />
  }
];

function ShowcaseCard({ block, selectedStage }) {
  return (
    <article className="showcase-card">
      <header className="card-header">
        <div>
          <h2>{block.title}</h2>
          <p>{block.description}</p>
        </div>
        <code>{block.stageKey}</code>
      </header>
      <figure className="stage-preview">
        <svg viewBox={block.viewBox} aria-label={block.title}>
          {block.render(selectedStage)}
        </svg>
      </figure>
    </article>
  );
}

function SchematicsShowcase() {
  const [selectedStage, setSelectedStage] = useState('');

  function selectStage(event) {
    const stage = event.target.closest('[data-stage]');
    if (stage) setSelectedStage(stage.getAttribute('data-stage'));
  }

  function selectStageByKeyboard(event) {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const stage = event.target.closest('[data-stage]');
    if (!stage) return;
    event.preventDefault();
    setSelectedStage(stage.getAttribute('data-stage'));
  }

  const selectedBlock = blocks.find(block => block.stageKey === selectedStage);

  return (
    <main className="showcase-shell" onClick={selectStage} onKeyDown={selectStageByKeyboard}>
      <header className="showcase-header">
        <div>
          <p className="eyebrow">PID-tuner · component workbench</p>
          <h1>Schematic stage showcase</h1>
          <p className="intro">
            Compare the real SVG stage components side by side. Select a block to highlight it;
            use this page to tune each component independently.
          </p>
        </div>
        <p className="selection-status" aria-live="polite">
          {selectedBlock ? `Selected: ${selectedBlock.title}` : 'Select a block to highlight it'}
        </p>
      </header>

      <section className="stage-grid" aria-label="All schematic stage blocks">
        {blocks.map(block => (
          <ShowcaseCard
            key={block.stageKey}
            block={block}
            selectedStage={selectedStage}
          />
        ))}
      </section>
    </main>
  );
}

const root = createRoot(document.getElementById('showcase-root'));

root.render(
  <StrictMode>
    <SchematicsShowcase />
  </StrictMode>
);

if (import.meta.hot) {
  import.meta.hot.dispose(() => root.unmount());
}
