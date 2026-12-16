import StageGroup from './StageGroup.jsx';

const BLOCK_WIDTH = 136;

export default function OutputAmplifierBlock({
  x,
  gainResistance,
  selectedStage,
  mirrorX = false,
  yOffset = 0
}) {
  const centerX = x + BLOCK_WIDTH / 2;
  const outputX = x + 98;
  const transform = mirrorX
    ? `translate(${2 * x + BLOCK_WIDTH} ${yOffset}) scale(-1 1)`
    : `translate(0 ${yOffset})`;

  return (
    <g transform={transform} className={mirrorX ? 'stage-mirror-x' : undefined}>
      <StageGroup stageKey="u2b" selectedStage={selectedStage}>
        <rect className="stage-box" x={x} y="196" width={BLOCK_WIDTH} height="185" rx="8" stroke="#fb7185" />
        <text className="stage-title" x={centerX} y="214" textAnchor="middle" fill="#fb7185">U2:B</text>
        <text x={x + 79} y="260" textAnchor="middle" fill="#e2e8f0" fontFamily="JetBrains Mono" fontSize="9.5">
          R<tspan dy="2" fontSize="9">f</tspan><tspan dy="-2" fontSize="9.5">={gainResistance.toFixed(1)}k</tspan>
        </text>
        <text className="stage-subtitle" x={centerX} y="226" textAnchor="middle">TL074 Pins 5,6,7</text>
        <line x1={x} y1="278" x2={x + 12} y2="278" stroke="#fb7185" strokeWidth="1.4" />
        <rect x={x + 12} y="274" width="20" height="8" rx="1.5" fill="#1e293b" stroke="#e2e8f0" strokeWidth="1.2" />
        <text x={x + 22} y="270" textAnchor="middle" fill="#e2e8f0" fontFamily="JetBrains Mono" fontSize="7.5">10k</text>
        <line x1={x + 32} y1="278" x2={x + 52} y2="278" stroke="#fb7185" strokeWidth="1.4" />
        <line x1={x + 52} y1="244" x2={x + 62} y2="244" stroke="#fb7185" strokeWidth="1.3" />
        <line x1={x + 52} y1="244" x2={x + 42} y2="244" stroke="#fb7185" strokeWidth="1.3" />
        <line x1={x + 42} y1="244" x2={x + 42} y2="278" stroke="#fb7185" strokeWidth="1.3" />
        <rect x={x + 62} y="239" width="32" height="10" rx="1.5" fill="#1e293b" stroke="#e2e8f0" strokeWidth="1.2" />
        <line x1={x + 94} y1="244" x2={outputX + 15} y2="244" stroke="#fb7185" strokeWidth="1.3" />
        <line x1={outputX + 15} y1="244" x2={outputX + 15} y2="285" stroke="#fb7185" strokeWidth="1.3" />
        <polygon points={`${x + 52},264 ${x + 52},306 ${outputX},285`} fill="#1e293b" stroke="#fb7185" strokeWidth="1.6" />
        <line x1={x + 42} y1="278" x2={x + 52} y2="278" stroke="#fb7185" strokeWidth="1.3" />
        <circle cx={x + 42} cy="278" r="2.5" fill="#fb7185" />
        <line x1={outputX} y1="285" x2={x + BLOCK_WIDTH} y2="285" stroke="#fb7185" strokeWidth="1.5" />
        <circle cx={outputX} cy="285" r="2.5" fill="#fb7185" />
        <text x={x + 54} y="280" fill="#f87171" fontFamily="JetBrains Mono" fontSize="9.5" fontWeight="700">-</text>
        <text x={x + 54} y="299" fill="#34d399" fontFamily="JetBrains Mono" fontSize="9.5" fontWeight="700">+</text>
        <text x={x + 49} y="274" textAnchor="end" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">6</text>
        <text x={x + 49} y="293" textAnchor="end" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">5</text>
        <text x={x + 98} y="280" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">7</text>
        <line x1={x + 44} y1="296" x2={x + 52} y2="296" stroke="#94a3b8" strokeWidth="1.2" />
        <line x1={x + 44} y1="296" x2={x + 44} y2="313" stroke="#94a3b8" strokeWidth="1.2" />
        <rect x={x + 40} y="313" width="8" height="16" rx="1.5" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.2" />
        <line x1={x + 44} y1="329" x2={x + 44} y2="338" stroke="#94a3b8" strokeWidth="1.2" />
        <line x1={x + 37} y1="338" x2={x + 51} y2="338" stroke="#94a3b8" strokeWidth="1.3" />
        <line x1={x + 39} y1="342" x2={x + 49} y2="342" stroke="#94a3b8" strokeWidth="1.3" />
        <line x1={x + 41} y1="346" x2={x + 47} y2="346" stroke="#94a3b8" strokeWidth="1.3" />
        <line className="stage-divider" x1={x + 1} y1="355" x2={x + BLOCK_WIDTH - 1} y2="355" />
        <text x={centerX} y="370" textAnchor="middle" fill="#fb7185" fontFamily="JetBrains Mono" fontSize="8.5">Y(s) Out</text>
      </StageGroup>
    </g>
  );
}
