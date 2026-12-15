import { useEffect, useRef, useState } from 'react';

const traceOptions = [
  { key: 'ref', label: 'Ref Input', color: '#e2e8f0', dashed: false },
  { key: 'main', label: 'Output y(t)', color: '#34d399', dashed: false },
  { key: 'pOnly', label: 'P-Only', color: '#38bdf8', dashed: true },
  { key: 'iOnly', label: 'I-Only', color: '#fbbf24', dashed: true },
  { key: 'dOnly', label: 'D-Only', color: '#a78bfa', dashed: true }
];

export default function Oscilloscope({ state, simulation }) {
  const canvasRef = useRef(null);
  const [visibleTraces, setVisibleTraces] = useState({
    ref: true, main: true, pOnly: true, iOnly: true, dOnly: true
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = canvas?.parentElement;
    if (!canvas || !container) return undefined;

    function draw() {
      const bounds = container.getBoundingClientRect();
      const width = bounds.width;
      const height = bounds.height;
      const pixelRatio = window.devicePixelRatio || 1;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      const context = canvas.getContext('2d');
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      context.clearRect(0, 0, width, height);

      const padding = { left: 42, right: 14, top: 16, bottom: 24 };
      const plotWidth = width - padding.left - padding.right;
      const plotHeight = height - padding.top - padding.bottom;
      const maxTime = state.tMaxMs / 1000;
      let minValue = Math.min(0, -0.2 * state.vRef);
      let maxValue = state.vRef * 1.45;

      for (const option of traceOptions) {
        if (!visibleTraces[option.key] || option.key === 'ref') continue;
        for (const point of simulation[option.key]) {
          if (!Number.isFinite(point.y)) continue;
          minValue = Math.min(minValue, Math.max(-state.vRef * 3, point.y));
          maxValue = Math.max(maxValue, Math.min(state.vRef * 4, point.y));
        }
      }

      const valueRange = Math.max(0.5, maxValue - minValue);
      const mapX = time => padding.left + (time / maxTime) * plotWidth;
      const mapY = value => padding.top + plotHeight - ((value - minValue) / valueRange) * plotHeight;

      context.strokeStyle = '#1e293b';
      context.lineWidth = 1;
      context.font = '10px "JetBrains Mono", monospace';
      context.fillStyle = '#64748b';
      for (let index = 0; index <= 4; index++) {
        const value = minValue + (index / 4) * valueRange;
        const y = mapY(value);
        context.beginPath();
        context.moveTo(padding.left, y);
        context.lineTo(width - padding.right, y);
        context.stroke();
        context.fillText(`${value.toFixed(1)}V`, 4, y + 3);
      }
      for (let index = 0; index <= 5; index++) {
        const milliseconds = (index / 5) * state.tMaxMs;
        const x = mapX(milliseconds / 1000);
        context.beginPath();
        context.moveTo(x, padding.top);
        context.lineTo(x, height - padding.bottom);
        context.stroke();
        context.fillText(`${milliseconds.toFixed(0)}ms`, x - 12, height - 7);
      }

      function plotTrace(trace, color, dashed, lineWidth) {
        if (!trace?.length) return;
        context.save();
        context.strokeStyle = color;
        context.lineWidth = lineWidth;
        context.setLineDash(dashed ? [6, 4] : []);
        context.beginPath();
        trace.forEach((point, index) => {
          const x = mapX(point.t);
          const y = mapY(point.y);
          if (index === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        });
        context.stroke();
        context.restore();
      }

      if (visibleTraces.ref) {
        plotTrace(simulation.ref, '#e2e8f0', false, 1.8);
      }
      for (const option of traceOptions) {
        if (option.key === 'ref' || !visibleTraces[option.key]) continue;
        plotTrace(simulation[option.key], option.color, option.dashed, option.key === 'main' ? 2.6 : 1.7);
      }
    }

    const observer = new ResizeObserver(draw);
    observer.observe(container);
    draw();
    return () => observer.disconnect();
  }, [simulation, state.tMaxMs, state.vRef, visibleTraces]);

  const metrics = simulation.metrics;
  const metricCards = [
    { label: 'Overshoot', value: `${metrics.overshootPct.toFixed(1)}%`, color: 'text-amber-400' },
    { label: 'Rise Time', value: `${metrics.riseTimeMs.toFixed(2)} ms`, color: 'text-sky-400' },
    { label: 'Settling (2%)', value: `${metrics.settlingTimeMs.toFixed(1)} ms`, color: 'text-violet-400' },
    { label: 'Steady Err', value: `${metrics.steadyErrorPct.toFixed(2)}%`, color: 'text-emerald-400' }
  ];

  return (
    <section className="rounded-xl border border-slate-800 bg-slate-925 p-4 shadow-xl flex flex-col">
      <div className="mb-2">
        <h2 className="text-sm font-semibold text-slate-100">4. Live Closed-Loop Step Response</h2>
        <p className="text-[11px] text-slate-400 font-mono">Solid: Ref &amp; Output | Dashed: P-only, I-only, D-only</p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 mb-2.5 text-[11px] font-mono">
        {traceOptions.map(option => (
          <label key={option.key} className="flex items-center gap-1.5 text-slate-200 cursor-pointer select-none bg-slate-900/70 px-2 py-1 rounded border border-slate-800">
            <input
              type="checkbox"
              checked={visibleTraces[option.key]}
              onChange={event => setVisibleTraces(current => ({ ...current, [option.key]: event.target.checked }))}
              aria-label={`Show ${option.label} trace`}
              className="rounded border-slate-700 bg-slate-800 focus:ring-0"
              style={{ accentColor: option.color }}
            />
            <span className="w-3.5 inline-block" style={{ borderTop: `2px ${option.dashed ? 'dashed' : 'solid'} ${option.color}` }} />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
      <div className="w-full h-64 rounded-lg bg-slate-950 border border-slate-800 relative overflow-hidden">
        <canvas id="scope-canvas" ref={canvasRef} role="img" aria-label="Closed-loop step response graph" className="block w-full h-full" />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3 text-center font-mono">
        {metricCards.map(metric => (
          <div key={metric.label} className="p-2 rounded-lg bg-slate-900 border border-slate-800">
            <div className="text-[10px] text-slate-400 uppercase">{metric.label}</div>
            <div className={`text-xs font-bold ${metric.color} mt-0.5`}>{metric.value}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
