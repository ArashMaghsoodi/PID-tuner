import { Fragment } from 'react';
import { formatNumberSci } from '../../../lib/pidSimulation.js';
import { SvgPolynomial } from '../../MathFormula.jsx';
import StageGroup from './StageGroup.jsx';

const POLE_COLOR = '#38bdf8';
const ZERO_COLOR = '#fb7185';
const FIRST_SECTION_Y = 211;
const SECTION_HEIGHT = 44;
const SECTION_GAP = 6;

function formatRoot(root) {
  if (root.imaginary === 0) return formatNumberSci(root.real);
  const sign = root.imaginary < 0 ? '-' : '+';
  return `${formatNumberSci(root.real)} ${sign} ${formatNumberSci(Math.abs(root.imaginary))}j`;
}

function formatCapacitance(capacitance) {
  if (capacitance === null) return '— (s=0)';
  if (capacitance >= 1e-3) return `${Number((capacitance * 1e3).toPrecision(3))}mF`;
  if (capacitance >= 1e-6) return `${Number((capacitance * 1e6).toPrecision(3))}uF`;
  if (capacitance >= 1e-9) return `${Number((capacitance * 1e9).toPrecision(3))}nF`;
  if (capacitance >= 1e-12) return `${Number((capacitance * 1e12).toPrecision(3))}pF`;
  return `${formatNumberSci(capacitance)}F`;
}

function renderRootSections(roots, label, className, color, x) {
  if (roots.length === 0) {
    return (
      <text x={x + 106} y="232" textAnchor="middle" fill="#64748b" fontFamily="JetBrains Mono" fontSize="9">
        No {label.toLowerCase()}
      </text>
    );
  }

  return roots.map((root, index) => {
    const y = FIRST_SECTION_Y + index * (SECTION_HEIGHT + SECTION_GAP);
    const sectionLabel = root.sectionOrder === 2 ? '2nd-order' : '1st-order';
    const componentValues = `R=10kΩ C=${formatCapacitance(root.capacitance)}`;
    const detail = root.sectionOrder === 2
      ? `${sectionLabel}: ${componentValues} Q=${root.qualityFactor === null ? '∞' : formatNumberSci(root.qualityFactor)}`
      : componentValues;

    return (
      <Fragment key={`${label}-${index}`}>
        <rect
          className={className}
          x={x}
          y={y}
          width="212"
          height={SECTION_HEIGHT}
          rx="5"
          fill="#101827"
          stroke={color}
          strokeWidth="1.2"
        />
        <text x={x + 8} y={y + 16} fill={color} fontFamily="JetBrains Mono" fontSize="9" fontWeight="700">
          {label.slice(0, -1)} {index + 1}: s = {formatRoot(root)}
        </text>
        <text x={x + 8} y={y + 34} fill="#cbd5e1" fontFamily="JetBrains Mono" fontSize="8.5">
          {detail}
        </text>
      </Fragment>
    );
  });
}

export default function GeneralPlantBlock({ model, selectedStage }) {
  const rowCount = Math.max(model.poles.length, model.zeros.length, 1);
  const blockHeight = 171 + rowCount * (SECTION_HEIGHT + SECTION_GAP);

  return (
    <StageGroup stageKey="plant_gen" selectedStage={selectedStage}>
      <rect className="stage-box" x="688" y="50" width="480" height={blockHeight} rx="8" stroke="#34d399" />
      <text className="stage-title" x="928" y="78" textAnchor="middle" fill="#34d399">
        GENERAL TRANSFER-FUNCTION PLANT (ORDER {model.order})
      </text>
      <text className="stage-subtitle" x="928" y="96" textAnchor="middle">
        RC section values for each pole and zero (R<tspan dy="2" fontSize="8">ref</tspan><tspan dy="-2" fontSize="9"> = 10kΩ</tspan>)
      </text>

      <rect x="708" y="106" width="440" height="72" rx="6" fill="#080d1a" stroke="#1e293b" strokeWidth="1.3" />
      <text x="928" y="132" textAnchor="middle" fill="#e2e8f0" fontFamily="JetBrains Mono" fontSize="11.5" fontWeight="600">
        N(s) = <SvgPolynomial coefficients={model.numeratorCoefficients} />
      </text>
      <line x1="728" y1="142" x2="1128" y2="142" stroke="#34d399" strokeWidth="1.2" />
      <text x="928" y="164" textAnchor="middle" fill="#e2e8f0" fontFamily="JetBrains Mono" fontSize="11.5" fontWeight="600">
        D(s) = <SvgPolynomial coefficients={model.denominatorCoefficients} />
      </text>

      <text x="814" y="198" textAnchor="middle" fill={POLE_COLOR} fontFamily="JetBrains Mono" fontSize="10" fontWeight="700">
        POLES ({model.poles.length})
      </text>
      <text x="1038" y="198" textAnchor="middle" fill={ZERO_COLOR} fontFamily="JetBrains Mono" fontSize="10" fontWeight="700">
        ZEROS ({model.zeros.length})
      </text>
      {renderRootSections(model.poles, 'Poles', 'pole-section', POLE_COLOR, 708)}
      {renderRootSections(model.zeros, 'Zeros', 'zero-section', ZERO_COLOR, 932)}
    </StageGroup>
  );
}
