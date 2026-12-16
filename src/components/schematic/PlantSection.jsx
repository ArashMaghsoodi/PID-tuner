import GeneralPlantBlock from './stages/GeneralPlantBlock.jsx';
import OutputAmplifierBlock from './stages/OutputAmplifierBlock.jsx';
import OutputBlock from './stages/OutputBlock.jsx';

const AMPLIFIER_X = 500;
const AMPLIFIER_Y_OFFSET = 190;
const AMPLIFIER_WIDTH = 136;
const AMPLIFIER_INPUT_X = AMPLIFIER_X + AMPLIFIER_WIDTH;

function plantWireClass(flowEnabled, phase) {
  const direction = phase === 'overshoot'
    ? 'flow-reverse'
    : phase === 'steady' ? 'flow-idle' : 'flow-forward';
  return `current-wire${flowEnabled ? ` ${direction}` : ''}`;
}

function plantWireStyle(flowEnabled, speed) {
  return flowEnabled ? { '--flow-speed': speed, opacity: 1 } : undefined;
}

export default function PlantSection({ model, selectedStage, flowEnabled, phase, speed }) {
  return (
    <>
      <GeneralPlantBlock model={model} selectedStage={selectedStage} />
      {/* <line
        id="wire-plant-output"
        x1="1168" y1="278" x2="1190" y2="278"
        stroke="#fb7185" strokeWidth="2.4"
        className={plantWireClass(flowEnabled, phase)}
        style={plantWireStyle(flowEnabled, speed)}
      /> */}
      <line
        id="wire-output-probe"
        x1="1168" y1="225" x2="1215" y2="225"
        stroke="#34d399" strokeWidth="2"
        className={plantWireClass(flowEnabled, phase)}
        style={plantWireStyle(flowEnabled, speed)}
        markerEnd="url(#arrow-green)"
      />
      <g transform="translate(1190 -40)">
        <OutputBlock selectedStage={selectedStage} />
      </g>
      <polyline
        id="wire-plant-feedback"
        points={`1190,225 1190,468 ${AMPLIFIER_INPUT_X},468`}
        fill="none"
        stroke="#fb7185"
        strokeWidth="2.2"
        className={`current-wire${flowEnabled ? ' flow-forward' : ''}`}
        style={plantWireStyle(flowEnabled, speed)}
        markerEnd="url(#arrow-rose)"
      />
      <OutputAmplifierBlock
        x={AMPLIFIER_X}
        gainResistance={10}
        selectedStage={selectedStage}
        mirrorX
        yOffset={AMPLIFIER_Y_OFFSET}
      />
    </>
  );
}
