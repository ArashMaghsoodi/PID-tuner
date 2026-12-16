import StageGroup from './StageGroup.jsx';

export default function OutputSummerBlock({ selectedStage }) {
  return (
    <StageGroup stageKey="u2a" selectedStage={selectedStage}>
      <rect className="stage-box" x="526" y="190" width="116" height="190" rx="8" stroke="#34d399" />
      <text className="stage-title" x="584" y="208" textAnchor="middle" fill="#34d399">U2:A (Sum)</text>
      <text className="stage-subtitle" x="584" y="220" textAnchor="middle">TL074 Pins 1,2,3</text>

      <line x1="562" y1="265" x2="562" y2="235" stroke="#94a3b8" strokeWidth="1.4" />
      <rect x="576" y="229" width="34" height="11" rx="2" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.2" />
      <line x1="562" y1="235" x2="576" y2="235" stroke="#94a3b8" strokeWidth="1.4" />
      <line x1="610" y1="235" x2="628" y2="235" stroke="#94a3b8" strokeWidth="1.4" />
      <line x1="628" y1="235" x2="628" y2="278" stroke="#94a3b8" strokeWidth="1.4" />
      <text x="593" y="249" textAnchor="middle" fill="#cbd5e1" fontFamily="JetBrains Mono" fontSize="8.5">R<tspan dy="2" fontFamily="JetBrains Mono" fontSize="7.5">2</tspan><tspan dy="-2" fontSize="8.5">=10k</tspan></text>

      <rect x="530" y="249" width="18" height="6" rx="1" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.1" />
      <rect x="530" y="290" width="18" height="6" rx="1" fill="#1e293b" stroke="#fbbf24" strokeWidth="1.1" />
      <rect x="530" y="307" width="18" height="6" rx="1" fill="#1e293b" stroke="#a78bfa" strokeWidth="1.1" />
      <line x1="522" y1="252" x2="530" y2="252" stroke="#38bdf8" strokeWidth="1.2" />
      <line x1="522" y1="293" x2="530" y2="293" stroke="#fbbf24" strokeWidth="1.2" />
      <line x1="522" y1="310" x2="530" y2="310" stroke="#a78bfa" strokeWidth="1.2" />
      <line x1="548" y1="252" x2="556" y2="252" stroke="#38bdf8" strokeWidth="1.2" />
      <line x1="548" y1="293" x2="556" y2="293" stroke="#fbbf24" strokeWidth="1.2" />
      <line x1="548" y1="310" x2="556" y2="310" stroke="#a78bfa" strokeWidth="1.2" />
      <line x1="556" y1="252" x2="556" y2="310" stroke="#e2e8f0" strokeWidth="1.3" />
      <line x1="556" y1="265" x2="572" y2="265" stroke="#e2e8f0" strokeWidth="1.4" />

      <polygon points="572,254 572,302 620,278" fill="#1e293b" stroke="#34d399" strokeWidth="1.8" />
      <line x1="620" y1="278" x2="642" y2="278" stroke="#34d399" strokeWidth="1.5" />
      <circle cx="628" cy="278" r="2.5" fill="#34d399" />
      <text x="574" y="268" fill="#f87171" fontFamily="JetBrains Mono" fontSize="10" fontWeight="700">-</text>
      <text x="574" y="295" fill="#34d399" fontFamily="JetBrains Mono" fontSize="10" fontWeight="700">+</text>

      <line x1="572" y1="291" x2="564" y2="291" stroke="#94a3b8" strokeWidth="1.2" />
      <line x1="564" y1="291" x2="564" y2="308" stroke="#94a3b8" strokeWidth="1.3" />
      <rect x="560" y="308" width="8" height="16" rx="1.5" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.2" />
      <line x1="564" y1="324" x2="564" y2="332" stroke="#94a3b8" strokeWidth="1.3" />
      <line x1="555" y1="332" x2="573" y2="332" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="559" y1="336" x2="569" y2="336" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="562" y1="340" x2="566" y2="340" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
      <line className="stage-divider" x1="527" y1="350" x2="641" y2="350" />
      <text x="584" y="367" textAnchor="middle" fill="#34d399" fontFamily="JetBrains Mono" fontSize="9.5">U(s) = C(s)·E(s)</text>
    </StageGroup>
  );
}