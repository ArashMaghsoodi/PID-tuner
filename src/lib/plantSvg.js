import { formatNumberSci, formatPolynomial } from './pidSimulation.js';

function escapeXml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;'
  })[character]);
}

export function createPlantMarkup(state) {
  const { num, den } = state;
  const order = den.length - 1;
  const isPureCascade = order >= 1 && order <= 3 && num.length === 1 && Math.abs(den[order]) > 1e-12;

  if (!isPureCascade) {
    return {
      feedbackOutputY: 278,
      markup: `
        <g id="stage-plant_gen" class="stage-group" data-stage="plant_gen">
          <rect class="stage-box" x="688" y="160" width="360" height="235" rx="10" fill="#0f172a" stroke="#34d399" stroke-width="1.8" />
          <text x="868" y="186" text-anchor="middle" fill="#34d399" font-family="JetBrains Mono" font-size="12" font-weight="700">CONTROLLABLE CANONICAL ANALOG PLANT (ORDER ${order})</text>
          <text x="868" y="205" text-anchor="middle" fill="#64748b" font-family="JetBrains Mono" font-size="9.5">State-Space Integrator Chain: dx/dt = A·x + B·u, y = C·x + D·u</text>
          <rect x="708" y="222" width="320" height="68" rx="6" fill="#080d1a" stroke="#1e293b" stroke-width="1.3" />
          <text x="868" y="246" text-anchor="middle" fill="#e2e8f0" font-family="JetBrains Mono" font-size="10.5" font-weight="600">N(s) = ${escapeXml(formatPolynomial(num))}</text>
          <line x1="728" y1="256" x2="1008" y2="256" stroke="#34d399" stroke-width="1.2" />
          <text x="868" y="274" text-anchor="middle" fill="#34d399" font-family="JetBrains Mono" font-size="10.5" font-weight="600">D(s) = ${escapeXml(formatPolynomial(den))}</text>
          <g transform="translate(724, 308)">
            <rect x="0" y="0" width="84" height="58" rx="6" fill="#1e293b" stroke="#38bdf8" stroke-width="1.2" />
            <text x="42" y="22" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono" font-size="9.5" font-weight="700">∫ Stage 1</text>
            <text x="42" y="40" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono" font-size="8.5">R=10k, C=100n</text>
            <line x1="84" y1="29" x2="102" y2="29" stroke="#34d399" stroke-width="1.8" marker-end="url(#arrow-green)" />
            <rect x="104" y="0" width="84" height="58" rx="6" fill="#1e293b" stroke="#38bdf8" stroke-width="1.2" />
            <text x="146" y="22" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono" font-size="9.5" font-weight="700">∫ Stage ${order}</text>
            <text x="146" y="40" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono" font-size="8.5">State x_${order}(t)</text>
            <line x1="188" y1="29" x2="206" y2="29" stroke="#34d399" stroke-width="1.8" marker-end="url(#arrow-green)" />
            <rect x="208" y="0" width="80" height="58" rx="6" fill="#1e293b" stroke="#fb7185" stroke-width="1.2" />
            <text x="248" y="22" text-anchor="middle" fill="#fb7185" font-family="JetBrains Mono" font-size="9.5" font-weight="700">C·x Sum</text>
            <text x="248" y="40" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono" font-size="8.5">Output y(t)</text>
          </g>
        </g>
        <line id="wire-plant-output" x1="1048" y1="278" x2="1212" y2="278" stroke="#fb7185" stroke-width="2.4" class="plant-flow-wire flow-forward" />
      `
    };
  }

  const tau = Math.pow(Math.abs(den[0] / den[order]), 1 / order);
  const capacitance = tau / 10000;
  const capacitorLabel = capacitance >= 1e-6
    ? `${(capacitance * 1e6).toFixed(2)}uF`
    : `${(capacitance * 1e9).toFixed(1)}nF`;
  const stageWidth = 114;
  const gap = 24;
  const startX = 688;
  let markup = '';

  for (let index = 0; index < order; index++) {
    const x = startX + index * (stageWidth + gap);
    const stage = index + 1;
    markup += `
      <g id="stage-plant${stage}" class="stage-group" data-stage="plant${stage}">
        <rect class="stage-box" x="${x}" y="196" width="${stageWidth}" height="162" rx="8" fill="#0f172a" stroke="#334155" stroke-width="1.5" />
        <text x="${x + stageWidth / 2}" y="214" text-anchor="middle" fill="#e2e8f0" font-family="JetBrains Mono" font-size="10.5" font-weight="700">Pole ${stage} (U${stage + 3})</text>
        <text x="${x + stageWidth / 2}" y="226" text-anchor="middle" fill="#64748b" font-family="JetBrains Mono" font-size="8.5">10k || ${capacitorLabel}</text>
        <line x1="${x + 28}" y1="278" x2="${x + 28}" y2="242" stroke="#94a3b8" stroke-width="1.3" />
        <line x1="${x + 28}" y1="242" x2="${x + 98}" y2="242" stroke="#94a3b8" stroke-width="1.3" />
        <line x1="${x + 98}" y1="242" x2="${x + 98}" y2="278" stroke="#94a3b8" stroke-width="1.3" />
        <rect x="${x + 48}" y="237" width="28" height="9" rx="1.5" fill="#1e293b" stroke="#94a3b8" stroke-width="1.2" />
        <line x1="${x + 40}" y1="242" x2="${x + 40}" y2="254" stroke="#38bdf8" stroke-width="1.2" />
        <line x1="${x + 40}" y1="254" x2="${x + 59}" y2="254" stroke="#38bdf8" stroke-width="1.2" />
        <line x1="${x + 59}" y1="249" x2="${x + 59}" y2="259" stroke="#38bdf8" stroke-width="1.8" />
        <line x1="${x + 65}" y1="249" x2="${x + 65}" y2="259" stroke="#38bdf8" stroke-width="1.8" />
        <line x1="${x + 65}" y1="254" x2="${x + 86}" y2="254" stroke="#38bdf8" stroke-width="1.2" />
        <line x1="${x + 86}" y1="254" x2="${x + 86}" y2="242" stroke="#38bdf8" stroke-width="1.2" />
        <rect x="${x + 6}" y="274" width="20" height="7" rx="1.5" fill="#1e293b" stroke="#34d399" stroke-width="1.2" />
        <line x1="${x + 26}" y1="278" x2="${x + 42}" y2="278" stroke="#e2e8f0" stroke-width="1.4" />
        <polygon points="${x + 42},264 ${x + 42},306 ${x + 88},285" fill="#1e293b" stroke="#34d399" stroke-width="1.6" />
        <text x="${x + 48}" y="277" fill="#f87171" font-family="JetBrains Mono" font-size="9.5" font-weight="700">-</text>
        <text x="${x + 48}" y="299" fill="#34d399" font-family="JetBrains Mono" font-size="9.5" font-weight="700">+</text>
        <line x1="${x + 42}" y1="296" x2="${x + 34}" y2="296" stroke="#94a3b8" stroke-width="1.2" />
        <line x1="${x + 34}" y1="296" x2="${x + 34}" y2="324" stroke="#94a3b8" stroke-width="1.2" />
        <line x1="${x + 28}" y1="324" x2="${x + 40}" y2="324" stroke="#94a3b8" stroke-width="1.4" />
        <text x="${x + stageWidth / 2}" y="344" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono" font-size="8.5">-1/(${formatNumberSci(tau)}s+1)</text>
      </g>
    `;
    if (index < order - 1) {
      markup += `<line x1="${x + stageWidth}" y1="278" x2="${x + stageWidth + gap}" y2="278" stroke="#34d399" stroke-width="2" class="plant-flow-wire flow-forward" marker-end="url(#arrow-green)" />`;
    }
  }

  const lastX = startX + order * (stageWidth + gap);
  const gainResistance = Math.abs(num[0] / den[order]) * 10;
  markup += `
    <line x1="${lastX - gap}" y1="278" x2="${lastX}" y2="278" stroke="#34d399" stroke-width="2" class="plant-flow-wire flow-forward" marker-end="url(#arrow-green)" />
    <g id="stage-u2a" class="stage-group" data-stage="u2a">
      <rect class="stage-box" x="${lastX}" y="196" width="96" height="162" rx="8" fill="#0f172a" stroke="#fb7185" stroke-width="1.6" />
      <text x="${lastX + 48}" y="214" text-anchor="middle" fill="#fb7185" font-family="JetBrains Mono" font-size="10.5" font-weight="700">Output Amp</text>
      <text x="${lastX + 48}" y="226" text-anchor="middle" fill="#64748b" font-family="JetBrains Mono" font-size="8.5">Rf=${gainResistance.toFixed(1)}k</text>
      <line x1="${lastX}" y1="278" x2="${lastX + 3}" y2="278" stroke="#34d399" stroke-width="1.4" />
      <rect x="${lastX + 3}" y="274" width="18" height="8" rx="1.5" fill="#1e293b" stroke="#fb7185" stroke-width="1.2" />
      <text x="${lastX + 12}" y="270" text-anchor="middle" fill="#fda4af" font-family="JetBrains Mono" font-size="7.5">10k</text>
      <line x1="${lastX + 21}" y1="278" x2="${lastX + 26}" y2="278" stroke="#fb7185" stroke-width="1.4" />
      <line x1="${lastX + 26}" y1="278" x2="${lastX + 26}" y2="244" stroke="#fb7185" stroke-width="1.3" />
      <line x1="${lastX + 26}" y1="244" x2="${lastX + 36}" y2="244" stroke="#fb7185" stroke-width="1.3" />
      <rect x="${lastX + 36}" y="239" width="32" height="10" rx="1.5" fill="#1e293b" stroke="#fb7185" stroke-width="1.2" />
      <line x1="${lastX + 68}" y1="244" x2="${lastX + 72}" y2="244" stroke="#fb7185" stroke-width="1.3" />
      <line x1="${lastX + 72}" y1="244" x2="${lastX + 72}" y2="285" stroke="#fb7185" stroke-width="1.3" />
      <polygon points="${lastX + 26},264 ${lastX + 26},306 ${lastX + 72},285" fill="#1e293b" stroke="#fb7185" stroke-width="1.6" />
      <text x="${lastX + 32}" y="277" fill="#f87171" font-family="JetBrains Mono" font-size="9.5" font-weight="700">-</text>
      <text x="${lastX + 32}" y="299" fill="#34d399" font-family="JetBrains Mono" font-size="9.5" font-weight="700">+</text>
      <line x1="${lastX + 26}" y1="299" x2="${lastX + 26}" y2="313" stroke="#94a3b8" stroke-width="1.2" />
      <rect x="${lastX + 22}" y="313" width="8" height="16" rx="1.5" fill="#1e293b" stroke="#94a3b8" stroke-width="1.2" />
      <line x1="${lastX + 26}" y1="329" x2="${lastX + 26}" y2="338" stroke="#94a3b8" stroke-width="1.2" />
      <line x1="${lastX + 20}" y1="338" x2="${lastX + 32}" y2="338" stroke="#94a3b8" stroke-width="1.3" />
      <line x1="${lastX + 22}" y1="342" x2="${lastX + 30}" y2="342" stroke="#94a3b8" stroke-width="1.3" />
      <line x1="${lastX + 24}" y1="346" x2="${lastX + 28}" y2="346" stroke="#94a3b8" stroke-width="1.3" />
      <text x="${lastX + 35}" y="325" fill="#cbd5e1" font-family="JetBrains Mono" font-size="7.5">Rg=10k</text>
      <text x="${lastX + 48}" y="352" text-anchor="middle" fill="#fb7185" font-family="JetBrains Mono" font-size="8.5">y(t) Out</text>
    </g>
    <line x1="${lastX + 72}" y1="285" x2="${lastX + 96}" y2="285" stroke="#fb7185" stroke-width="1.4" />
    <line id="wire-plant-output" x1="${lastX + 96}" y1="285" x2="1212" y2="285" stroke="#fb7185" stroke-width="2.2" class="plant-flow-wire flow-forward" />
  `;

  return { feedbackOutputY: 285, markup };
}
