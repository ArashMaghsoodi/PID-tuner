import StageGroup from './StageGroup.jsx';

export default function ProportionalStage({ selectedStage, components }) {
  return (
    <StageGroup stageKey="u2c" selectedStage={selectedStage} bypassed={!components.hasP}>
      <rect className="stage-box" x="334" y="48" width="150" height="140" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.6" />
      <text x="409" y="65" textAnchor="middle" fill="#38bdf8" fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">U2:C (P-Stage)</text>
      <text x="409" y="77" textAnchor="middle" fill="#64748b" fontFamily="JetBrains Mono" fontSize="9">TL074 Pins 8,9,10</text>

      <line x1="370" y1="115" x2="370" y2="90" stroke="#38bdf8" strokeWidth="1.5" />
      <line x1="370" y1="90" x2="384" y2="90" stroke="#38bdf8" strokeWidth="1.5" />
      <rect x="384" y="84" width="48" height="12" rx="2" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="1.4" />
      <line x1="432" y1="90" x2="458" y2="90" stroke="#38bdf8" strokeWidth="1.5" />
      <line x1="458" y1="90" x2="458" y2="128" stroke="#38bdf8" strokeWidth="1.5" />
      <text id="svg-rp-val" x="408" y="107" textAnchor="middle" fill="#7dd3fc" fontFamily="JetBrains Mono" fontSize="9.5" fontWeight="700">
        Rp={components.hasP ? `${(components.rpOhm / 1000).toFixed(1)}k` : 'OPEN'}
      </text>

      <rect x="341" y="111" width="24" height="8" rx="1.5" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.3" />
      <text x="353" y="106" textAnchor="middle" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">10k</text>
      <line x1="365" y1="115" x2="386" y2="115" stroke="#38bdf8" strokeWidth="1.5" />

      <polygon points="386,105 386,152 440,128" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.8" />
      <text x="393" y="119" fill="#f87171" fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">-</text>
      <text x="393" y="145" fill="#34d399" fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">+</text>
      <text x="381" y="111" textAnchor="end" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">9</text>
      <text x="381" y="146" textAnchor="end" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">10</text>
      <text x="445" y="124" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">8</text>

      <line x1="386" y1="140" x2="373" y2="140" stroke="#94a3b8" strokeWidth="1.3" />
      <line x1="373" y1="140" x2="373" y2="168" stroke="#94a3b8" strokeWidth="1.3" />
      <line x1="365" y1="168" x2="381" y2="168" stroke="#94a3b8" strokeWidth="1.5" />
      <text id="svg-kp-gain" x="422" y="178" textAnchor="middle" fill="#38bdf8" fontFamily="JetBrains Mono" fontSize="9.5" fontWeight="600">
        Kp = {components.hasP ? components.kpEff.toFixed(2) : 'OFF'}
      </text>
    </StageGroup>
  );
}
