import { useEffect, useRef, useState } from 'react';
import { formatPolynomial, formatResistor } from '../lib/pidSimulation.js';

export default function BillOfMaterials({ state, components, controllerSummary }) {
  const [copyState, setCopyState] = useState('idle');
  const resetCopyTimer = useRef(null);

  useEffect(() => () => window.clearTimeout(resetCopyTimer.current), []);

  const netlist = [
    `PID ANALOG CIRCUIT SUMMARY (${state.ctrlType} Mode)`,
    `Plant G(s) = (${formatPolynomial(state.num)}) / (${formatPolynomial(state.den)})`,
    `Controller ${controllerSummary.expression}`,
    `P-Branch (U2:C): Rin = 10k, Rp = ${formatResistor(components.rpOhm)}`,
    `I-Branch (U2:D): Ri = ${formatResistor(components.riOhm)}, Ci = 100 nF`,
    `D-Branch (U3:A): Rd = ${formatResistor(components.rdOhm)}, Rf_d = ${formatResistor(components.rfdOhm)}, Cd = 100 nF`
  ].join('\n');

  async function copyNetlist() {
    if (!navigator.clipboard?.writeText) {
      setCopyState('error');
      return;
    }

    try {
      await navigator.clipboard.writeText(netlist);
      setCopyState('copied');
      window.clearTimeout(resetCopyTimer.current);
      resetCopyTimer.current = window.setTimeout(() => setCopyState('idle'), 1800);
    } catch {
      setCopyState('error');
    }
  }

  return (
    <section className="rounded-xl border border-slate-800 bg-slate-925 p-5 shadow-xl max-w-5xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-800">
        <div>
          <h2 className="text-base font-semibold text-slate-100">Real-Time Analog Circuit Bill of Materials &amp; Netlist Summary</h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Automatically computed resistor and capacitor values for TL074 quad JFET op-amps (±15V rails).
          </p>
        </div>
        <button type="button" onClick={copyNetlist} className="px-3 py-1.5 rounded-lg text-xs font-mono bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 border border-sky-500/30 transition">
          {copyState === 'copied' ? 'Copied!' : 'Copy Netlist & Values'}
        </button>
      </div>
      {copyState === 'error' && (
        <p role="alert" className="mb-4 text-xs font-mono text-rose-400">
          Could not copy the netlist. Check clipboard permissions and try again.
        </p>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
        <div className="p-4 rounded-lg bg-slate-900/90 border border-slate-800 space-y-2">
          <h3 className="font-bold text-sky-400">CONTROLLER OP-AMP STAGES (TL074 × 2)</h3>
          <ul className="space-y-1.5 text-slate-300 leading-relaxed">
            <li>• <span className="text-slate-100">U2:B (Error Summer):</span> R_ref = 10.0 kΩ, R_fb = 10.0 kΩ, R_f = 10.0 kΩ</li>
            <li>• <span className="text-sky-300">U2:C (P-Stage):</span> R_in = 10.0 kΩ, <strong className="font-bold">Rₚ = {formatResistor(components.rpOhm)}</strong> ({components.hasP ? 'Active' : 'Bypassed'})</li>
            <li>• <span className="text-amber-300">U2:D (I-Stage):</span> <strong className="font-bold">Rᵢ = {formatResistor(components.riOhm)}</strong>, Cᵢ = 100 nF ({components.hasI ? 'Active' : 'Bypassed'})</li>
            <li>• <span className="text-violet-300">U3:A (D-Stage):</span> <strong className="font-bold">R_d = {formatResistor(components.rdOhm)}</strong>, R_fd = {formatResistor(components.rfdOhm)}, C_d = 100 nF ({components.hasD ? 'Active' : 'Bypassed'})</li>
            <li>• <span className="text-emerald-300">U1:A (Output Summer):</span> Matched 10.0 kΩ summing &amp; feedback resistors</li>
          </ul>
        </div>
        <div className="p-4 rounded-lg bg-slate-900/90 border border-slate-800 space-y-2">
          <h3 className="font-bold text-emerald-400">PLANT G(s) &amp; POWER SUPPLY SPECS</h3>
          <ul className="space-y-1.5 text-slate-300 leading-relaxed">
            <li>• <span className="text-slate-100">Plant Transfer Function:</span> ({formatPolynomial(state.num)}) / ({formatPolynomial(state.den)})</li>
            <li>• <span className="text-slate-100">System Order:</span> {state.den.length - 1} (Controllable Canonical / Cascaded RC)</li>
            <li>• <span className="text-slate-100">Reference Step Input:</span> 0 V → {state.vRef.toFixed(2)} V</li>
            <li>• <span className="text-slate-100">Op-Amp Supply Rails:</span> V+ = +15 V (Pin 4), V- = -15 V (Pin 11) with 100 nF decoupling caps</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
