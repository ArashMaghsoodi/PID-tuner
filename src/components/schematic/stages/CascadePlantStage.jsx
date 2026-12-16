import StageGroup from './StageGroup.jsx';

const STAGE_WIDTH = 114;

export default function CascadePlantStage({ stage, unit, section, x, model, selectedStage }) {
  const stageKey = `u${unit}${section.toLowerCase()}`;

  return (
    <StageGroup stageKey={stageKey} selectedStage={selectedStage}>
      <rect className="stage-box" x={x} y="196" width={STAGE_WIDTH} height="162" rx="8" stroke="#334155" />
      <text className="stage-title" x={x + STAGE_WIDTH / 2} y="214" textAnchor="middle" fill="#e2e8f0">U{unit}:{section} (Pole {stage})</text>
      <text className="stage-subtitle" x={x + STAGE_WIDTH / 2} y="226" textAnchor="middle">10k || {model.capacitorLabel}</text>
      <line x1={x + 28} y1="278" x2={x + 28} y2="242" stroke="#94a3b8" strokeWidth="1.3" />
      <line x1={x + 28} y1="242" x2={x + 98} y2="242" stroke="#94a3b8" strokeWidth="1.3" />
      <line x1={x + 98} y1="242" x2={x + 98} y2="278" stroke="#94a3b8" strokeWidth="1.3" />
      <rect x={x + 48} y="237" width="28" height="9" rx="1.5" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.2" />
      <line x1={x + 40} y1="242" x2={x + 40} y2="254" stroke="#38bdf8" strokeWidth="1.2" />
      <line x1={x + 40} y1="254" x2={x + 59} y2="254" stroke="#38bdf8" strokeWidth="1.2" />
      <line x1={x + 59} y1="249" x2={x + 59} y2="259" stroke="#38bdf8" strokeWidth="1.8" />
      <line x1={x + 65} y1="249" x2={x + 65} y2="259" stroke="#38bdf8" strokeWidth="1.8" />
      <line x1={x + 65} y1="254" x2={x + 86} y2="254" stroke="#38bdf8" strokeWidth="1.2" />
      <line x1={x + 86} y1="254" x2={x + 86} y2="242" stroke="#38bdf8" strokeWidth="1.2" />
      <rect x={x + 6} y="274" width="20" height="7" rx="1.5" fill="#1e293b" stroke="#34d399" strokeWidth="1.2" />
      <line x1={x + 26} y1="278" x2={x + 42} y2="278" stroke="#e2e8f0" strokeWidth="1.4" />
      <polygon points={`${x + 42},264 ${x + 42},306 ${x + 88},278`} fill="#1e293b" stroke="#34d399" strokeWidth="1.6" />
      <line x1={x + 88} y1="278" x2={x + STAGE_WIDTH} y2="278" stroke="#34d399" strokeWidth="1.5" />
      <text x={x + 48} y="277" fill="#f87171" fontFamily="JetBrains Mono" fontSize="9.5" fontWeight="700">-</text>
      <text x={x + 48} y="299" fill="#34d399" fontFamily="JetBrains Mono" fontSize="9.5" fontWeight="700">+</text>
      <line x1={x + 42} y1="296" x2={x + 34} y2="296" stroke="#94a3b8" strokeWidth="1.2" />
      <line x1={x + 34} y1="296" x2={x + 34} y2="324" stroke="#94a3b8" strokeWidth="1.2" />
      <line x1={x + 28} y1="324" x2={x + 40} y2="324" stroke="#94a3b8" strokeWidth="1.4" />
      <line className="stage-divider" x1={x} y1="330" x2={x + STAGE_WIDTH} y2="330" />
      <text x={x + STAGE_WIDTH / 2} y="344" textAnchor="middle" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">
        -1/({model.timeConstantLabel}s+1)
      </text>
    </StageGroup>
  );
}
