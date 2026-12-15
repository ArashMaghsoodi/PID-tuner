const tabClass = active =>
  active
    ? 'px-3 py-1.5 rounded-md text-xs font-medium transition bg-sky-500/20 text-sky-300 border border-sky-500/30'
    : 'px-3 py-1.5 rounded-md text-xs font-medium text-slate-400 hover:text-slate-200 transition';

export default function Header({ ctrlType, subtitle, activeTab, onTabChange, onAutoTune, onReset }) {
  return (
    <header className="border-b border-slate-800 bg-slate-950/90 backdrop-blur sticky top-0 z-30">
      <div className="max-w-[1640px] mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 font-mono font-bold text-sm shadow-inner">
            C(s)
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-sm sm:text-base font-semibold text-slate-100 tracking-tight break-words">
                Generalized PID Controller &amp; Analog Op-Amp Simulator
              </h1>
              <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                {ctrlType} Mode · TL074 Real Values
              </span>
            </div>
            <p className="text-xs text-slate-400 font-mono mt-0.5">{subtitle}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <nav aria-label="Application views" className="inline-flex flex-wrap rounded-lg bg-slate-900 p-1 border border-slate-800">
            <button type="button" aria-pressed={activeTab === 'schematic'} onClick={() => onTabChange('schematic')} className={`${tabClass(activeTab === 'schematic')} whitespace-nowrap`}>
              Schematic &amp; Scope
            </button>
            <button type="button" aria-pressed={activeTab === 'bom'} onClick={() => onTabChange('bom')} className={`${tabClass(activeTab === 'bom')} whitespace-nowrap`}>
              Component BOM &amp; Pinout
            </button>
          </nav>
          <button type="button" onClick={onAutoTune} title="Auto-tune gains for current plant" className="px-3 py-1.5 rounded-lg text-xs font-mono bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/30 transition">
            Auto-Tune
          </button>
          <button type="button" onClick={onReset} title="Reset to default 3rd-order plant & PID" className="px-3 py-1.5 rounded-lg text-xs font-mono bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 transition">
            Reset
          </button>
        </div>
      </div>
    </header>
  );
}
