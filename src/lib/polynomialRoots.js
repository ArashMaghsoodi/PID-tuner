function multiplyComplex(left, right) {
  return {
    real: left.real * right.real - left.imaginary * right.imaginary,
    imaginary: left.real * right.imaginary + left.imaginary * right.real
  };
}

function subtractComplex(left, right) {
  return {
    real: left.real - right.real,
    imaginary: left.imaginary - right.imaginary
  };
}

function divideComplex(numerator, denominator) {
  const scale = denominator.real ** 2 + denominator.imaginary ** 2;
  return {
    real: (numerator.real * denominator.real + numerator.imaginary * denominator.imaginary) / scale,
    imaginary: (numerator.imaginary * denominator.real - numerator.real * denominator.imaginary) / scale
  };
}

function evaluatePolynomial(coefficients, value) {
  let result = { real: coefficients[0], imaginary: 0 };
  for (let index = 1; index < coefficients.length; index += 1) {
    result = multiplyComplex(result, value);
    result.real += coefficients[index];
  }
  return result;
}

function complexMagnitude(value) {
  return Math.hypot(value.real, value.imaginary);
}

function getDerivativeCoefficients(coefficients, order) {
  let derivative = coefficients;
  for (let iteration = 0; iteration < order; iteration += 1) {
    const degree = derivative.length - 1;
    derivative = derivative.slice(0, -1).map((coefficient, index) => coefficient * (degree - index));
  }
  return derivative;
}

function mergeRepeatedRoots(roots, coefficients) {
  const remaining = new Set(roots.map((_root, index) => index));
  const merged = [];

  for (let index = 0; index < roots.length; index += 1) {
    if (!remaining.has(index)) continue;
    const root = roots[index];
    const tolerance = 1e-3 * Math.max(1, complexMagnitude(root));
    const cluster = [...remaining].filter(candidateIndex => (
      complexMagnitude(subtractComplex(root, roots[candidateIndex])) <= tolerance
    ));

    if (cluster.length < 2) {
      remaining.delete(index);
      merged.push(root);
      continue;
    }

    let center = cluster.reduce((sum, candidateIndex) => ({
      real: sum.real + roots[candidateIndex].real / cluster.length,
      imaginary: sum.imaginary + roots[candidateIndex].imaginary / cluster.length
    }), { real: 0, imaginary: 0 });
    const firstDerivative = getDerivativeCoefficients(coefficients, 1);
    for (let iteration = 0; iteration < 8; iteration += 1) {
      const value = evaluatePolynomial(coefficients, center);
      const derivative = evaluatePolynomial(firstDerivative, center);
      if (complexMagnitude(derivative) === 0) break;
      const correction = divideComplex(value, derivative);
      center = {
        real: center.real - cluster.length * correction.real,
        imaginary: center.imaginary - cluster.length * correction.imaginary
      };
    }
    const isRepeatedRoot = cluster.every((_candidate, order) => {
      const derivative = getDerivativeCoefficients(coefficients, order);
      const residual = complexMagnitude(evaluatePolynomial(derivative, center));
      const coefficientScale = Math.max(1, ...derivative.map(Math.abs));
      return residual / coefficientScale < 1e-12;
    });

    if (!isRepeatedRoot) {
      remaining.delete(index);
      merged.push(root);
      continue;
    }

    cluster.forEach(candidateIndex => remaining.delete(candidateIndex));
    for (let count = 0; count < cluster.length; count += 1) {
      merged.push(center);
    }
  }

  return merged;
}

function normalizePolynomial(coefficients) {
  const leading = coefficients[0];
  let logScale = -Infinity;

  for (let index = 1; index < coefficients.length; index += 1) {
    if (coefficients[index] === 0) continue;
    logScale = Math.max(
      logScale,
      (Math.log(Math.abs(coefficients[index])) - Math.log(Math.abs(leading))) / index
    );
  }

  const scale = Number.isFinite(logScale) ? Math.exp(logScale) : 1;
  const normalized = coefficients.map((coefficient, index) => {
    if (coefficient === 0) return 0;
    const magnitude = Math.exp(
      Math.log(Math.abs(coefficient))
      - Math.log(Math.abs(leading))
      - index * Math.log(scale)
    );
    return Math.sign(coefficient) * Math.sign(leading) * magnitude;
  });

  normalized[0] = 1;
  return { coefficients: normalized, scale };
}

export function findPolynomialRoots(coefficients) {
  const degree = coefficients.length - 1;
  if (degree <= 0) return [];
  if (coefficients[0] === 0 || !Number.isFinite(coefficients[0])) {
    throw new Error('Polynomial roots require a finite, non-zero leading coefficient.');
  }

  const { coefficients: normalized, scale } = normalizePolynomial(coefficients);
  if (!Number.isFinite(scale) || scale === 0) {
    throw new Error('Polynomial root scale is outside the supported numeric range.');
  }

  if (degree === 1) {
    const root = -normalized[1] * scale;
    return [{ real: root === 0 ? 0 : root, imaginary: 0 }];
  }

  const radius = 1 + Math.max(...normalized.slice(1).map(Math.abs));
  let roots = Array.from({ length: degree }, (_value, index) => {
    const angle = (2 * Math.PI * (index + 0.37)) / degree;
    return { real: radius * Math.cos(angle), imaginary: radius * Math.sin(angle) };
  });
  let converged = false;

  for (let iteration = 0; iteration < 5000; iteration += 1) {
    let largestAdjustment = 0;
    const nextRoots = roots.map((root, index) => {
      let denominator = { real: 1, imaginary: 0 };
      for (let otherIndex = 0; otherIndex < degree; otherIndex += 1) {
        if (otherIndex !== index) {
          denominator = multiplyComplex(denominator, subtractComplex(root, roots[otherIndex]));
        }
      }

      const adjustment = divideComplex(evaluatePolynomial(normalized, root), denominator);
      largestAdjustment = Math.max(largestAdjustment, complexMagnitude(adjustment));
      return subtractComplex(root, adjustment);
    });

    roots = nextRoots;
    if (largestAdjustment < 1e-12) {
      converged = true;
      break;
    }
  }

  if (!converged) {
    throw new Error('Polynomial root calculation did not converge.');
  }

  return mergeRepeatedRoots(roots, normalized)
    .map(root => ({
      real: root.real * scale,
      imaginary: root.imaginary * scale
    }))
    .map(root => {
      const tolerance = 1e-10 * Math.max(1, Math.hypot(root.real, root.imaginary));
      return {
        real: Math.abs(root.real) < tolerance ? 0 : root.real,
        imaginary: Math.abs(root.imaginary) < tolerance ? 0 : root.imaginary
      };
    })
    .sort((left, right) => left.real - right.real || left.imaginary - right.imaginary);
}
