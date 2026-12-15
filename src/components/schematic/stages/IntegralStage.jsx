import StageGroup from './StageGroup.jsx';

export default function IntegralStage({ selectedStage, components }) {
  return (
    <StageGroup stageKey="u2d" selectedStage={selectedStage} bypassed={!components.hasI}>
      <rect className="stage-box" x="334" y="204" width="150" height="144" rx="8" fill="#0f172a" stroke="#fbbf24" strokeWidth="1.6" />
      <text x="409" y="221" textAnchor="middle" fill="#fbbf24" fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">U2:D (I-Stage)</text>
      <text x="409" y="233" textAnchor="middle" fill="#64748b" fontFamily="JetBrains Mono" fontSize="9">TL074 Pins 12,13,14</text>

      <line x1="370" y1="275" x2="370" y2="248" stroke="#fbbf24" strokeWidth="1.5" />
      <line x1="370" y1="248" x2="403" y2="248" stroke="#fbbf24" strokeWidth="1.5" />
      <line x1="403" y1="241" x2="403" y2="255" stroke="#fbbf24" strokeWidth="2.2" />
      <line x1="411" y1="241" x2="411" y2="255" stroke="#fbbf24" strokeWidth="2.2" />
      <line x1="411" y1="248" x2="458" y2="248" stroke="#fbbf24" strokeWidth="1.5" />
      <line x1="458" y1="248" x2="458" y2="288" stroke="#fbbf24" strokeWidth="1.5" />
      <text id="svg-ci-val" x="409" y="266" textAnchor="middle" fill="#fde68a" fontFamily="JetBrains Mono" fontSize="9.5" fontWeight="700">Ci=100nF</text>

      <rect x="339" y="271" width="28" height="8" rx="1.5" fill="#451a03" stroke="#fbbf24" strokeWidth="1.3" />
      <text id="svg-ri-val" x="353" y="265" textAnchor="middle" fill="#fde68a" fontFamily="JetBrains Mono" fontSize="8.5" fontWeight="700">
        {components.hasI ? `${(components.riOhm / 1000).toFixed(2)}k` : 'OPEN'}
      </text>
      <line x1="367" y1="275" x2="386" y2="275" stroke="#fbbf24" strokeWidth="1.5" />

      <polygon points="386,265 386,312 440,288" fill="#1e293b" stroke="#fbbf24" strokeWidth="1.8" />
      <text x="393" y="279" fill="#f87171" fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">-</text>
      <text x="393" y="305" fill="#34d399" fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">+</text>
      <text x="381" y="271" textAnchor="end" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">13</text>
      <text x="381" y="306" textAnchor="end" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">12</text>
      <text x="445" y="284" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">14</text>

      <line x1="386" y1="300" x2="373" y2="300" stroke="#94a3b8" strokeWidth="1.3" />
      <line x1="373" y1="300" x2="373" y2="328" stroke="#94a3b8" strokeWidth="1.3" />
      <line x1="365" y1="328" x2="381" y2="328" stroke="#94a3b8" strokeWidth="1.5" />
      <text id="svg-ki-gain" x="422" y="339" textAnchor="middle" fill="#fbbf24" fontFamily="JetBrains Mono" fontSize="9.5" fontWeight="600">
        Ki = {components.hasI ? `${components.kiEff.toFixed(0)} /s` : 'OFF'}
      </text>
    </StageGroup>
  );
}
