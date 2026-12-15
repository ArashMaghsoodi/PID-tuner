import { useEffect, useMemo, useRef, useState } from 'react';
import StageInspector from './StageInspector.jsx';
import { STATIC_SCHEMATIC_MARKUP } from './schematicMarkup.js';
import { createPlantMarkup } from '../lib/plantSvg.js';
import { formatResistor } from '../lib/pidSimulation.js';

function escapeXml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;'
  })[character]);
}

function replaceText(markup, id, value) {
  const pattern = new RegExp(`(<text id="${id}"[^>]*>)[\\s\\S]*?(</text>)`);
  return markup.replace(pattern, (_match, openingTag, closingTag) => `${openingTag}${escapeXml(value)}${closingTag}`);
}

function setWire(markup, id, active, direction, speed, enabled) {
  const pattern = new RegExp(`<([\\w:-]+)([^>]*\\bid="${id}"[^>]*)>`);
  return markup.replace(pattern, (_match, tagName, attributes) => {
    const updatedAttributes = attributes.replace(/\bclass="([^"]*)"/, (_classMatch, classNames) => {
      const baseClasses = classNames.replace(/\bflow-(forward|reverse|idle)\b/g, '').trim();
      const flowClass = enabled ? (active ? direction : 'flow-idle') : '';
      return `class="${[baseClasses, flowClass].filter(Boolean).join(' ')}"`;
    });
    const style = enabled ? ` style="--flow-speed:${speed};opacity:${active ? 1 : 0.22}"` : '';
    const selfClosing = /\/\s*$/.test(updatedAttributes);
    const cleanAttributes = selfClosing ? updatedAttributes.replace(/\/\s*$/, '') : updatedAttributes;
    return `<${tagName}${cleanAttributes}${style}${selfClosing ? ' />' : '>'}`;
  });
}

function createSchematicMarkup(state, components, controllerSummary, phase, flowEnabled) {
  const plant = createPlantMarkup(state);
  let markup = STATIC_SCHEMATIC_MARKUP
    .replace('<g id="dynamic-plant-svg"></g>', plant.markup)
    .replace(
      /(<polyline id="wire-feedback"[^>]*\bpoints=")[^"]*"/,
      (_match, pointsPrefix) => `${pointsPrefix}1212,${plant.feedbackOutputY} 1212,552 128,552 128,291 150,291"`
    );

  markup = replaceText(markup, 'svg-plant-zone-title', `ANALOG PLANT REALIZATION G(s) — ORDER ${state.den.length - 1}`);
  markup = replaceText(markup, 'svg-vref-label', `Step ${state.vRef.toFixed(1)}V`);
  markup = replaceText(markup, 'svg-rp-val', components.hasP ? `Rp=${(components.rpOhm / 1000).toFixed(1)}k` : 'OPEN');
  markup = replaceText(markup, 'svg-kp-gain', components.hasP ? `Kp = ${components.kpEff.toFixed(2)}` : 'OFF');
  markup = replaceText(markup, 'svg-ri-val', components.hasI ? `${(components.riOhm / 1000).toFixed(2)}k` : 'OPEN');
  markup = replaceText(markup, 'svg-ki-gain', components.hasI ? `Ki = ${components.kiEff.toFixed(0)} /s` : 'OFF');
  markup = replaceText(markup, 'svg-rd-val', components.hasD ? `Rd=${(components.rdOhm / 1000).toFixed(1)}k` : 'SHORT');
  markup = replaceText(markup, 'svg-rfd-val', components.hasD ? `${(components.rfdOhm / 1000).toFixed(2)}k` : 'OFF');
  markup = replaceText(markup, 'svg-kd-gain', components.hasD ? `Kd = ${components.kdEff.toFixed(4)}` : 'OFF');
  markup = replaceText(markup, 'svg-eq-text', `${controllerSummary.expression}   |   Rp=${formatResistor(components.rpOhm)}, Ri=${formatResistor(components.riOhm)}, Rd=${formatResistor(components.rdOhm)}`);

  const stageClasses = stageKey => {
    const bypassed = (stageKey === 'u2c' && !components.hasP)
      || (stageKey === 'u2d' && !components.hasI)
      || (stageKey === 'u3a' && !components.hasD);
    return `stage-group${bypassed ? ' stage-bypassed' : ''}`;
  };
  markup = markup.replace(/<g id="stage-([^"]+)" class="stage-group" data-stage="([^"]+)"/g, (_match, _id, stageKey) => {
    return `<g id="stage-${_id}" class="${stageClasses(stageKey)}" data-stage="${stageKey}" role="button" tabindex="0" aria-label="Inspect ${stageKey} stage"`;
  });

  const messages = {
    transient: '● Transient Step (+e > 0): Positive current flows from V_ref → U2:B → Active PID Branches → U1:A → Plant.',
    overshoot: '● Overshoot Braking (-e < 0): Feedback exceeds V_ref; P & D branch currents REVERSE polarity to pull output down!',
    steady: '● Steady-State Hold (e ≈ 0): P & D currents drop near zero; Integral capacitor Ci holds steady bias current!'
  };
  markup = replaceText(markup, 'svg-flow-legend-text', flowEnabled ? messages[phase] : '● Current animation is disabled.');

  const mainDirection = phase === 'overshoot' ? 'flow-reverse' : phase === 'steady' ? 'flow-idle' : 'flow-forward';
  const speed = phase === 'transient' ? '0.65s' : phase === 'overshoot' ? '0.75s' : '1.8s';
  const wires = [
    ['wire-ref', true, 'flow-forward'],
    ['wire-err-trunk', true, mainDirection],
    ['wire-in-p', components.hasP, mainDirection],
    ['wire-out-p', components.hasP, mainDirection],
    ['wire-in-i', components.hasI, phase === 'steady' ? 'flow-idle' : mainDirection],
    ['wire-out-i', components.hasI, phase === 'steady' ? 'flow-forward' : mainDirection],
    ['wire-in-d', components.hasD, mainDirection],
    ['wire-out-d', components.hasD, mainDirection],
    ['wire-u-plant', true, phase === 'steady' ? 'flow-forward' : mainDirection],
    ['wire-feedback', true, 'flow-forward']
  ];
  for (const [id, active, direction] of wires) {
    markup = setWire(markup, id, active, direction, speed, flowEnabled);
  }
  markup = markup.replace(/(<[^>]*class="plant-flow-wire[^"]*"[^>]*>)/g, tag => {
    const flowClass = flowEnabled ? (phase === 'overshoot' ? 'flow-reverse' : 'flow-forward') : '';
    const classes = tag.match(/class="([^"]*)"/)?.[1] || 'plant-flow-wire';
    const nextClasses = classes.replace(/\bflow-(forward|reverse|idle)\b/g, '').trim();
    const updatedTag = tag.replace(/class="[^"]*"/, `class="${[nextClasses, flowClass].filter(Boolean).join(' ')}"`);
    return flowEnabled ? updatedTag.replace(/\/>$/, ` style="--flow-speed:${speed}" />`) : updatedTag;
  });
  return markup;
}

export default function SchematicPanel({ state, components, controllerSummary }) {
  const [selectedStage, setSelectedStage] = useState('u2c');
  const [phase, setPhase] = useState('transient');
  const [flowEnabled, setFlowEnabled] = useState(true);
  const schematicRef = useRef(null);
  const markup = useMemo(
    () => createSchematicMarkup(state, components, controllerSummary, phase, flowEnabled),
    [state, components, controllerSummary, phase, flowEnabled]
  );

  useEffect(() => {
    const stages = schematicRef.current?.querySelectorAll('[data-stage]');
    stages?.forEach(stage => stage.classList.toggle('selected', stage.getAttribute('data-stage') === selectedStage));
  }, [markup, selectedStage]);

  function handleSchematicClick(event) {
    const stage = event.target.closest('[data-stage]');
    if (stage) setSelectedStage(stage.getAttribute('data-stage'));
  }

  function handleSchematicKeyDown(event) {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const stage = event.target.closest('[data-stage]');
    if (!stage) return;
    event.preventDefault();
    setSelectedStage(stage.getAttribute('data-stage'));
  }

  return (
    <>
      <section className="rounded-xl border border-slate-800 bg-slate-925 overflow-hidden shadow-2xl">
        <div className="px-4 py-2.5 border-b border-slate-800 bg-slate-900/80 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono">
            <span className="flex items-center gap-1.5 text-emerald-400"><span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />Forward I/V</span>
            <span className="flex items-center gap-1.5 text-sky-400"><span className="w-2.5 h-2.5 rounded-full bg-sky-400" />P-Branch</span>
            <span className="flex items-center gap-1.5 text-amber-400"><span className="w-2.5 h-2.5 rounded-full bg-amber-400" />I-Branch</span>
            <span className="flex items-center gap-1.5 text-violet-400"><span className="w-2.5 h-2.5 rounded-full bg-violet-400" />D-Branch</span>
            <span className="flex items-center gap-1.5 text-rose-400"><span className="w-2.5 h-2.5 rounded-full bg-rose-400" />Feedback</span>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <label htmlFor="current-phase-mode" className="flex items-center gap-1.5 font-mono text-[11px] text-slate-300 bg-slate-950 px-2 py-1 rounded border border-slate-800">
              <span>Phase:</span>
              <select id="current-phase-mode" value={phase} onChange={event => setPhase(event.target.value)} className="max-w-[160px] bg-transparent text-sky-300 focus:outline-none cursor-pointer">
                <option value="transient">Transient Step (+e → +u)</option>
                <option value="overshoot">Overshoot Braking (-e → -u)</option>
                <option value="steady">Steady-State Hold (e ≈ 0)</option>
              </select>
            </label>
            <label className="flex items-center gap-1.5 text-xs text-slate-300 cursor-pointer select-none">
              <input type="checkbox" checked={flowEnabled} onChange={event => setFlowEnabled(event.target.checked)} className="rounded border-slate-700 bg-slate-800 text-sky-500 focus:ring-0" />
              <span>Animate Current</span>
            </label>
          </div>
        </div>
        <div ref={schematicRef} className="w-full overflow-x-auto blueprint-grid relative" onClick={handleSchematicClick} onKeyDown={handleSchematicKeyDown} dangerouslySetInnerHTML={{ __html: markup }} />
      </section>
      <StageInspector stageKey={selectedStage} state={state} components={components} />
    </>
  );
}
