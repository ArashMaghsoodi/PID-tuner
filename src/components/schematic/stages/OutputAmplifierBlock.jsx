import StageGroup from './StageGroup.jsx';

export default function OutputAmplifierBlock({ x, gainResistance, selectedStage }) {
  return (
    <StageGroup stageKey="u2a" selectedStage={selectedStage}>
      <rect className="stage-box" x={x} y="196" width="96" height="162" rx="8" fill="#0f172a" stroke="#fb7185" strokeWidth="1.6" />
      <text x={x + 48} y="214" textAnchor="middle" fill="#fb7185" fontFamily="JetBrains Mono" fontSize="10.5" fontWeight="700">Output Amp</text>
      <text x={x + 48} y="226" textAnchor="middle" fill="#64748b" fontFamily="JetBrains Mono" fontSize="8.5">Rf={gainResistance.toFixed(1)}k</text>
      <line x1={x} y1="278" x2={x + 3} y2="278" stroke="#34d399" strokeWidth="1.4" />
      <rect x={x + 3} y="274" width="18" height="8" rx="1.5" fill="#1e293b" stroke="#fb7185" strokeWidth="1.2" />
      <text x={x + 12} y="270" textAnchor="middle" fill="#fda4af" fontFamily="JetBrains Mono" fontSize="7.5">10k</text>
      <line x1={x + 21} y1="278" x2={x + 26} y2="278" stroke="#fb7185" strokeWidth="1.4" />
      <line x1={x + 26} y1="278" x2={x + 26} y2="244" stroke="#fb7185" strokeWidth="1.3" />
      <line x1={x + 26} y1="244" x2={x + 36} y2="244" stroke="#fb7185" strokeWidth="1.3" />
      <rect x={x + 36} y="239" width="32" height="10" rx="1.5" fill="#1e293b" stroke="#fb7185" strokeWidth="1.2" />
      <line x1={x + 68} y1="244" x2={x + 72} y2="244" stroke="#fb7185" strokeWidth="1.3" />
      <line x1={x + 72} y1="244" x2={x + 72} y2="285" stroke="#fb7185" strokeWidth="1.3" />
      <polygon points={`${x + 26},264 ${x + 26},306 ${x + 72},285`} fill="#1e293b" stroke="#fb7185" strokeWidth="1.6" />
      <text x={x + 32} y="277" fill="#f87171" fontFamily="JetBrains Mono" fontSize="9.5" fontWeight="700">-</text>
      <text x={x + 32} y="299" fill="#34d399" fontFamily="JetBrains Mono" fontSize="9.5" fontWeight="700">+</text>
      <line x1={x + 26} y1="299" x2={x + 26} y2="313" stroke="#94a3b8" strokeWidth="1.2" />
      <rect x={x + 22} y="313" width="8" height="16" rx="1.5" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.2" />
      <line x1={x + 26} y1="329" x2={x + 26} y2="338" stroke="#94a3b8" strokeWidth="1.2" />
      <line x1={x + 20} y1="338" x2={x + 32} y2="338" stroke="#94a3b8" strokeWidth="1.3" />
      <line x1={x + 22} y1="342" x2={x + 30} y2="342" stroke="#94a3b8" strokeWidth="1.3" />
      <line x1={x + 24} y1="346" x2={x + 28} y2="346" stroke="#94a3b8" strokeWidth="1.3" />
      <text x={x + 35} y="325" fill="#cbd5e1" fontFamily="JetBrains Mono" fontSize="7.5">Rg=10k</text>
      <text x={x + 48} y="352" textAnchor="middle" fill="#fb7185" fontFamily="JetBrains Mono" fontSize="8.5">y(t) Out</text>
    </StageGroup>
  );
}
