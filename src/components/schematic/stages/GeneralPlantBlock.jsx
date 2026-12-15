import StageGroup from './StageGroup.jsx';

export default function GeneralPlantBlock({ model, selectedStage }) {
  return (
    <StageGroup stageKey="plant_gen" selectedStage={selectedStage}>
      <rect className="stage-box" x="688" y="160" width="360" height="235" rx="10" fill="#0f172a" stroke="#34d399" strokeWidth="1.8" />
      <text x="868" y="186" textAnchor="middle" fill="#34d399" fontFamily="JetBrains Mono" fontSize="12" fontWeight="700">
        CONTROLLABLE CANONICAL ANALOG PLANT (ORDER {model.order})
      </text>
      <text x="868" y="205" textAnchor="middle" fill="#64748b" fontFamily="JetBrains Mono" fontSize="9.5">
        State-Space Integrator Chain: dx/dt = A·x + B·u, y = C·x + D·u
      </text>
      <rect x="708" y="222" width="320" height="68" rx="6" fill="#080d1a" stroke="#1e293b" strokeWidth="1.3" />
      <text x="868" y="246" textAnchor="middle" fill="#e2e8f0" fontFamily="JetBrains Mono" fontSize="10.5" fontWeight="600">
        N(s) = {model.numerator}
      </text>
      <line x1="728" y1="256" x2="1008" y2="256" stroke="#34d399" strokeWidth="1.2" />
      <text x="868" y="274" textAnchor="middle" fill="#34d399" fontFamily="JetBrains Mono" fontSize="10.5" fontWeight="600">
        D(s) = {model.denominator}
      </text>
      <g transform="translate(724, 308)">
        <rect x="0" y="0" width="84" height="58" rx="6" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.2" />
        <text x="42" y="22" textAnchor="middle" fill="#38bdf8" fontFamily="JetBrains Mono" fontSize="9.5" fontWeight="700">∫ Stage 1</text>
        <text x="42" y="40" textAnchor="middle" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">R=10k, C=100n</text>
        <line x1="84" y1="29" x2="102" y2="29" stroke="#34d399" strokeWidth="1.8" markerEnd="url(#arrow-green)" />
        <rect x="104" y="0" width="84" height="58" rx="6" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.2" />
        <text x="146" y="22" textAnchor="middle" fill="#38bdf8" fontFamily="JetBrains Mono" fontSize="9.5" fontWeight="700">∫ Stage {model.order}</text>
        <text x="146" y="40" textAnchor="middle" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">State x_{model.order}(t)</text>
        <line x1="188" y1="29" x2="206" y2="29" stroke="#34d399" strokeWidth="1.8" markerEnd="url(#arrow-green)" />
        <rect x="208" y="0" width="80" height="58" rx="6" fill="#1e293b" stroke="#fb7185" strokeWidth="1.2" />
        <text x="248" y="22" textAnchor="middle" fill="#fb7185" fontFamily="JetBrains Mono" fontSize="9.5" fontWeight="700">C·x Sum</text>
        <text x="248" y="40" textAnchor="middle" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">Output y(t)</text>
      </g>
    </StageGroup>
  );
}
