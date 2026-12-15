import StageGroup from './StageGroup.jsx';

export default function DerivativeStage({ selectedStage, components }) {
  return (
    <StageGroup stageKey="u3a" selectedStage={selectedStage} bypassed={!components.hasD}>
      <rect className="stage-box" x="334" y="365" width="150" height="150" rx="8" fill="#0f172a" stroke="#a78bfa" strokeWidth="1.6" />
      <text x="409" y="382" textAnchor="middle" fill="#a78bfa" fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">U3:A (D-Stage)</text>
      <text x="409" y="394" textAnchor="middle" fill="#64748b" fontFamily="JetBrains Mono" fontSize="9">Filtered Differentiator</text>

      <line x1="382" y1="442" x2="382" y2="412" stroke="#a78bfa" strokeWidth="1.5" />
      <line x1="382" y1="412" x2="394" y2="412" stroke="#a78bfa" strokeWidth="1.5" />
      <rect x="394" y="406" width="44" height="12" rx="2" fill="#2e1065" stroke="#a78bfa" strokeWidth="1.4" />
      <line x1="438" y1="412" x2="458" y2="412" stroke="#a78bfa" strokeWidth="1.5" />
      <line x1="458" y1="412" x2="458" y2="455" stroke="#a78bfa" strokeWidth="1.5" />
      <text id="svg-rd-val" x="416" y="430" textAnchor="middle" fill="#ddd6fe" fontFamily="JetBrains Mono" fontSize="9.5" fontWeight="700">
        Rd={components.hasD ? `${(components.rdOhm / 1000).toFixed(1)}k` : 'SHORT'}
      </text>

      <rect x="338" y="438" width="18" height="7" rx="1.5" fill="#1e293b" stroke="#a78bfa" strokeWidth="1.2" />
      <text id="svg-rfd-val" x="347" y="433" textAnchor="middle" fill="#c4b5fd" fontFamily="JetBrains Mono" fontSize="8">
        {components.hasD ? `${(components.rfdOhm / 1000).toFixed(2)}k` : 'OFF'}
      </text>
      <line x1="356" y1="442" x2="365" y2="442" stroke="#a78bfa" strokeWidth="1.5" />
      <line x1="365" y1="435" x2="365" y2="449" stroke="#a78bfa" strokeWidth="2.2" />
      <line x1="371" y1="435" x2="371" y2="449" stroke="#a78bfa" strokeWidth="2.2" />
      <text id="svg-cd-val" x="368" y="460" textAnchor="middle" fill="#ddd6fe" fontFamily="JetBrains Mono" fontSize="8">100nF</text>
      <line x1="371" y1="442" x2="392" y2="442" stroke="#a78bfa" strokeWidth="1.5" />

      <polygon points="392,432 392,478 444,455" fill="#1e293b" stroke="#a78bfa" strokeWidth="1.8" />
      <text x="399" y="446" fill="#f87171" fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">-</text>
      <text x="399" y="472" fill="#34d399" fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">+</text>

      <line x1="392" y1="467" x2="380" y2="467" stroke="#94a3b8" strokeWidth="1.3" />
      <line x1="380" y1="467" x2="380" y2="494" stroke="#94a3b8" strokeWidth="1.3" />
      <line x1="372" y1="494" x2="388" y2="494" stroke="#94a3b8" strokeWidth="1.5" />
      <text id="svg-kd-gain" x="424" y="505" textAnchor="middle" fill="#a78bfa" fontFamily="JetBrains Mono" fontSize="9.5" fontWeight="600">
        Kd = {components.hasD ? components.kdEff.toFixed(4) : 'OFF'}
      </text>
    </StageGroup>
  );
}
