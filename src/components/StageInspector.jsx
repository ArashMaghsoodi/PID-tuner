import { formatNumberSci, formatResistor } from '../lib/pidSimulation.js';
import { createPlantModel } from '../lib/plantModel.js';
import { MathText, TransferFunctionMath } from './MathFormula.jsx';

function getStageDetails(stageKey, state, components) {
  const stages = {
    ref: {
      badge: 'V_ref Source',
      badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
      title: `Reference Step Voltage Generator (${state.vRef.toFixed(2)} V)`,
      tf: `V_ref(s) = ${state.vRef.toFixed(2)} / s`,
      pins: [
        `• Step Amplitude: 0.00 V → ${state.vRef.toFixed(2)} V at t = 0 ms`,
        '• Series Input Resistor: 10.0 kΩ connected to U1:A Pin 2 (-)',
        `• Source Current: I_ref = V_ref / 10k = ${(state.vRef / 10).toFixed(2)} mA into virtual ground`
      ],
      desc: 'Provides the desired setpoint command. Current flows from the reference source through a 10 kΩ precision resistor into the inverting summing node of U1:A.'
    },
    u1a: {
      badge: 'U1:A (Error)',
      badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
      title: 'Error Inverting Summing Amplifier — TL074 (Pins 1, 2, 3)',
      tf: 'V_err(s) = -(V_ref(s) - Y(s)) = -E(s)',
      pins: [
        '• Pin 2 (-): Sums 10 kΩ from V_ref and 10 kΩ from inverted feedback -y(t)',
        '• Pin 3 (+): Connected to GND via 10 kΩ bias-compensation resistor',
        '• Pin 1 (OUT): Drives P (U1:B), I (U1:C), and D (U1:D) parallel branches'
      ],
      desc: 'Computes the closed-loop tracking error e(t) = r(t) - y(t). Kirchhoff’s Current Law at Pin 2 enforces I_ref + I_fb + I_f = 0.'
    },
    u1b: {
      badge: 'U1:B (P-Stage)',
      badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
      title: 'Proportional Amplifier Stage — TL074 (Pins 5, 6, 7)',
      tf: components.hasP
        ? `V_P(s)/V_err(s) = -${formatResistor(components.rpOhm)} / 10k = -${components.kpEff.toFixed(2)}`
        : 'Stage Bypassed in Current Mode',
      pins: [
        `• Pin 6 (-): 10 kΩ input from U1:A Pin 1 + R_p = ${formatResistor(components.rpOhm)} from Pin 7`,
        '• Pin 5 (+): Connected to GND via 10 kΩ resistor',
        '• Pin 7 (OUT): Feeds 10 kΩ summing resistor at U2:A Pin 2'
      ],
      desc: 'Generates an instantaneous output proportional to error. In an independent parallel PID, changing R_p adjusts K_p without affecting K_i or K_d.'
    },
    u1c: {
      badge: 'U1:C (I-Stage)',
      badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
      title: 'Integral Controller Stage — TL074 (Pins 8, 9, 10)',
      tf: components.hasI
        ? `V_I(s)/V_err(s) = -1 / (${formatResistor(components.riOhm)} · 100nF · s) = -${components.kiEff.toFixed(1)} / s`
        : 'Stage Bypassed in Current Mode',
      pins: [
        `• Pin 9 (-): R_i = ${formatResistor(components.riOhm)} from U1:A Pin 1 + C_i = 100 nF from Pin 8`,
        '• Pin 10 (+): Connected to GND via 10 kΩ resistor',
        '• Pin 8 (OUT): Feeds 10 kΩ summing resistor at U2:A Pin 2'
      ],
      desc: 'Integrates error current I_in = V_err / R_i onto feedback capacitor C_i = 100 nF, driving steady-state error to zero.'
    },
    u1d: {
      badge: 'U1:D (D-Stage)',
      badgeClass: 'bg-violet-500/15 text-violet-300 border-violet-500/30',
      title: 'Band-Limited Derivative Stage — TL074 (Pins 12, 13, 14)',
      tf: components.hasD
        ? `V_D(s)/V_err(s) = -(${components.kdEff.toFixed(4)}·s) / (${formatNumberSci(components.tauF)}·s + 1)`
        : 'Stage Bypassed in Current Mode',
      pins: [
        `• Input Series Network: R_fd = ${formatResistor(components.rfdOhm)} in series with C_d = 100 nF`,
        `• Feedback Resistor: R_d = ${formatResistor(components.rdOhm)} between Pin 14 and Pin 13`,
        '• Pin 14 (OUT): Feeds 10 kΩ summing resistor at U2:A Pin 2'
      ],
      desc: `Differentiates the rate of change of error while limiting high-frequency gain via filter pole N = ${state.nFilter} (τ_f = R_d·C_d / N).`
    },
    u2a: {
      badge: 'U2:A (Summer)',
      badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
      title: 'Control Effort Summing Amplifier — TL074 (Pins 1, 2, 3)',
      tf: 'u(s) = -(V_P(s) + V_I(s) + V_D(s)) = +C(s)·E(s)',
      pins: [
        '• Pin 2 (-): Sums active P, I, and D branch outputs via matched 10 kΩ resistors',
        '• Pin 3 (+): Connected to GND via 10 kΩ resistor',
        '• Pin 1 (OUT): 10 kΩ feedback to Pin 2; drives the plant transfer-function block'
      ],
      desc: 'Recombines all active parallel PID currents and restores non-inverting polarity before driving the plant.'
    },
    u2b: {
      badge: 'U2:B (Feedback Amp)',
      badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
      title: 'Plant Output Feedback Amplifier — TL074 (Pins 5, 6, 7)',
      tf: 'V_fb(s) = -Y(s)',
      pins: [
        '• Pin 6 (-): Plant output through a 10 kΩ input resistor',
        '• Pin 5 (+): Connected to GND via 10 kΩ resistor',
        '• Pin 7 (OUT): Returns inverted plant output to U1:A through its input resistor',
        '• R_f = 10 kΩ from Pin 7 to Pin 6 sets the inverting stage gain to -1',
        '• Feedback path is mirrored in the schematic so its input faces the plant output'
      ],
      desc: 'Inverts and buffers the plant output on its return path to U1:A, restoring the negative-feedback polarity.'
    },
    output: {
      badge: 'Plant Output',
      badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
      title: 'Plant Output Monitor',
      tf: 'Y_out(s) = Y(s)',
      pins: [
        '• Reads the plant output y(t) at the output node of G(s).',
        '• The output node also feeds the U2:B negative-feedback amplifier.'
      ],
      desc: 'Displays the measured plant output signal independently of its feedback return to the controller.'
    },
  };

  if (stages[stageKey]) return stages[stageKey];
  if (stageKey === 'plant_gen') {
    const plant = createPlantModel(state);
    return {
      badge: 'G(s) Plant',
      badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
      title: 'General Transfer-Function Plant',
      tf: `G(s) = (${plant.numerator}) / (${plant.denominator})`,
      pins: [
        `• ${plant.poles.length} pole(s) and ${plant.zeros.length} zero(s) are shown in colored RC section cards.`,
        '• R = 10 kΩ reference; C is calculated from real-root or complex-pair frequency.',
        '• Complex-conjugate roots are identified as second-order sections with Q.',
        '• Input: Control effort u(t); Output: y(t) returned through the negative-feedback path.'
      ],
      desc: 'Displays the complete numerator-over-denominator transfer function and its corresponding real and complex RC sections.'
    };
  }

  return {
    badge: 'Plant Stage',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    title: 'Analog Plant Realization',
    tf: `Order ${state.den.length - 1} transfer-function plant`,
    pins: [
      '• General plant transfer-function block.',
      '• Input: Driven by Control Effort u(t) from U2:A Pin 1',
      '• Pole and zero sections use 10 kΩ reference resistors with calculated capacitors.',
      '• Output: Measured plant output y(t) fed back via 10 kΩ resistor to U1:A'
    ],
    desc: 'Models the dynamic system G(s) using first-order and second-order active RC sections.'
  };
}

export default function StageInspector({ stageKey, state, components }) {
  const details = getStageDetails(stageKey, state, components);
  const formula = stageKey === 'plant_gen'
    ? (
      <TransferFunctionMath
        numerator={state.num}
        denominator={state.den}
        className="text-emerald-300"
      />
    )
    : <p className="equation-text text-sky-200"><MathText>{details.tf}</MathText></p>;

  return (
    <section aria-label="Stage details" className="rounded-xl border border-slate-800 bg-slate-925 p-4 shadow-lg">
      <div className="grid gap-2 pb-2.5 mb-3 border-b border-slate-800">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`px-2 py-0.5 rounded text-xs font-mono font-semibold border ${details.badgeClass}`}><MathText>{details.badge}</MathText></span>
          <h2 className="text-sm font-semibold text-slate-100"><MathText>{details.title}</MathText></h2>
        </div>
        <div className="min-w-0 rounded-lg bg-slate-950/80 px-3 py-2">{formula}</div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <div>
          <h3 className="font-mono uppercase tracking-wider text-[11px] text-slate-400 mb-1.5">
            {stageKey === 'plant_gen' ? 'Pole/Zero RC Component Values' : 'Analog Pin-by-Pin Wiring & Component Values'}
          </h3>
          <ul className="space-y-1 font-mono text-slate-300">
            {details.pins.map(pin => <li key={pin}><MathText>{pin}</MathText></li>)}
          </ul>
        </div>
        <div>
          <h3 className="font-mono uppercase tracking-wider text-[11px] text-slate-400 mb-1.5">Circuit Operation &amp; Current Flow</h3>
          <p className="text-slate-300 leading-relaxed"><MathText>{details.desc}</MathText></p>
        </div>
      </div>
    </section>
  );
}
