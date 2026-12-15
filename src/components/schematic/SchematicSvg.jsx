import { useMemo } from 'react';
import { formatResistor } from '../../lib/pidSimulation.js';
import { createPlantModel } from '../../lib/plantModel.js';
import DerivativeStage from './stages/DerivativeStage.jsx';
import ErrorSummerBlock from './stages/ErrorSummerBlock.jsx';
import IntegralStage from './stages/IntegralStage.jsx';
import OutputSummerBlock from './stages/OutputSummerBlock.jsx';
import ProportionalStage from './stages/ProportionalStage.jsx';
import ReferenceInputBlock from './stages/ReferenceInputBlock.jsx';
import PlantSection from './PlantSection.jsx';

const FLOW_MESSAGES = {
  transient: '● Transient Step (+e > 0): Positive current flows from V_ref → U2:B → Active PID Branches → U1:A → Plant.',
  overshoot: '● Overshoot Braking (-e < 0): Feedback exceeds V_ref; P & D branch currents REVERSE polarity to pull output down!',
  steady: '● Steady-State Hold (e ≈ 0): P & D currents drop near zero; Integral capacitor Ci holds steady bias current!'
};

function getCurrentWireProps(id, direction, active, flowEnabled, speed) {
  return {
    id,
    className: `current-wire${flowEnabled ? ` ${active ? direction : 'flow-idle'}` : ''}`,
    style: flowEnabled ? { '--flow-speed': speed, opacity: active ? 1 : 0.22 } : undefined
  };
}

export default function SchematicSvg({
  state,
  components,
  controllerSummary,
  phase,
  flowEnabled,
  selectedStage
}) {
  const mainDirection = phase === 'overshoot' ? 'flow-reverse' : phase === 'steady' ? 'flow-idle' : 'flow-forward';
  const speed = phase === 'transient' ? '0.65s' : phase === 'overshoot' ? '0.75s' : '1.8s';
  const plant = useMemo(() => createPlantModel(state), [state]);
  const legend = flowEnabled ? FLOW_MESSAGES[phase] : '● Current animation is disabled.';
  const expression = `${controllerSummary.expression}   |   Rp=${formatResistor(components.rpOhm)}, Ri=${formatResistor(components.riOhm)}, Rd=${formatResistor(components.rdOhm)}`;

  return (
    <svg
      id="schematic-svg"
      viewBox="0 0 1220 710"
      className="w-full min-w-[960px] h-auto select-none block"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <marker id="arrow-green" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" /></marker>
        <marker id="arrow-cyan" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" /></marker>
        <marker id="arrow-amber" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#fbbf24" /></marker>
        <marker id="arrow-violet" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#a78bfa" /></marker>
        <marker id="arrow-rose" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#fb7185" /></marker>
      </defs>

      <rect x="16" y="16" width="640" height="515" rx="12" fill="rgba(56, 189, 248, 0.03)" stroke="#1e293b" strokeDasharray="5 5" />
      <text x="30" y="38" fill="#64748b" fontFamily="JetBrains Mono" fontSize="11" fontWeight="600">ANALOG PID CONTROLLER (INDEPENDENT PARALLEL TOPOLOGY — TL074)</text>
      <rect x="672" y="16" width="532" height="515" rx="12" fill="rgba(52, 211, 153, 0.03)" stroke="#1e293b" strokeDasharray="5 5" />
      <text id="svg-plant-zone-title" x="688" y="38" fill="#64748b" fontFamily="JetBrains Mono" fontSize="11" fontWeight="600">
        ANALOG PLANT REALIZATION G(s) — ORDER {state.den.length - 1}
      </text>

      <ReferenceInputBlock selectedStage={selectedStage} vRef={state.vRef} />
      <path
        {...getCurrentWireProps('wire-ref', 'flow-forward', true, flowEnabled, speed)}
        d="M 110 256 L 146 256"
        stroke="#34d399"
        strokeWidth="2.2"
        markerEnd="url(#arrow-green)"
      />
      <text id="curr-lbl-ref" x="128" y="248" textAnchor="middle" fill="#34d399" fontFamily="JetBrains Mono" fontSize="8.5">+I_ref</text>

      <ErrorSummerBlock selectedStage={selectedStage} />
      <circle cx="304" cy="275" r="3.5" fill="#34d399" />
      <line x1="250" y1="275" x2="286" y2="275" stroke="#34d399" strokeWidth="2.2" />
      <line {...getCurrentWireProps('wire-err-trunk', mainDirection, true, flowEnabled, speed)} x1="286" y1="275" x2="304" y2="275" stroke="#34d399" strokeWidth="2.2" />
      <polyline {...getCurrentWireProps('wire-in-p', mainDirection, components.hasP, flowEnabled, speed)} points="304,275 304,115 330,115" fill="none" stroke="#38bdf8" strokeWidth="2" markerEnd="url(#arrow-cyan)" />
      <line
        {...getCurrentWireProps('wire-in-i', phase === 'steady' ? 'flow-idle' : mainDirection, components.hasI, flowEnabled, speed)}
        x1="304" y1="275" x2="330" y2="275" stroke="#fbbf24" strokeWidth="2" markerEnd="url(#arrow-amber)"
      />
      <polyline {...getCurrentWireProps('wire-in-d', mainDirection, components.hasD, flowEnabled, speed)} points="304,275 304,442 330,442" fill="none" stroke="#a78bfa" strokeWidth="2" markerEnd="url(#arrow-violet)" />

      <ProportionalStage selectedStage={selectedStage} components={components} />
      <IntegralStage selectedStage={selectedStage} components={components} />
      <DerivativeStage selectedStage={selectedStage} components={components} />

      <line x1="440" y1="128" x2="484" y2="128" stroke="#38bdf8" strokeWidth="2" />
      <polyline {...getCurrentWireProps('wire-out-p', mainDirection, components.hasP, flowEnabled, speed)} points="484,128 504,128 504,252 522,252" fill="none" stroke="#38bdf8" strokeWidth="2" markerEnd="url(#arrow-cyan)" />
      <line x1="440" y1="288" x2="484" y2="288" stroke="#fbbf24" strokeWidth="2" />
      <line
        {...getCurrentWireProps('wire-out-i', phase === 'steady' ? 'flow-forward' : mainDirection, components.hasI, flowEnabled, speed)}
        x1="484" y1="288" x2="522" y2="288" stroke="#fbbf24" strokeWidth="2" markerEnd="url(#arrow-amber)"
      />
      <line x1="444" y1="455" x2="484" y2="455" stroke="#a78bfa" strokeWidth="2" />
      <polyline {...getCurrentWireProps('wire-out-d', mainDirection, components.hasD, flowEnabled, speed)} points="484,455 504,455 504,310 522,310" fill="none" stroke="#a78bfa" strokeWidth="2" markerEnd="url(#arrow-violet)" />
      <OutputSummerBlock selectedStage={selectedStage} />

      <line x1="620" y1="278" x2="642" y2="278" stroke="#34d399" strokeWidth="2.4" />
      <line
        {...getCurrentWireProps('wire-u-plant', phase === 'steady' ? 'flow-forward' : mainDirection, true, flowEnabled, speed)}
        x1="642" y1="278" x2="684" y2="278" stroke="#34d399" strokeWidth="2.4" markerEnd="url(#arrow-green)"
      />
      <text id="curr-lbl-u" x="652" y="269" textAnchor="middle" fill="#34d399" fontFamily="JetBrains Mono" fontSize="8.5">+I_u</text>
      <PlantSection
        model={plant}
        selectedStage={selectedStage}
        flowEnabled={flowEnabled}
        phase={phase}
        speed={speed}
      />

      <polyline
        id="wire-feedback"
        points={`1212,${plant.feedbackOutputY} 1212,552 128,552 128,291 150,291`}
        fill="none"
        stroke="#fb7185"
        strokeWidth="2.2"
        className={`current-wire${flowEnabled ? ' flow-forward' : ''}`}
        style={flowEnabled ? { '--flow-speed': speed, opacity: 1 } : undefined}
        markerEnd="url(#arrow-rose)"
      />
      <text id="curr-lbl-fb" x="660" y="544" textAnchor="middle" fill="#fb7185" fontFamily="JetBrains Mono" fontSize="9.5" fontWeight="600">
        ← Negative Feedback Current Path I_fb = y(t) / 10kΩ (Returns to U2:B Virtual Ground)
      </text>

      <g transform="translate(18, 578)">
        <rect x="0" y="0" width="1184" height="112" rx="10" fill="#0b1120" stroke="#1e293b" strokeWidth="1.5" />
        <text x="20" y="25" fill="#38bdf8" fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">
          REAL-TIME ANALOG CIRCUIT SUMMARY &amp; CURRENT FLOW LEGEND:
        </text>
        <text id="svg-eq-text" x="20" y="49" fill="#f8fafc" fontFamily="JetBrains Mono" fontSize="12.5" fontWeight="600">{expression}</text>
        <text id="svg-flow-legend-text" x="20" y="74" fill="#34d399" fontFamily="JetBrains Mono" fontSize="10.5">{legend}</text>
        <text x="20" y="96" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="10">
          ● Click any op-amp stage block above to inspect exact pinouts, resistor/capacitor formulas, and node voltages.
        </text>
      </g>
    </svg>
  );
}
