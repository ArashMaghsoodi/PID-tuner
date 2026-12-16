export const PLANT_PRESETS = {
  lag3: {
    num: '1',
    den: '1e-9, 3e-6, 0.003, 1',
    tMaxMs: 25,
    kp: 3.6,
    ki: 1350,
    kd: 0.0022
  },
  lag1: {
    num: '1',
    den: '0.01, 1',
    tMaxMs: 40,
    kp: 4.5,
    ki: 450,
    kd: 0.0005
  },
  second_under: {
    num: '2500',
    den: '1, 30, 2500',
    tMaxMs: 120,
    kp: 1.8,
    ki: 85,
    kd: 0.025
  },
  msd: {
    num: '1',
    den: '0.0005, 0.015, 1',
    tMaxMs: 120,
    kp: 2.5,
    ki: 110,
    kd: 0.035
  },
  integrator_lag: {
    num: '50',
    den: '0.005, 1, 0',
    tMaxMs: 150,
    kp: 1.2,
    ki: 8,
    kd: 0.018
  }
};

function multiplyPolynomialCoefficients(left, right) {
  const product = Array(left.length + right.length - 1).fill(0);
  for (let leftIndex = 0; leftIndex < left.length; leftIndex++) {
    for (let rightIndex = 0; rightIndex < right.length; rightIndex++) {
      product[leftIndex + rightIndex] += left[leftIndex] * right[rightIndex];
    }
  }
  return product;
}

export function parsePolynomialInput(rawStr) {
  const str = rawStr.trim();
  if (!str) throw new Error('Polynomial input cannot be empty.');

  const factoredMatch = str.match(/^\((.*)\)\s*\^\s*(\d+)$/);
  if (factoredMatch) {
    const power = Number(factoredMatch[2]);
    if (!Number.isSafeInteger(power)) {
      throw new Error('Polynomial powers must be safe non-negative integers.');
    }
    if (power > 6) {
      throw new Error('Maximum supported polynomial power is 6.');
    }

    const base = parsePolynomialInput(factoredMatch[1]);
    let coefficients = [1];
    for (let index = 0; index < power; index++) {
      coefficients = multiplyPolynomialCoefficients(coefficients, base);
    }
    return coefficients;
  }

  if (!/[sS]/.test(str)) {
    const parts = str.split(/[\s,]+/).filter(Boolean).map(Number);
    if (parts.length === 0 || parts.some(isNaN)) {
      throw new Error(`Invalid coefficient list: "${rawStr}"`);
    }
    while (parts.length > 1 && Math.abs(parts[0]) < 1e-18) parts.shift();
    if (parts.every(v => Math.abs(v) < 1e-18)) {
      throw new Error('Polynomial cannot be identically zero.');
    }
    return parts;
  }

  const normalized = str.replace(/\s+/g, '').replace(/-/g, '+-');
  const terms = normalized.split('+').filter(Boolean);
  const coeffMap = new Map();
  let maxPow = 0;

  for (const term of terms) {
    const match = term.match(/^([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)?\*?[sS](?:\^(\d+))?$/);
    if (match) {
      const coefficientText = match[1];
      let coefficient = 1;
      if (coefficientText === '-') coefficient = -1;
      else if (coefficientText && coefficientText !== '+') coefficient = parseFloat(coefficientText);
      const power = match[2] !== undefined ? parseInt(match[2], 10) : 1;
      if (isNaN(coefficient) || isNaN(power)) throw new Error(`Cannot parse term "${term}"`);
      maxPow = Math.max(maxPow, power);
      coeffMap.set(power, (coeffMap.get(power) || 0) + coefficient);
    } else {
      const coefficient = parseFloat(term);
      if (isNaN(coefficient)) throw new Error(`Cannot parse term "${term}"`);
      coeffMap.set(0, (coeffMap.get(0) || 0) + coefficient);
    }
  }

  const coefficients = [];
  for (let power = maxPow; power >= 0; power--) {
    coefficients.push(coeffMap.get(power) || 0);
  }
  while (coefficients.length > 1 && Math.abs(coefficients[0]) < 1e-18) coefficients.shift();
  if (coefficients.every(value => Math.abs(value) < 1e-18)) {
    throw new Error('Polynomial cannot be identically zero.');
  }
  return coefficients;
}

export function parseTransferFunction(numInput, denInput) {
  const num = parsePolynomialInput(numInput);
  const den = parsePolynomialInput(denInput);
  if (num.length > den.length) {
    throw new Error('Improper transfer function: Numerator degree cannot exceed Denominator degree.');
  }
  if (den.length - 1 > 6) {
    throw new Error('Maximum supported plant order is 6th order.');
  }
  return { num, den };
}

export function formatNumberSci(value) {
  const abs = Math.abs(value);
  if (abs === 0) return '0';
  if (abs >= 0.001 && abs < 10000) {
    return Number(value.toPrecision(4)).toString();
  }
  return value.toExponential(2);
}

export function formatPolynomial(coefficients) {
  const degree = coefficients.length - 1;
  const parts = [];
  coefficients.forEach((coefficient, index) => {
    const power = degree - index;
    if (Math.abs(coefficient) < 1e-18 && degree > 0) return;
    const sign = coefficient < 0 ? ' - ' : (parts.length > 0 ? ' + ' : '');
    const absCoefficient = Math.abs(coefficient);
    const coefficientText = (absCoefficient === 1 && power > 0) ? '' : formatNumberSci(absCoefficient);
    let term = '';
    if (power === 1) term = coefficientText ? `${coefficientText}·s` : 's';
    else if (power > 1) term = coefficientText ? `${coefficientText}·s^${power}` : `s^${power}`;
    else term = coefficientText;
    parts.push(sign + term);
  });
  return parts.join('') || '0';
}

export function formatResistor(ohms) {
  if (!isFinite(ohms) || ohms <= 0) return 'Open';
  if (ohms >= 1e6) return `${(ohms / 1e6).toFixed(2)} MΩ`;
  if (ohms >= 1e3) return `${(ohms / 1e3).toFixed(2)} kΩ`;
  return `${ohms.toFixed(1)} Ω`;
}

export function getAnalogComponents(state) {
  const hasP = state.ctrlType.includes('P');
  const hasI = state.ctrlType.includes('I');
  const hasD = state.ctrlType.includes('D');

  const kpEff = hasP ? state.kp : 0;
  const kiEff = hasI ? state.ki : 0;
  const kdEff = hasD ? state.kd : 0;
  const rIn = 10000;
  const cI = 100e-9;
  const cD = 100e-9;
  const rpOhm = kpEff > 0 ? kpEff * rIn : Infinity;
  const riOhm = kiEff > 0 ? 1.0 / (kiEff * cI) : Infinity;
  const rdOhm = kdEff > 0 ? kdEff / cD : 0;
  const tauF = (kdEff > 0 && kpEff > 0)
    ? kdEff / (kpEff * state.nFilter)
    : (kdEff > 0 ? kdEff / (10 * state.nFilter) : 0);
  const rfdOhm = tauF > 0 ? tauF / cD : 0;

  return { hasP, hasI, hasD, kpEff, kiEff, kdEff, rIn, cI, cD, rpOhm, riOhm, rdOhm, rfdOhm, tauF };
}

export function buildStateSpace(numIn, denIn) {
  const n = denIn.length - 1;
  const a0 = denIn[0];
  const a = denIn.map(value => value / a0);
  const bPad = new Array(n + 1).fill(0);
  const offset = (n + 1) - numIn.length;
  for (let i = 0; i < numIn.length; i++) {
    bPad[offset + i] = numIn[i] / a0;
  }

  const dFeed = bPad[0];
  const cVec = new Array(n).fill(0);
  for (let i = 0; i < n; i++) {
    cVec[i] = bPad[n - i] - a[n - i] * dFeed;
  }
  return { n, a, cVec, dFeed };
}

export function simulateSingleController(ss, kp, ki, kd, tauF, vRef, tMaxSec) {
  const { n, a, cVec, dFeed } = ss;
  const numSteps = 3000;
  const dt = tMaxSec / numSteps;
  const sampleStride = Math.max(1, Math.floor(numSteps / 500));
  const st = new Array(n + 2).fill(0);
  const trace = [];

  function evalOutput(stateVector) {
    let cx = 0;
    for (let i = 0; i < n; i++) cx += cVec[i] * stateVector[i];
    if (Math.abs(dFeed) < 1e-14) return cx;
    const effectiveGain = kp + (kd > 0 && tauF > 0 ? kd / tauF : 0);
    const uZeroY = kp * vRef + ki * stateVector[n]
      + (kd > 0 && tauF > 0 ? (kd / tauF) * (vRef - stateVector[n + 1]) : 0);
    return (cx + dFeed * uZeroY) / (1 + dFeed * effectiveGain);
  }

  function computeDerivs(stateVector) {
    const y = evalOutput(stateVector);
    const error = vRef - y;
    const dTerm = (kd > 0 && tauF > 0) ? (kd / tauF) * (error - stateVector[n + 1]) : 0;
    let u = kp * error + ki * stateVector[n] + dTerm;
    if (u > 14) u = 14;
    if (u < -14) u = -14;

    const derivatives = new Array(n + 2).fill(0);
    if (n > 0) {
      for (let i = 0; i < n - 1; i++) {
        derivatives[i] = stateVector[i + 1];
      }
      let lastDx = u;
      for (let i = 0; i < n; i++) {
        lastDx -= a[n - i] * stateVector[i];
      }
      derivatives[n - 1] = lastDx;
    }
    derivatives[n] = ki > 0 ? error : 0;
    derivatives[n + 1] = (kd > 0 && tauF > 0) ? (error - stateVector[n + 1]) / tauF : 0;
    return { derivatives, y };
  }

  for (let step = 0; step <= numSteps; step++) {
    const t = step * dt;
    const { derivatives: k1, y } = computeDerivs(st);
    if (step % sampleStride === 0) {
      trace.push({ t, y: isFinite(y) ? y : 0 });
    }

    const s2 = st.map((value, i) => value + 0.5 * dt * k1[i]);
    const k2 = computeDerivs(s2).derivatives;
    const s3 = st.map((value, i) => value + 0.5 * dt * k2[i]);
    const k3 = computeDerivs(s3).derivatives;
    const s4 = st.map((value, i) => value + dt * k3[i]);
    const k4 = computeDerivs(s4).derivatives;

    for (let i = 0; i < st.length; i++) {
      st[i] += (dt / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]);
      if (!isFinite(st[i]) || Math.abs(st[i]) > 1e5) {
        st[i] = Math.sign(st[i] || 1) * 1e5;
      }
    }
  }
  return trace;
}

export function calculateStepMetrics(trace, target) {
  if (!trace.length) return null;
  let peak = -Infinity;
  let t10 = null;
  let t90 = null;
  for (const point of trace) {
    if (point.y > peak) peak = point.y;
    if (t10 === null && point.y >= 0.1 * target) t10 = point.t;
    if (t90 === null && point.y >= 0.9 * target) t90 = point.t;
  }

  const band = 0.02 * Math.abs(target);
  let tSettle = trace[trace.length - 1].t;
  for (let i = trace.length - 1; i >= 0; i--) {
    if (Math.abs(trace[i].y - target) > band) {
      tSettle = trace[Math.min(trace.length - 1, i + 1)].t;
      break;
    }
    if (i === 0) tSettle = 0;
  }

  const overshootPct = Math.max(0, ((peak - target) / target) * 100);
  const riseTimeMs = (t10 !== null && t90 !== null) ? (t90 - t10) * 1000 : 0;
  const finalY = trace[trace.length - 1].y;
  const steadyErrorPct = Math.abs((target - finalY) / target) * 100;
  return {
    overshootPct,
    riseTimeMs,
    settlingTimeMs: tSettle * 1000,
    steadyErrorPct
  };
}
