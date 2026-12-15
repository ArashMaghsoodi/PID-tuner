import { formatNumberSci, formatPolynomial, formatResistor } from '../lib/pidSimulation.js';

function getStageDetails(stageKey, state, components) {
  const stages = {
    ref: {
      badge: 'V_ref Source',
      badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
      title: `Reference Step Voltage Generator (${state.vRef.toFixed(2)} V)`,
      tf: `V_ref(s) = ${state.vRef.toFixed(2)} / s`,
      pins: [
        `• Step Amplitude: 0.00 V → ${state.vRef.toFixed(2)} V at t = 0 ms`,
        '• Series Input Resistor: 10.0 kΩ connected to U2:B Pin 6 (-)',
        `• Source Current: I_ref = V_ref / 10k = ${(state.vRef / 10).toFixed(2)} mA into virtual ground`
      ],
      desc: 'Provides the desired setpoint command. Current flows from the reference source through a 10 kΩ precision resistor into the inverting summing node of U2:B.'
    },
    u2b: {
      badge: 'U2:B (Error)',
      badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
      title: 'Error Inverting Summing Amplifier — TL074 (Pins 5, 6, 7)',
      tf: 'V_err(s) = -(V_ref(s) - Y(s)) = -E(s)',
      pins: [
        '• Pin 6 (-): Sums 10 kΩ from V_ref and 10 kΩ from inverted feedback -y(t)',
        '• Pin 5 (+): Connected to GND via 10 kΩ bias-compensation resistor',
        '• Pin 7 (OUT): Drives P (U2:C), I (U2:D), and D (U3:A) parallel branches'
      ],
      desc: 'Computes the closed-loop tracking error e(t) = r(t) - y(t). Kirchhoff’s Current Law at Pin 6 enforces I_ref + I_fb + I_f = 0.'
    },
    u2c: {
      badge: 'U2:C (P-Stage)',
      badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
      title: 'Proportional Amplifier Stage — TL074 (Pins 8, 9, 10)',
      tf: components.hasP
        ? `V_P(s)/V_err(s) = -${formatResistor(components.rpOhm)} / 10k = -${components.kpEff.toFixed(2)}`
        : 'Stage Bypassed in Current Mode',
      pins: [
        `• Pin 9 (-): 10 kΩ input from U2:B Pin 7 + Rp = ${formatResistor(components.rpOhm)} from Pin 8`,
        '• Pin 10 (+): Connected to GND via 10 kΩ resistor',
        '• Pin 8 (OUT): Feeds 10 kΩ summing resistor at U1:A Pin 2'
      ],
      desc: 'Generates an instantaneous output proportional to error. In an independent parallel PID, changing Rp adjusts Kp without affecting Ki or Kd.'
    },
    u2d: {
      badge: 'U2:D (I-Stage)',
      badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
      title: 'Integral Controller Stage — TL074 (Pins 12, 13, 14)',
      tf: components.hasI
        ? `V_I(s)/V_err(s) = -1 / (${formatResistor(components.riOhm)} · 100nF · s) = -${components.kiEff.toFixed(1)} / s`
        : 'Stage Bypassed in Current Mode',
      pins: [
        `• Pin 13 (-): Ri = ${formatResistor(components.riOhm)} from U2:B Pin 7 + Ci = 100 nF from Pin 14`,
        '• Pin 12 (+): Connected to GND via 10 kΩ resistor',
        '• Pin 14 (OUT): Feeds 10 kΩ summing resistor at U1:A Pin 2'
      ],
      desc: 'Integrates error current I_in = V_err / Ri onto feedback capacitor Ci = 100 nF, driving steady-state error to zero.'
    },
    u3a: {
      badge: 'U3:A (D-Stage)',
      badgeClass: 'bg-violet-500/15 text-violet-300 border-violet-500/30',
      title: 'Band-Limited Derivative Stage — TL074 (Pins 1, 2, 3)',
      tf: components.hasD
        ? `V_D(s)/V_err(s) = -(${components.kdEff.toFixed(4)}·s) / (${formatNumberSci(components.tauF)}·s + 1)`
        : 'Stage Bypassed in Current Mode',
      pins: [
        `• Input Series Network: Rf_d = ${formatResistor(components.rfdOhm)} in series with Cd = 100 nF`,
        `• Feedback Resistor: Rd = ${formatResistor(components.rdOhm)} between Pin 1 and Pin 2`,
        '• Pin 1 (OUT): Feeds 10 kΩ summing resistor at U1:A Pin 2'
      ],
      desc: `Differentiates the rate of change of error while limiting high-frequency gain via filter pole N = ${state.nFilter} (τ_f = Rd·Cd / N).`
    },
    u1a: {
      badge: 'U1:A (Summer)',
      badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
      title: 'Control Effort Summing Amplifier — TL074 (Pins 1, 2, 3)',
      tf: 'u(s) = -(V_P(s) + V_I(s) + V_D(s)) = +C(s)·E(s)',
      pins: [
        '• Pin 2 (-): Sums active P, I, and D branch outputs via matched 10 kΩ resistors',
        '• Pin 3 (+): Connected to GND via 10 kΩ resistor',
        '• Pin 1 (OUT): 10 kΩ feedback to Pin 2; delivers control voltage u(t) to Plant G(s)'
      ],
      desc: 'Recombines all active parallel PID currents and restores non-inverting polarity before driving the plant.'
    },
    u2a: {
      badge: 'U2:A (Output Amp)',
      badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
      title: 'Output Amplifier & Feedback Stage — TL074',
      tf: 'y(t) = G(s) · u(t)',
      pins: [
        '• Input: 10 kΩ resistor from the final plant pole to the inverting input',
        '• Feedback: Gain-dependent resistor from output to the inverting input',
        '• Non-inverting input: Grounded through a 10 kΩ resistor',
        '• Output: y(t) drives the plant output and the negative-feedback return'
      ],
      desc: 'Restores the plant output polarity and gain, then routes the output to the feedback path through U2:B.'
    }
  };

  if (stages[stageKey]) return stages[stageKey];

  const poleMatch = stageKey.match(/^plant(\d+)$/);
  const poleNumber = poleMatch ? Number(poleMatch[1]) : null;
  const order = state.den.length - 1;
  const isPureCascade = order >= 1 && order <= 3 && state.num.length === 1 && Math.abs(state.den[order]) > 1e-12;
  const poleInfo = isPureCascade && poleNumber && poleNumber <= order
    ? `Pole ${poleNumber} of the ${state.den.length - 1}-stage cascaded plant realization.`
    : 'Plant stage in the controllable canonical realization.';

  return {
    badge: 'Plant Stage',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    title: `Analog Plant Realization — G(s) = (${formatPolynomial(state.num)}) / (${formatPolynomial(state.den)})`,
    tf: `Order ${state.den.length - 1} Controllable Canonical / Cascaded Op-Amp Network`,
    pins: [
      `• ${poleInfo}`,
      '• Input: Driven by Control Effort u(t) from U1:A Pin 1',
      '• Internal States: Realized using precision 10 kΩ resistors & 100 nF NPO/C0G capacitors',
      '• Output: Measured plant output y(t) fed back via 10 kΩ resistor to U2:B'
    ],
    desc: 'Models the physical dynamic system G(s) in continuous time using active RC integrator/lag blocks.'
  };
}

export default function StageInspector({ stageKey, state, components }) {
  const details = getStageDetails(stageKey, state, components);

  return (
    <section aria-label="Stage details" className="rounded-xl border border-slate-800 bg-slate-925 p-4 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <span className={`px-2 py-0.5 rounded text-xs font-mono font-semibold border ${details.badgeClass}`}>{details.badge}</span>
          <h2 className="text-sm font-semibold text-slate-100">{details.title}</h2>
        </div>
        <span className="text-xs font-mono text-sky-400 bg-slate-900 px-2.5 py-1 rounded border border-slate-800">{details.tf}</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <div>
          <h3 className="font-mono uppercase tracking-wider text-[11px] text-slate-400 mb-1.5">Analog Pin-by-Pin Wiring &amp; Component Values</h3>
          <ul className="space-y-1 font-mono text-slate-300">
            {details.pins.map(pin => <li key={pin}>{pin}</li>)}
          </ul>
        </div>
        <div>
          <h3 className="font-mono uppercase tracking-wider text-[11px] text-slate-400 mb-1.5">Circuit Operation &amp; Current Flow</h3>
          <p className="text-slate-300 leading-relaxed">{details.desc}</p>
        </div>
      </div>
    </section>
  );
}
