import { useState } from 'react';
import StageInspector from './StageInspector.jsx';
import SchematicSvg from './schematic/SchematicSvg.jsx';

export default function SchematicPanel({ state, components }) {
  const [selectedStage, setSelectedStage] = useState('u1b');
  const [flowEnabled, setFlowEnabled] = useState(true);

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
            <label className="flex items-center gap-1.5 text-xs text-slate-300 cursor-pointer select-none">
              <input type="checkbox" checked={flowEnabled} onChange={event => setFlowEnabled(event.target.checked)} className="rounded border-slate-700 bg-slate-800 text-sky-500 focus:ring-0" />
              <span>Animate Current</span>
            </label>
          </div>
        </div>
        <div className="w-full overflow-x-auto blueprint-grid relative" onClick={handleSchematicClick} onKeyDown={handleSchematicKeyDown}>
          <SchematicSvg
            state={state}
            components={components}
            phase="transient"
            flowEnabled={flowEnabled}
            selectedStage={selectedStage}
          />
        </div>
      </section>
      <StageInspector stageKey={selectedStage} state={state} components={components} />
    </>
  );
}
