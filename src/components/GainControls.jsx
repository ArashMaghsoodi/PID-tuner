import { useEffect, useState } from 'react';
import { formatResistor } from '../lib/pidSimulation.js';
import { MathText } from './MathFormula.jsx';

const gainSettings = [
  {
    key: 'kp',
    id: 'kp',
    hasGain: 'hasP',
    name: 'Proportional Gain (K_p)',
    min: 0.05,
    max: 15,
    step: 0.05,
    color: 'sky',
    readout: components => ['U1:B Feedback R_p (R_in = 10k):', formatResistor(components.rpOhm)]
  },
  {
    key: 'ki',
    id: 'ki',
    hasGain: 'hasI',
    name: 'Integral Gain (K_i = K_p / T_i)',
    min: 5,
    max: 5000,
    step: 5,
    color: 'amber',
    unit: 's^-1',
    readout: components => ['U1:C Input Resistor R_i (C_i = 100nF):', formatResistor(components.riOhm)]
  },
  {
    key: 'kd',
    id: 'kd',
    hasGain: 'hasD',
    name: 'Derivative Gain (K_d = K_p · T_d)',
    min: 0.0001,
    max: 0.025,
    step: 0.0001,
    color: 'violet',
    unit: 's',
    readout: components => ['U1:D R_d & Filter R_f (C_d = 100nF):', `${formatResistor(components.rdOhm)} / ${formatResistor(components.rfdOhm)}`]
  }
];

const colorClasses = {
  sky: { label: 'text-sky-300', input: 'text-sky-400', readout: 'text-sky-300' },
  amber: { label: 'text-amber-300', input: 'text-amber-400', readout: 'text-amber-300' },
  violet: { label: 'text-violet-300', input: 'text-violet-400', readout: 'text-violet-300' }
};

export default function GainControls({ state, components, onGainChange }) {
  const [gainDrafts, setGainDrafts] = useState({
    kp: state.kp.toFixed(2),
    ki: state.ki.toFixed(0),
    kd: state.kd.toFixed(4)
  });

  useEffect(() => {
    setGainDrafts({
      kp: state.kp.toFixed(2),
      ki: state.ki.toFixed(0),
      kd: state.kd.toFixed(4)
    });
  }, [state.kp, state.ki, state.kd]);

  return (
    <section className="rounded-xl border border-slate-800 bg-slate-925 p-4 shadow-xl">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-sky-400" />
          3. PID Gain Sliders &amp; Analog Values
        </h2>
        <span className="text-[11px] font-mono text-slate-400"><MathText>C_i = C_d = 100 nF</MathText></span>
      </div>
      <div className="space-y-3">
        {gainSettings.map(setting => {
          const isActive = components[setting.hasGain];
          const value = state[setting.key];
          const [readoutLabel, readoutValue] = setting.readout(components);
          const colors = colorClasses[setting.color];
          return (
            <div key={setting.key} id={`card-${setting.key}`} className="p-3 rounded-lg bg-slate-900/90 border border-slate-800 transition" style={{ opacity: isActive ? 1 : 0.42 }}>
              <div className="flex justify-between items-center mb-1">
                <label htmlFor={`slider-${setting.key}`} className={`text-xs font-medium ${colors.label}`}><MathText>{setting.name}</MathText></label>
                <div className="flex items-center gap-1.5">
                  <input id={`num-${setting.key}`} type="number" min="0" step={setting.step} value={gainDrafts[setting.key]} disabled={!isActive} onChange={event => setGainDrafts(current => ({ ...current, [setting.key]: event.target.value }))} onBlur={() => onGainChange(setting.key, gainDrafts[setting.key])} className={`w-20 bg-slate-950 border border-slate-700 rounded px-1.5 py-0.5 text-right text-xs font-mono font-bold ${colors.input} focus:outline-none`} />
                  {setting.unit && <span className="text-[10px] font-mono text-slate-500"><MathText>{setting.unit}</MathText></span>}
                </div>
              </div>
              <input id={`slider-${setting.key}`} type="range" min={setting.min} max={setting.max} step={setting.step} value={Math.min(setting.max, Math.max(setting.min, value))} disabled={!isActive} onChange={event => onGainChange(setting.key, event.target.value)} className="w-full" />
              <div className="flex justify-between items-center mt-1 text-[11px] font-mono text-slate-400">
                <span><MathText>{readoutLabel}</MathText></span>
                <span id={`readout-${setting.key}`} className={`${colors.readout} font-semibold`}>{isActive ? readoutValue : 'Bypassed'}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
