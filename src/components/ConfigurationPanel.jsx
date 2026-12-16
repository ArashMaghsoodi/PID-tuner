import { useEffect, useState } from 'react';
import { ControllerTransferMath, MathText, TransferFunctionMath } from './MathFormula.jsx';

const controllerTypes = ['P', 'I', 'PI', 'PD', 'PID'];

export default function ConfigurationPanel({ simulator }) {
  const {
    state, plantPreset, numInput, denInput, plantError, components,
    controllerSummary, setNumInput, setDenInput,
    applyPlant, applyPlantPreset, setControllerType, setSimulationParameter,
    autoScaleWindow
  } = simulator;
  const [parameterDrafts, setParameterDrafts] = useState({
    vRef: String(state.vRef),
    tMaxMs: String(state.tMaxMs),
    nFilter: String(state.nFilter)
  });

  useEffect(() => {
    setParameterDrafts({
      vRef: String(state.vRef),
      tMaxMs: String(state.tMaxMs),
      nFilter: String(state.nFilter)
    });
  }, [state.vRef, state.tMaxMs, state.nFilter]);

  function updateParameterDraft(parameter, value) {
    setParameterDrafts(current => ({ ...current, [parameter]: value }));
  }

  function commitParameter(parameter) {
    setSimulationParameter(parameter, parameterDrafts[parameter]);
  }

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <div className="lg:col-span-6 min-w-0 rounded-xl border border-slate-800 bg-slate-925 p-4 shadow-xl flex flex-col justify-start gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <h2 className="text-sm font-semibold text-slate-100">1. Plant Transfer Function G(s)</h2>
          </div>
          <div className="flex min-w-0 flex-wrap items-center gap-1.5">
            <label htmlFor="plant-preset" className="text-[11px] font-mono text-slate-400">Preset:</label>
            <select id="plant-preset" value={plantPreset} onChange={event => applyPlantPreset(event.target.value)} className="w-full min-w-0 sm:w-auto sm:max-w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1 text-xs font-mono text-slate-200 focus:outline-none focus:border-sky-500">
              <option value="lag3">3rd-Order Lag: 1 / (0.001s + 1)³</option>
              <option value="lag1">1st-Order Thermal/RC: 1 / (0.01s + 1)</option>
              <option value="second_under">2nd-Order Underdamped: 2500 / (s² + 30s + 2500)</option>
              <option value="msd">Mass-Spring-Damper: 1 / (0.0005s² + 0.015s + 1)</option>
              <option value="integrator_lag">Motor Velocity/Pos: 50 / (0.005s² + s)</option>
              <option value="custom">Custom Polynomials</option>
            </select>
          </div>
        </div>
        <div className="flex flex-wrap items-end gap-2">
          <div className="w-full min-w-0 sm:min-w-[12.5rem] sm:flex-1">
            <label htmlFor="input-num" className="block text-[11px] font-mono text-slate-400 mb-1 sm:whitespace-nowrap">Numerator N(s) <span className="text-slate-500">(coeff or poly)</span></label>
            <input id="input-num" type="text" value={numInput} onChange={event => setNumInput(event.target.value)} placeholder="e.g. 1, 2, 3 or s^2 + 3s - 1" className="w-full bg-slate-900 border border-slate-700 focus:border-emerald-400 rounded-lg px-3 py-1.5 text-xs font-mono text-emerald-300 focus:outline-none" />
          </div>
          <div className="w-full min-w-0 sm:min-w-[12.5rem] sm:flex-[1.5]">
            <label htmlFor="input-den" className="block text-[11px] font-mono text-slate-400 mb-1 sm:whitespace-nowrap">Denominator D(s) <span className="text-slate-500">(high → low)</span></label>
            <input id="input-den" type="text" value={denInput} onChange={event => setDenInput(event.target.value)} placeholder="e.g. 1, 2, 3 or s^2 + 3s - 1" className="w-full bg-slate-900 border border-slate-700 focus:border-emerald-400 rounded-lg px-3 py-1.5 text-xs font-mono text-slate-100 focus:outline-none" />
          </div>
          <div className="w-full sm:ml-auto sm:w-auto">
            <button type="button" onClick={applyPlant} className="w-full sm:w-fit whitespace-nowrap py-1.5 px-3 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-xs font-mono font-semibold transition">
              Apply G(s)
            </button>
          </div>
        </div>
        {plantError && <p role="alert" className="text-xs font-mono text-rose-400 bg-rose-500/10 border border-rose-500/30 rounded-lg px-3 py-1.5">⚠ {plantError}</p>}
        <div className="rounded-lg bg-slate-950/90 border border-slate-800/90 px-3 py-2">
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-xs font-medium text-slate-300">Active plant function</span>
            <span id="plant-order-badge" className="shrink-0 text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300">Order {state.den.length - 1}</span>
          </div>
          <TransferFunctionMath
            id="formatted-gs"
            numerator={state.num}
            denominator={state.den}
            className="text-emerald-300"
          />
        </div>
      </div>

      <div className="lg:col-span-6 min-w-0 rounded-xl border border-slate-800 bg-slate-925 p-4 shadow-xl flex flex-col justify-start gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-sky-400" />
            <h2 className="text-sm font-semibold text-slate-100">2. Controller Topology &amp; C(s) Transfer Function</h2>
          </div>
          <div className="inline-flex flex-wrap rounded-lg bg-slate-900 p-1 border border-slate-800 gap-1" role="group" aria-label="Controller type">
            {controllerTypes.map(type => (
              <button key={type} type="button" aria-pressed={state.ctrlType === type} onClick={() => setControllerType(type)} className={state.ctrlType === type ? 'px-2.5 py-1 rounded-md text-xs font-mono font-bold transition bg-sky-500/25 text-sky-300 border border-sky-500/40 shadow-sm' : 'px-2.5 py-1 rounded-md text-xs font-mono font-semibold transition text-slate-400 hover:text-slate-200'}>
                {type}
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-lg bg-slate-950 border border-sky-500/25 p-3 flex flex-col gap-1.5">
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs text-slate-300">
            <span>Parallel Controller Transfer Function C(s):</span>
            <span className="font-mono text-sky-300">Active branches: {controllerSummary.activeBranches.join(' + ') || 'None'}</span>
          </div>
          <ControllerTransferMath
            id="formatted-cs"
            components={components}
            className="text-sky-200"
          />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
          <label className="bg-slate-900/90 border border-slate-800 rounded-lg px-2.5 py-1.5 flex items-center justify-between gap-1">
            <span className="text-slate-400"><MathText>Step V_ref:</MathText></span>
            <input id="input-vref" type="number" step="0.5" min="0.5" max="10" value={parameterDrafts.vRef} onChange={event => updateParameterDraft('vRef', event.target.value)} onBlur={() => commitParameter('vRef')} className="w-14 bg-slate-950 border border-slate-700 rounded px-1.5 py-0.5 text-right text-slate-100 focus:outline-none focus:border-sky-400" />
          </label>
          <label className="bg-slate-900/90 border border-slate-800 rounded-lg px-2.5 py-1.5 flex items-center justify-between gap-1">
            <span className="text-slate-400">Window (ms):</span>
            <input id="input-tmax" type="number" step="5" min="5" max="5000" value={parameterDrafts.tMaxMs} onChange={event => updateParameterDraft('tMaxMs', event.target.value)} onBlur={() => commitParameter('tMaxMs')} className="w-16 bg-slate-950 border border-slate-700 rounded px-1.5 py-0.5 text-right text-slate-100 focus:outline-none focus:border-sky-400" />
          </label>
          <label className="bg-slate-900/90 border border-slate-800 rounded-lg px-2.5 py-1.5 flex items-center justify-between gap-1">
            <span className="text-slate-400">D-Filter N:</span>
            <input id="input-nfilter" type="number" step="2" min="2" max="50" value={parameterDrafts.nFilter} onChange={event => updateParameterDraft('nFilter', event.target.value)} onBlur={() => commitParameter('nFilter')} className="w-14 bg-slate-950 border border-slate-700 rounded px-1.5 py-0.5 text-right text-slate-100 focus:outline-none focus:border-sky-400" />
          </label>
          <button type="button" onClick={autoScaleWindow} className="bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-300 hover:text-sky-300 transition text-center">
            Auto Time Scale
          </button>
        </div>
      </div>
    </section>
  );
}
