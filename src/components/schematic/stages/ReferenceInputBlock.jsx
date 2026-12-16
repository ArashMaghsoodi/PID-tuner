import StageGroup from './StageGroup.jsx';

export default function ReferenceInputBlock({ selectedStage, vRef }) {
  return (
    <g transform="translate(0 36)">
      <StageGroup stageKey="ref" selectedStage={selectedStage}>
        <rect className="stage-box" x="26" y="220" width="84" height="88" rx="8" stroke="#34d399" />
        <text className="stage-title" x="68" y="240" textAnchor="middle" fill="#34d399">V<tspan dy="2" fontSize="9">ref</tspan></text>
        <polyline points="42,268 50,268 50,251 66,251 66,268 82,268 82,251 94,251" fill="none" stroke="#34d399" strokeWidth="1.8" />
        <line className="stage-divider" x1="26" y1="276" x2="110" y2="276" />
        <text id="svg-vref-label" x="68" y="293" textAnchor="middle" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="9.5">
          Step {vRef.toFixed(1)}V
        </text>
      </StageGroup>
    </g>
  );
}
