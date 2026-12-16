import { Children, Fragment } from 'react';
import { formatNumberSci } from '../lib/pidSimulation.js';

export function MathDisplay({ id, className = '', children }) {
  return (
    <div id={id} className={['math-expression-shell', className].filter(Boolean).join(' ')}>
      <div role="math" className="math-equation">
        {children}
      </div>
    </div>
  );
}

export function MathText({ children }) {
  return Children.map(children, child => {
    if (typeof child !== 'string') return child;
    return formatMathText(child);
  });
}

function formatMathText(text) {
  return text.split(/([A-Za-zτ]_[A-Za-z0-9]+|[A-Za-z]\^[-+−]?\d+)/gu).map((part, index) => {
    const subscript = part.match(/^([A-Za-zτ])_([A-Za-z0-9]+)$/u);
    if (subscript) {
      return (
        <Fragment key={index}>
          {subscript[1]}<sub>{subscript[2]}</sub>
        </Fragment>
      );
    }

    const superscript = part.match(/^([A-Za-z])\^([-+−]?\d+)$/u);
    if (superscript) {
      return (
        <Fragment key={index}>
          {superscript[1]}<sup>{superscript[2].replace('-', '−')}</sup>
        </Fragment>
      );
    }

    return part;
  });
}

function PolynomialText({ coefficients }) {
  const degree = coefficients.length - 1;
  const terms = coefficients
    .map((coefficient, index) => ({
      coefficient,
      power: degree - index
    }))
    .filter(term => Math.abs(term.coefficient) >= 1e-18 || degree === 0);

  return (
    <span className="math-polynomial">
      {terms.map((term, index) => {
        const absoluteCoefficient = Math.abs(term.coefficient);
        const showCoefficient = absoluteCoefficient !== 1 || term.power === 0;
        return (
          <span className="math-polynomial-term" key={term.power}>
            {index === 0
              ? (term.coefficient < 0 && <span>−</span>)
              : <span>{term.coefficient < 0 ? '−' : '+'}</span>}
            {showCoefficient && <span>{formatScientificNumber(absoluteCoefficient)}</span>}
            {term.power > 0 && showCoefficient && <span>·</span>}
            {term.power === 1 && <span>s</span>}
            {term.power > 1 && <span>s<sup>{term.power}</sup></span>}
          </span>
        );
      })}
    </span>
  );
}

export function TransferFunctionMath({
  id,
  numerator,
  denominator,
  symbol = 'G',
  className = ''
}) {
  return (
    <MathDisplay id={id} className={className}>
      <span className="math-equation-name">{symbol}(s) =</span>
      <FractionDisplay
        numerator={<PolynomialText coefficients={numerator} />}
        denominator={<PolynomialText coefficients={denominator} />}
      />
    </MathDisplay>
  );
}

function FractionDisplay({ numerator, denominator }) {
  return (
    <span className="math-fraction">
      <span className="math-fraction-numerator">{numerator}</span>
      <span className="math-fraction-denominator">{denominator}</span>
    </span>
  );
}

export function ControllerTransferMath({ id, components, className = '' }) {
  const terms = [];
  if (components.hasP) terms.push({ type: 'proportional', value: components.kpEff });
  if (components.hasI) terms.push({ type: 'integral', value: components.kiEff });
  if (components.hasD) {
    terms.push({ type: 'derivative', value: components.kdEff, tauF: components.tauF });
  }

  return (
    <MathDisplay id={id} className={className}>
      <span className="math-equation-name">C(s) =</span>
      {terms.length === 0 && <span className="math-equation-term">0</span>}
      {terms.map((term, index) => (
        <span className="math-controller-term" key={term.type}>
          {index > 0 && <span className="math-equation-operator">+</span>}
          {term.type === 'proportional' && (
            <span className="math-equation-term">{term.value.toFixed(2)}</span>
          )}
          {term.type === 'integral' && (
            <FractionDisplay
              numerator={term.value.toFixed(1)}
              denominator="s"
            />
          )}
          {term.type === 'derivative' && (
            <FractionDisplay
              numerator={`${term.value.toFixed(4)}·s`}
              denominator={`${formatScientificNumber(term.tauF)}·s + 1`}
            />
          )}
        </span>
      ))}
    </MathDisplay>
  );
}

function formatScientificNumber(value) {
  const formatted = formatNumberSci(value);
  const scientific = formatted.match(/^(.+)e([+-]?\d+)$/i);
  if (!scientific) return formatted;

  const exponent = toSuperscript(scientific[2]);
  return `${scientific[1]}×10${exponent}`;
}

function toSuperscript(value) {
  const superscript = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '-': '⁻', '+': '⁺' };
  return [...String(value)].map(character => superscript[character]).join('');
}

export function SvgPolynomial({ coefficients }) {
  const degree = coefficients.length - 1;
  const terms = coefficients
    .map((coefficient, index) => ({
      coefficient,
      power: degree - index
    }))
    .filter(term => Math.abs(term.coefficient) >= 1e-18 || degree === 0);

  return terms.map((term, index) => {
    const absoluteCoefficient = Math.abs(term.coefficient);
    const showCoefficient = absoluteCoefficient !== 1 || term.power === 0;
    return (
      <Fragment key={term.power}>
        {index === 0
          ? (term.coefficient < 0 && <tspan>−</tspan>)
          : <tspan>{term.coefficient < 0 ? ' − ' : ' + '}</tspan>}
        {showCoefficient && <tspan>{formatScientificNumber(absoluteCoefficient)}</tspan>}
        {term.power > 0 && showCoefficient && <tspan>·</tspan>}
        {term.power === 1 && <tspan>s</tspan>}
        {term.power > 1 && <tspan>{`s${toSuperscript(term.power)}`}</tspan>}
      </Fragment>
    );
  });
}
