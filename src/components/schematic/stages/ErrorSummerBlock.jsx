import StageGroup from './StageGroup.jsx';

export default function ErrorSummerBlock({ selectedStage }) {
  return (
    <StageGroup stageKey="u2b" selectedStage={selectedStage}>
      <rect className="stage-box" x="150" y="185" width="136" height="165" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
      <text x="218" y="203" textAnchor="middle" fill="#e2e8f0" fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">U2:B (Error)</text>
      <text x="218" y="216" textAnchor="middle" fill="#64748b" fontFamily="JetBrains Mono" fontSize="9">TL074 Pins 5,6,7</text>

      <line x1="174" y1="260" x2="174" y2="229" stroke="#94a3b8" strokeWidth="1.5" />
      <rect x="194" y="223" width="44" height="12" rx="2" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.3" />
      <line x1="174" y1="229" x2="194" y2="229" stroke="#94a3b8" strokeWidth="1.5" />
      <line x1="238" y1="229" x2="266" y2="229" stroke="#94a3b8" strokeWidth="1.5" />
      <line x1="266" y1="229" x2="266" y2="275" stroke="#94a3b8" strokeWidth="1.5" />
      <text x="216" y="244" textAnchor="middle" fill="#cbd5e1" fontFamily="JetBrains Mono" fontSize="9">Rf=10k</text>

      <rect x="155" y="254" width="22" height="8" rx="1.5" fill="#1e293b" stroke="#34d399" strokeWidth="1.2" />
      <text x="166" y="250" textAnchor="middle" fill="#34d399" fontFamily="JetBrains Mono" fontSize="8.5">10k</text>
      <rect x="155" y="287" width="22" height="8" rx="1.5" fill="#1e293b" stroke="#fb7185" strokeWidth="1.2" />
      <text x="166" y="283" textAnchor="middle" fill="#fb7185" fontFamily="JetBrains Mono" fontSize="8.5">10k</text>

      <circle cx="182" cy="260" r="2.5" fill="#e2e8f0" />
      <line x1="177" y1="291" x2="182" y2="291" stroke="#fb7185" strokeWidth="1.4" />
      <line x1="182" y1="291" x2="182" y2="260" stroke="#e2e8f0" strokeWidth="1.4" />
      <line x1="182" y1="260" x2="198" y2="260" stroke="#e2e8f0" strokeWidth="1.5" />

      <polygon points="198,250 198,300 250,275" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.8" />
      <text x="205" y="264" fill="#f87171" fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">-</text>
      <text x="205" y="293" fill="#34d399" fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">+</text>
      <text x="193" y="257" textAnchor="end" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">6</text>
      <text x="193" y="293" textAnchor="end" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">5</text>
      <text x="255" y="271" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">7</text>

      <line x1="198" y1="289" x2="190" y2="289" stroke="#94a3b8" strokeWidth="1.3" />
      <line x1="190" y1="289" x2="190" y2="305" stroke="#94a3b8" strokeWidth="1.3" />
      <rect x="186" y="305" width="8" height="18" rx="1.5" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.2" />
      <line x1="190" y1="323" x2="190" y2="333" stroke="#94a3b8" strokeWidth="1.3" />
      <line x1="182" y1="333" x2="198" y2="333" stroke="#94a3b8" strokeWidth="1.5" />
      <text x="242" y="339" textAnchor="middle" fill="#38bdf8" fontFamily="JetBrains Mono" fontSize="9">V_err = -(R - Y)</text>
    </StageGroup>
  );
}
