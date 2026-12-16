import { useMemo } from 'react';
import { createPlantModel } from '../../lib/plantModel.js';
import DerivativeStage from './stages/DerivativeStage.jsx';
import ErrorSummerBlock from './stages/ErrorSummerBlock.jsx';
import IntegralStage from './stages/IntegralStage.jsx';
import OutputSummerBlock from './stages/OutputSummerBlock.jsx';
import ProportionalStage from './stages/ProportionalStage.jsx';
import ReferenceInputBlock from './stages/ReferenceInputBlock.jsx';
import PlantSection from './PlantSection.jsx';

const FLOW_MESSAGES = {
  transient: '● Transient Step (+e > 0): Positive current flows from V_ref → U1:A → Active PID Branches → U2:A → Plant.',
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
  phase,
  flowEnabled,
  selectedStage
}) {
  const mainDirection = phase === 'overshoot' ? 'flow-reverse' : phase === 'steady' ? 'flow-idle' : 'flow-forward';
  const speed = phase === 'transient' ? '0.65s' : phase === 'overshoot' ? '0.75s' : '1.8s';
  const plant = useMemo(() => createPlantModel(state), [state]);
  const legend = flowEnabled ? FLOW_MESSAGES[phase] : '● Current animation is disabled.';
  const expression = `Gain settings: Kp=${components.kpEff.toFixed(2)} · Ki=${components.kiEff.toFixed(1)} · Kd=${components.kdEff.toFixed(4)}  |  Rp=${(components.rpOhm / 1000).toFixed(1)}k, Ri=${(components.riOhm / 1000).toFixed(2)}k, Rd=${(components.rdOhm / 1000).toFixed(1)}k`;

  return (
    <svg
      id="schematic-svg"
      viewBox="0 0 1360 680"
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

      <rect x="16" y="16" width="680" height="650" rx="12" fill="rgba(56, 189, 248, 0.03)" stroke="#1e293b" strokeDasharray="5 5" />
      <text x="30" y="38" fill="#64748b" fontFamily="JetBrains Mono" fontSize="11" fontWeight="600">ANALOG PID CONTROLLER</text>
      <text x="30" y="50" fill="#64748b" fontFamily="JetBrains Mono" fontSize="11" fontWeight="600">(INDEPENDENT PARALLEL TOPOLOGY)</text>
      <rect x="708" y="16" width="642" height="650" rx="12" fill="rgba(52, 211, 153, 0.03)" stroke="#1e293b" strokeDasharray="5 5" />
      <text id="svg-plant-zone-title" x="720" y="38" fill="#64748b" fontFamily="JetBrains Mono" fontSize="11" fontWeight="600">
        GENERAL PLANT TRANSFER FUNCTION G(s) — ORDER {state.den.length - 1}
      </text>

      <ReferenceInputBlock selectedStage={selectedStage} vRef={state.vRef} />
      <path
        {...getCurrentWireProps('wire-ref', 'flow-forward', true, flowEnabled, speed)}
        d="M 110 290 L 142 290"
        stroke="#34d399"
        strokeWidth="2.2"
        markerEnd="url(#arrow-green)"
      />
      <text id="curr-lbl-ref" x="124" y="275" textAnchor="middle" fill="#34d399" fontFamily="JetBrains Mono" fontSize="8.5">+I<tspan dy="2" fontSize="7">ref</tspan></text>

      <g transform="translate(10, 30)">
      <ErrorSummerBlock selectedStage={selectedStage} />
      <circle cx="304" cy="274" r="3.5" fill="#34d399" />
      <line {...getCurrentWireProps('wire-err-trunk', mainDirection, true, flowEnabled, speed)} x1="286" y1="274" x2="304" y2="274" stroke="#34d399" strokeWidth="2.2" />
      <polyline {...getCurrentWireProps('wire-in-p', mainDirection, components.hasP, flowEnabled, speed)} points="304,275 304,75 335,75" fill="none" stroke="#38bdf8" strokeWidth="2" markerEnd="url(#arrow-cyan)" />
      <line
        {...getCurrentWireProps('wire-in-i', phase === 'steady' ? 'flow-idle' : mainDirection, components.hasI, flowEnabled, speed)}
        x1="304" y1="273.3" x2="335" y2="273.3" stroke="#fbbf24" strokeWidth="2" markerEnd="url(#arrow-amber)"
      />
      <polyline {...getCurrentWireProps('wire-in-d', mainDirection, components.hasD, flowEnabled, speed)} points="304,275 304,481 335,481" fill="none" stroke="#a78bfa" strokeWidth="2" markerEnd="url(#arrow-violet)" />
      </g>
      <g transform="translate(15, -20)">
        <ProportionalStage selectedStage={selectedStage} components={components} />
      </g>
      <g transform="translate(15, 20)">
        <IntegralStage selectedStage={selectedStage} components={components} />
      </g>
      <g transform="translate(15, 59)">
        <DerivativeStage selectedStage={selectedStage} components={components} />
      </g>

      <polyline {...getCurrentWireProps('wire-out-p', mainDirection, components.hasP, flowEnabled, speed)} points="498,118 510,118 510,252 537,252" fill="none" stroke="#38bdf8" strokeWidth="2" markerEnd="url(#arrow-cyan)" />
      <line
        {...getCurrentWireProps('wire-out-i', phase === 'steady' ? 'flow-forward' : mainDirection, components.hasI, flowEnabled, speed)}
        x1="498" y1="313" x2="510" y2="313" stroke="#fbbf24" strokeWidth="2"
      />
      <line
        {...getCurrentWireProps('wire-out-i2', phase === 'steady' ? 'flow-forward' : mainDirection, components.hasI, flowEnabled, speed)}
        x1="510" y1="313" x2="510" y2="293" stroke="#fbbf24" strokeWidth="2"
      />
      <polyline {...getCurrentWireProps('wire-out-i3', phase === 'steady' ? 'flow-forward' : mainDirection, components.hasI, flowEnabled, speed)} points="509,293 537,293" fill="none" stroke="#fbbf24" strokeWidth="2" markerEnd="url(#arrow-amber)" />
      <polyline {...getCurrentWireProps('wire-out-d', mainDirection, components.hasD, flowEnabled, speed)} points="497,524 520,524 520,310 537,310" fill="none" stroke="#a78bfa" strokeWidth="2" markerEnd="url(#arrow-violet)" />
      <g transform="translate(15, 0)">
        <OutputSummerBlock selectedStage={selectedStage} />
      </g>

      <line
        {...getCurrentWireProps('wire-u-plant', phase === 'steady' ? 'flow-forward' : mainDirection, true, flowEnabled, speed)}
        x1="657" y1="278" x2="725" y2="278" stroke="#34d399" strokeWidth="2.4" markerEnd="url(#arrow-green)"
      />
      <text id="curr-lbl-u" x="680" y="270" textAnchor="middle" fill="#34d399" fontFamily="JetBrains Mono" fontSize="8.5">+I<tspan dy="2" fontSize="7">U</tspan></text>
      <g transform="translate(40, 75)">
        <PlantSection
          model={plant}
          selectedStage={selectedStage}
          flowEnabled={flowEnabled}
          phase={phase}
          speed={speed}
        />
      </g>

      <polyline
        id="wire-feedback"
        points="540,550 520,550 520,640 120,640 120,321 142,321"
        fill="none"
        stroke="#fb7185"
        strokeWidth="2.2"
        className={`current-wire${flowEnabled ? ' flow-forward' : ''}`}
        style={flowEnabled ? { '--flow-speed': speed, opacity: 1 } : undefined}
        markerEnd="url(#arrow-rose)"
      />
      <text id="curr-lbl-fb" x="250" y="628" textAnchor="middle" fill="#fb7185" fontFamily="JetBrains Mono" fontSize="9.5" fontWeight="600">
        ← Feedback via U2:B to U1:A
      </text>

      {/* <g transform="translate(18, 678)">
        <text x="20" y="25" fill="#38bdf8" fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">
          REAL-TIME ANALOG CIRCUIT SUMMARY &amp; CURRENT FLOW LEGEND:
        </text>
        <text id="svg-eq-text" x="20" y="49" fill="#f8fafc" fontFamily="JetBrains Mono" fontSize="12.5" fontWeight="600">{expression}</text>
        <text id="svg-flow-legend-text" x="20" y="74" fill="#34d399" fontFamily="JetBrains Mono" fontSize="10.5">{legend}</text>
        <text x="20" y="96" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="10">
          ● Click any schematic block above to inspect its pinouts, component values, and operation.
        </text>
      </g> */}

    </svg>
  );
}
