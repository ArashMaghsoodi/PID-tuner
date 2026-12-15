import StageGroup from './StageGroup.jsx';

export default function OutputSummerBlock({ selectedStage }) {
  return (
    <StageGroup stageKey="u1a" selectedStage={selectedStage}>
      <rect className="stage-box" x="526" y="190" width="116" height="175" rx="8" fill="#0f172a" stroke="#34d399" strokeWidth="1.6" />
      <text x="584" y="208" textAnchor="middle" fill="#34d399" fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">U1:A (Sum)</text>
      <text x="584" y="220" textAnchor="middle" fill="#64748b" fontFamily="JetBrains Mono" fontSize="9">TL074 Pins 1,2,3</text>

      <line x1="556" y1="265" x2="556" y2="235" stroke="#94a3b8" strokeWidth="1.4" />
      <rect x="568" y="229" width="34" height="11" rx="2" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.2" />
      <line x1="556" y1="235" x2="568" y2="235" stroke="#94a3b8" strokeWidth="1.4" />
      <line x1="602" y1="235" x2="628" y2="235" stroke="#94a3b8" strokeWidth="1.4" />
      <line x1="628" y1="235" x2="628" y2="278" stroke="#94a3b8" strokeWidth="1.4" />
      <text x="585" y="249" textAnchor="middle" fill="#cbd5e1" fontFamily="JetBrains Mono" fontSize="8.5">R2=10k</text>

      <rect x="530" y="249" width="18" height="6" rx="1" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.1" />
      <rect x="530" y="285" width="18" height="6" rx="1" fill="#1e293b" stroke="#fbbf24" strokeWidth="1.1" />
      <rect x="530" y="307" width="18" height="6" rx="1" fill="#1e293b" stroke="#a78bfa" strokeWidth="1.1" />
      <line x1="548" y1="252" x2="556" y2="252" stroke="#38bdf8" strokeWidth="1.2" />
      <line x1="548" y1="288" x2="556" y2="288" stroke="#fbbf24" strokeWidth="1.2" />
      <line x1="548" y1="310" x2="556" y2="310" stroke="#a78bfa" strokeWidth="1.2" />
      <line x1="556" y1="252" x2="556" y2="310" stroke="#e2e8f0" strokeWidth="1.3" />
      <line x1="556" y1="265" x2="570" y2="265" stroke="#e2e8f0" strokeWidth="1.4" />

      <polygon points="570,254 570,302 620,278" fill="#1e293b" stroke="#34d399" strokeWidth="1.8" />
      <text x="576" y="267" fill="#f87171" fontFamily="JetBrains Mono" fontSize="10" fontWeight="700">-</text>
      <text x="576" y="295" fill="#34d399" fontFamily="JetBrains Mono" fontSize="10" fontWeight="700">+</text>

      <line x1="570" y1="291" x2="562" y2="291" stroke="#94a3b8" strokeWidth="1.2" />
      <line x1="562" y1="291" x2="562" y2="332" stroke="#94a3b8" strokeWidth="1.2" />
      <line x1="555" y1="332" x2="569" y2="332" stroke="#94a3b8" strokeWidth="1.4" />
      <text x="584" y="352" textAnchor="middle" fill="#34d399" fontFamily="JetBrains Mono" fontSize="9.5">u(t) = C(s)·E(s)</text>
    </StageGroup>
  );
}
