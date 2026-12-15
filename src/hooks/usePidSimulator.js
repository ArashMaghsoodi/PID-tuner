import { useMemo, useState } from 'react';
import {
  buildStateSpace,
  calculateStepMetrics,
  formatNumberSci,
  formatPolynomial,
  getAnalogComponents,
  parseTransferFunction,
  PLANT_PRESETS,
  simulateSingleController
} from '../lib/pidSimulation.js';

const INITIAL_STATE = {
  ctrlType: 'PID',
  kp: 3.6,
  ki: 1350,
  kd: 0.0022,
  nFilter: 10,
  vRef: 2,
  tMaxMs: 25,
  num: [1],
  den: [1e-9, 3e-6, 0.003, 1]
};

function calculateAutoScale(den) {
  const order = den.length - 1;
  let estimateTau = 0.005;
  if (order >= 1 && Math.abs(den[order]) > 1e-12) {
    estimateTau = Math.abs(den[order - 1] / den[order]);
  } else if (order >= 2 && Math.abs(den[order - 1]) > 1e-12) {
    estimateTau = Math.abs(den[order - 2] / den[order - 1]);
  }
  return Math.min(2000, Math.max(10, Math.round(estimateTau * 1000 * 8)));
}

function calculateAutoTune(state) {
  const order = state.den.length - 1;
  const finalDen = state.den[order];
  const dcGain = Math.abs(finalDen) > 1e-12 ? state.num[state.num.length - 1] / finalDen : 1;
  const gainScale = Math.max(0.05, Math.min(20, 1 / Math.abs(dcGain || 1)));
  let estimateTau = 0.002;
  if (order >= 1 && Math.abs(finalDen) > 1e-12) {
    estimateTau = Math.max(0.0005, Math.abs(state.den[order - 1] / finalDen) / Math.max(1, order));
  }
  const kp = Number((2.8 * gainScale).toFixed(2));
  return {
    kp,
    ki: Number((kp / (2.5 * estimateTau)).toFixed(0)),
    kd: Number((kp * 0.6 * estimateTau).toFixed(4))
  };
}

export function usePidSimulator() {
  const [state, setState] = useState(INITIAL_STATE);
  const [plantPreset, setPlantPreset] = useState('lag3');
  const [numInput, setNumInput] = useState('1');
  const [denInput, setDenInput] = useState('1e-9, 3e-6, 0.003, 1');
  const [plantError, setPlantError] = useState('');

  const components = useMemo(() => getAnalogComponents(state), [state]);
  const formattedGs = useMemo(
    () => `G(s) = (${formatPolynomial(state.num)}) / (${formatPolynomial(state.den)})`,
    [state.num, state.den]
  );
  const controllerSummary = useMemo(() => {
    const terms = [];
    const activeBranches = [];
    if (components.hasP) {
      terms.push(components.kpEff.toFixed(2));
      activeBranches.push('P');
    }
    if (components.hasI) {
      terms.push(`${components.kiEff.toFixed(1)} / s`);
      activeBranches.push('I');
    }
    if (components.hasD) {
      terms.push(`(${components.kdEff.toFixed(4)}·s) / (${formatNumberSci(components.tauF)}·s + 1)`);
      activeBranches.push('D');
    }
    return {
      expression: `C(s) = ${terms.join(' + ') || '0'}`,
      activeBranches
    };
  }, [components]);
  const simulation = useMemo(() => {
    const stateSpace = buildStateSpace(state.num, state.den);
    const tauF = components.tauF > 0
      ? components.tauF
      : (state.kd > 0 ? state.kd / (Math.max(1, state.kp) * state.nFilter) : 0.0001);
    const main = simulateSingleController(
      stateSpace, components.kpEff, components.kiEff, components.kdEff, tauF, state.vRef, state.tMaxMs / 1000
    );
    const pOnly = simulateSingleController(stateSpace, state.kp, 0, 0, tauF, state.vRef, state.tMaxMs / 1000);
    const iOnly = simulateSingleController(stateSpace, 0, state.ki, 0, tauF, state.vRef, state.tMaxMs / 1000);
    const dOnly = simulateSingleController(stateSpace, 0, 0, state.kd, tauF, state.vRef, state.tMaxMs / 1000);
    return {
      ref: [{ t: 0, y: 0 }, { t: 0, y: state.vRef }, { t: state.tMaxMs / 1000, y: state.vRef }],
      main,
      pOnly,
      iOnly,
      dOnly,
      metrics: calculateStepMetrics(main, state.vRef)
    };
  }, [state, components]);

  function applyPlant() {
    try {
      const { num, den } = parseTransferFunction(numInput, denInput);
      setState(current => ({ ...current, num, den }));
      setPlantError('');
      return true;
    } catch (error) {
      setPlantError(error.message);
      return false;
    }
  }

  function applyPlantPreset(key) {
    setPlantPreset(key);
    if (key === 'custom') return;
    const preset = PLANT_PRESETS[key];
    const { num, den } = parseTransferFunction(preset.num, preset.den);
    setNumInput(preset.num);
    setDenInput(preset.den);
    setPlantError('');
    setState(current => ({ ...current, ...preset, num, den }));
  }

  function setGain(gain, rawValue) {
    const value = Number.parseFloat(rawValue);
    setState(current => ({ ...current, [gain]: Math.max(0, Number.isFinite(value) ? value : 0) }));
  }

  function setControllerType(ctrlType) {
    setState(current => ({ ...current, ctrlType }));
  }

  function setSimulationParameter(parameter, rawValue) {
    const value = Number.parseFloat(rawValue);
    const fallbacks = { vRef: 2, tMaxMs: 25, nFilter: 10 };
    const minimums = { vRef: 0.1, tMaxMs: 2, nFilter: 2 };
    setState(current => ({
      ...current,
      [parameter]: Math.max(minimums[parameter], Number.isFinite(value) ? value : fallbacks[parameter])
    }));
  }

  function autoScaleWindow() {
    setState(current => ({ ...current, tMaxMs: calculateAutoScale(current.den) }));
  }

  function autoTune() {
    setState(current => ({ ...current, ...calculateAutoTune(current) }));
  }

  function resetDefaults() {
    setPlantPreset('lag3');
    setNumInput(PLANT_PRESETS.lag3.num);
    setDenInput(PLANT_PRESETS.lag3.den);
    setPlantError('');
    setState({ ...INITIAL_STATE });
  }

  return {
    state,
    plantPreset,
    numInput,
    denInput,
    plantError,
    components,
    formattedGs,
    controllerSummary,
    simulation,
    setNumInput,
    setDenInput,
    applyPlant,
    applyPlantPreset,
    setGain,
    setControllerType,
    setSimulationParameter,
    autoScaleWindow,
    autoTune,
    resetDefaults
  };
}
