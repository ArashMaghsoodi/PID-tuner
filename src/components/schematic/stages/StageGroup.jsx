export default function StageGroup({ stageKey, selectedStage, bypassed = false, children }) {
  const classes = [
    'stage-group',
    bypassed ? 'stage-bypassed' : '',
    selectedStage === stageKey ? 'selected' : ''
  ].filter(Boolean).join(' ');

  return (
    <g
      id={`stage-${stageKey}`}
      className={classes}
      data-stage={stageKey}
      role="button"
      tabIndex="0"
      aria-label={`Inspect ${stageKey} stage`}
    >
      {children}
    </g>
  );
}
