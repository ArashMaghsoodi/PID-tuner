import { formatPolynomial } from './pidSimulation.js';
import { findPolynomialRoots } from './polynomialRoots.js';

const COMPONENT_RESISTANCE = 10000;

function describeRoots(coefficients) {
  return findPolynomialRoots(coefficients).map(root => {
    const naturalFrequency = Math.hypot(root.real, root.imaginary);
    const isComplex = root.imaginary !== 0;
    const capacitance = naturalFrequency === 0
      ? null
      : 1 / (COMPONENT_RESISTANCE * naturalFrequency);

    return {
      ...root,
      sectionOrder: isComplex ? 2 : 1,
      naturalFrequency,
      qualityFactor: isComplex && root.real !== 0
        ? naturalFrequency / (2 * Math.abs(root.real))
        : null,
      resistance: COMPONENT_RESISTANCE,
      capacitance
    };
  });
}

export function createPlantModel(state) {
  const { num, den } = state;
  const order = den.length - 1;

  return {
    type: 'general',
    order,
    feedbackOutputY: 278,
    numerator: formatPolynomial(num),
    denominator: formatPolynomial(den),
    numeratorCoefficients: num,
    denominatorCoefficients: den,
    poles: describeRoots(den),
    zeros: describeRoots(num)
  };
}
