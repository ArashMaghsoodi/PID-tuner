import StageGroup from './StageGroup.jsx';

export default function ReferenceInputBlock({ selectedStage, vRef }) {
  return (
    <StageGroup stageKey="ref" selectedStage={selectedStage}>
      <rect className="stage-box" x="26" y="220" width="84" height="76" rx="8" fill="#0f172a" stroke="#34d399" strokeWidth="1.6" />
      <text x="68" y="240" textAnchor="middle" fill="#34d399" fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">V_ref</text>
      <polyline points="42,268 50,268 50,251 66,251 66,268 82,268 82,251 94,251" fill="none" stroke="#34d399" strokeWidth="1.8" />
      <text id="svg-vref-label" x="68" y="286" textAnchor="middle" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="9.5">
        Step {vRef.toFixed(1)}V
      </text>
    </StageGroup>
  );
}
