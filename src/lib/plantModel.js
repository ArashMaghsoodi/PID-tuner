import { formatNumberSci, formatPolynomial } from './pidSimulation.js';

export function createPlantModel(state) {
  const { num, den } = state;
  const order = den.length - 1;
  const isPureCascade = order >= 1
    && order <= 3
    && num.length === 1
    && Math.abs(den[order]) > 1e-12;

  if (!isPureCascade) {
    return {
      type: 'general',
      order,
      feedbackOutputY: 278,
      numerator: formatPolynomial(num),
      denominator: formatPolynomial(den)
    };
  }

  const timeConstant = Math.pow(Math.abs(den[0] / den[order]), 1 / order);
  const capacitance = timeConstant / 10000;
  const capacitorLabel = capacitance >= 1e-6
    ? `${(capacitance * 1e6).toFixed(2)}uF`
    : `${(capacitance * 1e9).toFixed(1)}nF`;

  return {
    type: 'cascade',
    order,
    feedbackOutputY: 285,
    timeConstant,
    timeConstantLabel: formatNumberSci(timeConstant),
    capacitorLabel,
    gainResistance: Math.abs(num[0] / den[order]) * 10
  };
}
