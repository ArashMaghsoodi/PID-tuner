import StageGroup from './StageGroup.jsx';

export default function ProportionalStage({ selectedStage, components }) {
  return (
    <StageGroup stageKey="u1b" selectedStage={selectedStage} bypassed={!components.hasP}>
      <rect className="stage-box" x="334" y="48" width="150" height="180" rx="8" stroke="#38bdf8" />
      <text className="stage-title" x="409" y="65" textAnchor="middle" fill="#38bdf8">U1:B (P-Stage)</text>
      <text className="stage-subtitle" x="409" y="77" textAnchor="middle">TL074 Pins 5,6,7</text>

      <line x1="370" y1="125" x2="370" y2="90" stroke="#38bdf8" strokeWidth="1.5" />
      <line x1="370" y1="90" x2="390" y2="90" stroke="#38bdf8" strokeWidth="1.5" />
      <rect x="390" y="84" width="48" height="12" rx="2" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="1.4" />
      <line x1="438" y1="90" x2="458" y2="90" stroke="#38bdf8" strokeWidth="1.5" />
      <line x1="458" y1="90" x2="458" y2="138" stroke="#38bdf8" strokeWidth="1.5" />
      <text id="svg-rp-val" x="414" y="107" textAnchor="middle" fill="#7dd3fc" fontFamily="JetBrains Mono" fontSize="9.5" fontWeight="700">
        R<tspan dy="2" fontSize="9">p</tspan><tspan dy="-2" fontSize="9.5">={components.hasP ? `${(components.rpOhm / 1000).toFixed(1)}k` : 'OPEN'}</tspan>
      </text>

      <line x1="334" y1="125" x2="342" y2="125" stroke="#38bdf8" strokeWidth="1.5" />
      <rect x="341" y="121" width="24" height="8" rx="1.5" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.3" />
      <text x="353" y="116" textAnchor="middle" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">10k</text>
      <line x1="365" y1="125" x2="386" y2="125" stroke="#38bdf8" strokeWidth="1.5" />

      <polygon points="386,113 386,163 438,138" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.8" />
      <line x1="438" y1="138" x2="484" y2="138" stroke="#38bdf8" strokeWidth="2" />
      <circle cx="458" cy="138" r="2.5" fill="#38bdf8" />
      <text x="390" y="128" fill="#f87171" fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">-</text>
      <text x="390" y="154" fill="#34d399" fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">+</text>
      <text x="380" y="122" textAnchor="end" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">6</text>
      <text x="380" y="146" textAnchor="end" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">5</text>
      <text x="448" y="134" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">7</text>

      <line x1="386" y1="150" x2="373" y2="150" stroke="#94a3b8" strokeWidth="1.3" />
      <line x1="373" y1="150" x2="373" y2="162" stroke="#94a3b8" strokeWidth="1.3" />
      <rect x="369" y="162" width="8" height="16" rx="1.5" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.2" />
      <line x1="373" y1="178" x2="373" y2="186" stroke="#94a3b8" strokeWidth="1.3" />
      <line x1="365" y1="186" x2="381" y2="186" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="368" y1="190" x2="378" y2="190" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="371" y1="194" x2="375" y2="194" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
      <line className="stage-divider" x1="335" y1="200" x2="483" y2="200" />
      <text id="svg-kp-gain" x="409" y="215" textAnchor="middle" fill="#38bdf8" fontFamily="JetBrains Mono" fontSize="11" fontWeight="600">
        K<tspan dy="2" fontSize="9">p</tspan><tspan dy="-2" fontSize="11"> = {components.hasP ? components.kpEff.toFixed(2) : 'OFF'}</tspan>
      </text>
    </StageGroup>
  );
}
