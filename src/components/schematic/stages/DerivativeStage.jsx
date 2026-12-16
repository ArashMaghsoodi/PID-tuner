import StageGroup from './StageGroup.jsx';

export default function DerivativeStage({ selectedStage, components }) {
  return (
    <StageGroup stageKey="u1d" selectedStage={selectedStage} bypassed={!components.hasD}>
      <rect className="stage-box" x="334" y="365" width="150" height="180" rx="8" stroke="#a78bfa" />
      <text className="stage-title" x="409" y="382" textAnchor="middle" fill="#a78bfa">U1:D (D-Stage)</text>
      <text className="stage-subtitle" x="409" y="394" textAnchor="middle">TL074 Pins 12,13,14</text>

      <line x1="378" y1="452" x2="378" y2="412" stroke="#a78bfa" strokeWidth="1.5" />
      <line x1="377.25" y1="412" x2="394" y2="412" stroke="#a78bfa" strokeWidth="1.5" />
      <rect x="394" y="406" width="44" height="12" rx="2" fill="#2e1065" stroke="#a78bfa" strokeWidth="1.4" />
      <line x1="438" y1="412" x2="458" y2="412" stroke="#a78bfa" strokeWidth="1.5" />
      <line x1="458" y1="412" x2="458" y2="465" stroke="#a78bfa" strokeWidth="1.5" />
      <text id="svg-rd-val" x="416" y="430" textAnchor="middle" fill="#ddd6fe" fontFamily="JetBrains Mono" fontSize="9.5" fontWeight="700">
        R<tspan dy="2" fontSize="9">d</tspan><tspan dy="-2" fontSize="9.5">={components.hasD ? `${(components.rdOhm / 1000).toFixed(1)}k` : 'SHORT'}</tspan>
      </text>

      <rect x="338" y="448" width="18" height="7" rx="1.5" fill="#1e293b" stroke="#a78bfa" strokeWidth="1.2" />
      <text id="svg-rfd-val" x="347" y="444" textAnchor="middle" fill="#c4b5fd" fontFamily="JetBrains Mono" fontSize="8">
        {components.hasD ? `${(components.rfdOhm / 1000).toFixed(2)}k` : 'OFF'}
      </text>
        <line x1="334" y1="452" x2="338" y2="452" stroke="#a78bfa" strokeWidth="1.5" />
      <line x1="356" y1="452" x2="365" y2="452" stroke="#a78bfa" strokeWidth="1.5" />
      <line x1="365" y1="445" x2="365" y2="459" stroke="#a78bfa" strokeWidth="2.2" />
      <line x1="371" y1="445" x2="371" y2="459" stroke="#a78bfa" strokeWidth="2.2" />
      <text id="svg-cd-val" x="368" y="468" textAnchor="middle" fill="#ddd6fe" fontFamily="JetBrains Mono" fontSize="8">
        C<tspan dy="2" fontSize="7">d</tspan><tspan dy="-2" fontSize="8">=100nF</tspan>
      </text>
      <line x1="371" y1="452" x2="392" y2="452" stroke="#a78bfa" strokeWidth="1.5" />

      <polygon points="392,442 392,488 444,465" fill="#1e293b" stroke="#a78bfa" strokeWidth="1.8" />
      <line x1="445" y1="465" x2="484" y2="465" stroke="#a78bfa" strokeWidth="1.5" />
      <circle cx="458" cy="465" r="2.5" fill="#a78bfa" />
      <text x="395" y="455" fill="#f87171" fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">-</text>
      <text x="395" y="479" fill="#34d399" fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">+</text>
      <text x="450" y="459" textAnchor="end" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">14</text>
      <text x="390" y="450" textAnchor="end" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">13</text>
      <text x="380" y="476" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">12</text>

      <line x1="380" y1="479" x2="392" y2="479" stroke="#94a3b8" strokeWidth="1.3" />
      <line x1="380" y1="479" x2="380" y2="482" stroke="#94a3b8" strokeWidth="1.3" />
      <rect x="376" y="482" width="8" height="16" rx="1.5" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.2" />
      <line x1="380" y1="498" x2="380" y2="502" stroke="#94a3b8" strokeWidth="1.3" />
      <line x1="371" y1="502" x2="389" y2="502" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="375" y1="505" x2="385" y2="505" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="378" y1="508" x2="382" y2="508" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
      <line className="stage-divider" x1="335" y1="516" x2="483" y2="516" />
      <text id="svg-kd-gain" x="410" y="532" textAnchor="middle" fill="#a78bfa" fontFamily="JetBrains Mono" fontSize="11" fontWeight="600">
        K<tspan dy="2" fontSize="9">d</tspan><tspan dy="-2" fontSize="11"> = {components.hasD ? components.kdEff.toFixed(4) : 'OFF'}</tspan>
      </text>
    </StageGroup>
  );
}
