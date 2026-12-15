import CascadePlantStage from './stages/CascadePlantStage.jsx';
import GeneralPlantBlock from './stages/GeneralPlantBlock.jsx';
import OutputAmplifierBlock from './stages/OutputAmplifierBlock.jsx';

const STAGE_WIDTH = 114;
const STAGE_GAP = 24;
const START_X = 688;
const STAGE_STEP = STAGE_WIDTH + STAGE_GAP;

function plantWireClass(flowEnabled, phase) {
  const direction = phase === 'overshoot' ? 'flow-reverse' : 'flow-forward';
  return `plant-flow-wire${flowEnabled ? ` ${direction}` : ''}`;
}

function plantWireStyle(flowEnabled, speed) {
  return flowEnabled ? { '--flow-speed': speed } : undefined;
}

export default function PlantSection({ model, selectedStage, flowEnabled, phase, speed }) {
  const wireClass = plantWireClass(flowEnabled, phase);
  const wireStyle = plantWireStyle(flowEnabled, speed);

  if (model.type === 'general') {
    return (
      <>
        <GeneralPlantBlock model={model} selectedStage={selectedStage} />
        <line
          id="wire-plant-output"
          x1="1048" y1="278" x2="1212" y2="278"
          stroke="#fb7185" strokeWidth="2.4"
          className={wireClass}
          style={wireStyle}
        />
      </>
    );
  }

  const amplifierX = START_X + model.order * STAGE_STEP;
  const lastStageRight = amplifierX - STAGE_GAP;
  const outputX = amplifierX + 96;

  return (
    <>
      {Array.from({ length: model.order }, (_value, index) => {
        const stage = index + 1;
        const stageX = START_X + index * STAGE_STEP;
        const nextX = stageX + STAGE_STEP;

        return (
          <g key={`plant-stage-${stage}`}>
            <CascadePlantStage stage={stage} model={model} selectedStage={selectedStage} />
            {stage < model.order && (
              <line
                x1={stageX + STAGE_WIDTH} y1="278" x2={nextX} y2="278"
                stroke="#34d399" strokeWidth="2"
                className={wireClass}
                style={wireStyle}
                markerEnd="url(#arrow-green)"
              />
            )}
          </g>
        );
      })}
      <line
        x1={lastStageRight} y1="278" x2={amplifierX} y2="278"
        stroke="#34d399" strokeWidth="2"
        className={wireClass}
        style={wireStyle}
        markerEnd="url(#arrow-green)"
      />
      <OutputAmplifierBlock x={amplifierX} gainResistance={model.gainResistance} selectedStage={selectedStage} />
      <line
        id="wire-plant-output"
        x1={outputX} y1="285" x2="1212" y2="285"
        stroke="#fb7185" strokeWidth="2.2"
        className={wireClass}
        style={wireStyle}
      />
    </>
  );
}
