import StageGroup from './StageGroup.jsx';

export default function IntegralStage({ selectedStage, components }) {
  return (
    <StageGroup stageKey="u1c" selectedStage={selectedStage} bypassed={!components.hasI}>
      <rect className="stage-box" x="334" y="205" width="150" height="180" rx="8" stroke="#fbbf24" />
      <text className="stage-title" x="409" y="221" textAnchor="middle" fill="#fbbf24">U1:C (I-Stage)</text>
      <text className="stage-subtitle" x="409" y="233" textAnchor="middle">TL074 Pins 8,9,10</text>

      <line x1="372" y1="283" x2="372" y2="248" stroke="#fbbf24" strokeWidth="1.5" />
      <line x1="371.25" y1="248" x2="409" y2="248" stroke="#fbbf24" strokeWidth="1.5" />
      <line x1="410" y1="241" x2="410" y2="255" stroke="#fbbf24" strokeWidth="2.2" />
      <line x1="418" y1="241" x2="418" y2="255" stroke="#fbbf24" strokeWidth="2.2" />
      <line x1="418" y1="248" x2="468.75" y2="248" stroke="#fbbf24" strokeWidth="1.5" />
      <line x1="468" y1="248" x2="468" y2="293" stroke="#fbbf24" strokeWidth="1.5" />
      <text id="svg-ci-val" x="415" y="266" textAnchor="middle" fill="#fde68a" fontFamily="JetBrains Mono" fontSize="9.5" fontWeight="700">
        C<tspan dy="2" fontSize="9">i</tspan><tspan dy="-2" fontSize="9.5">=100nF</tspan>
        </text>

      <rect x="339" y="279" width="28" height="8" rx="1.5" fill="#451a03" stroke="#fbbf24" strokeWidth="1.3" />
      <text id="svg-ri-val" x="353" y="274" textAnchor="middle" fill="#fde68a" fontFamily="JetBrains Mono" fontSize="8.5" fontWeight="700">
        {components.hasI ? `${(components.riOhm / 1000).toFixed(2)}k` : 'OPEN'}
      </text>
      <line x1="339" y1="283" x2="334" y2="283" stroke="#fbbf24" strokeWidth="1.5" />
      <line x1="367" y1="283" x2="386" y2="283" stroke="#fbbf24" strokeWidth="1.5" />
      
      <polygon points="386,270 386,320 440,293" fill="#1e293b" stroke="#fbbf24" strokeWidth="1.8" />
      <line x1="440" y1="293" x2="484" y2="293" stroke="#fbbf24" strokeWidth="1.5" />
      <circle cx="468" cy="293" r="2.5" fill="#fbbf24" />
      <text x="389" y="286" fill="#f87171" fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">-</text>
      <text x="389" y="312" fill="#34d399" fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">+</text>
      <text x="381" y="279" textAnchor="end" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">9</text>
      <text x="383" y="304" textAnchor="end" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">10</text>
      <text x="445" y="290" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">8</text>

      <line x1="385" y1="308" x2="372.25" y2="308" stroke="#94a3b8" strokeWidth="1.3" />
      <line x1="373" y1="308" x2="373" y2="325" stroke="#94a3b8" strokeWidth="1.3" />
      <rect x="369" y="315" width="8" height="16" rx="1.5" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.2" />
      <line x1="373" y1="331" x2="373" y2="340" stroke="#94a3b8" strokeWidth="1.3" />
      <line x1="365" y1="340" x2="381" y2="340" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="368" y1="343" x2="378" y2="343" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="371" y1="346" x2="375" y2="346" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
      <line className="stage-divider" x1="335" y1="356" x2="483" y2="356" />
      <text id="svg-ki-gain" x="411" y="372" textAnchor="middle" fill="#fbbf24" fontFamily="JetBrains Mono" fontSize="11" fontWeight="600">
        K<tspan dy="2" fontSize="9">i</tspan><tspan dy="-2" fontSize="11"> = {components.hasI ? `${components.kiEff.toFixed(0)} s⁻¹` : 'OFF'}</tspan>
      </text>
    </StageGroup>
  );
}
