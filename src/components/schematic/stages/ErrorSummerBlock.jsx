import StageGroup from './StageGroup.jsx';

export default function ErrorSummerBlock({ selectedStage }) {
  return (
    <StageGroup stageKey="u1a" selectedStage={selectedStage}>
      <rect className="stage-box" x="136" y="185" width="150" height="195" rx="8" stroke="#334155" />
      <text className="stage-title" x="211" y="203" textAnchor="middle" fill="#e2e8f0">U1:A (Error)</text>
      <text className="stage-subtitle" x="211" y="216" textAnchor="middle">TL074 Pins 1,2,3</text>

      <line x1="182" y1="260" x2="182" y2="229" stroke="#94a3b8" strokeWidth="1.5" />
      <rect x="194" y="223" width="44" height="12" rx="2" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.3" />
      <line x1="182" y1="229" x2="194" y2="229" stroke="#94a3b8" strokeWidth="1.5" />
      <line x1="238" y1="229" x2="266" y2="229" stroke="#94a3b8" strokeWidth="1.5" />
      <line x1="266" y1="229" x2="266" y2="275" stroke="#94a3b8" strokeWidth="1.5" />
      <text x="216" y="244" textAnchor="middle" fill="#e2e8f0" fontFamily="JetBrains Mono" fontSize="9">
        R<tspan dy="2" fontSize="7">f</tspan><tspan dy="-2" fontSize="9">=10k</tspan>
      </text>

      <line x1="137" y1="260" x2="150" y2="260" stroke="#34d399" strokeWidth="1.4" />
      <rect x="150" y="256" width="22" height="8" rx="1.5" fill="#1e293b" stroke="#34d399" strokeWidth="1.2" />
      <text x="161" y="252" textAnchor="middle" fill="#34d399" fontFamily="JetBrains Mono" fontSize="8.5">10k</text>
      <line x1="172" y1="260" x2="182" y2="260" stroke="#34d399" strokeWidth="1.4" />
      <line x1="137" y1="291" x2="150" y2="291" stroke="#fb7185" strokeWidth="1.4" />
      <rect x="150" y="287" width="22" height="8" rx="1.5" fill="#1e293b" stroke="#fb7185" strokeWidth="1.2" />
      <text x="161" y="283" textAnchor="middle" fill="#fb7185" fontFamily="JetBrains Mono" fontSize="8.5">10k</text>

      <line x1="172" y1="291" x2="182" y2="291" stroke="#fb7185" strokeWidth="1.4" />
      <line x1="182" y1="291" x2="182" y2="260" stroke="#fb7185" strokeWidth="1.4" />
      <line x1="182" y1="260" x2="198" y2="260" stroke="#94a3b8" strokeWidth="1.5" />
      <circle cx="182" cy="260" r="2.5" fill="#94a3b8" />

      <polygon points="198,250 198,300 250,275" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.8" />
      <line x1="250" y1="275" x2="285" y2="275" stroke="#94a3b8" strokeWidth="2.2" />
      <circle cx="266" cy="275" r="2.5" fill="#94a3b8" />
      <text x="200" y="264" fill="#f87171" fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">-</text>
      <text x="200" y="293" fill="#34d399" fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">+</text>
      <text x="195" y="256" textAnchor="end" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">2</text>
      <text x="190" y="284" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">3</text>
      <text x="250" y="270" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">1</text>

      <line x1="198" y1="289" x2="190" y2="289" stroke="#94a3b8" strokeWidth="1.3" />
      <line x1="190" y1="289" x2="190" y2="305" stroke="#94a3b8" strokeWidth="1.3" />
      <rect x="186" y="305" width="8" height="18" rx="1.5" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.2" />
      <line x1="190" y1="323" x2="190" y2="333" stroke="#94a3b8" strokeWidth="1.3" />
      <line x1="182" y1="333" x2="198" y2="333" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="185" y1="337" x2="195" y2="337" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="188" y1="341" x2="192" y2="341" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
      <line className="stage-divider" x1="136" y1="348" x2="286" y2="348" />
      <text x="211" y="367" textAnchor="middle" fill="#38bdf8" fontFamily="JetBrains Mono" fontSize="11">
        V<tspan dy="2" fontSize="9">err</tspan><tspan dy="-2" fontSize="11"> = R - Y</tspan>
      </text>
    </StageGroup>
  );
}
