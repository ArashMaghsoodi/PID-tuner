# PID-Tuner

An interactive, browser-based PID controller and analog op-amp circuit simulator.

PID-Tuner lets you configure a plant transfer function, tune P, I, PI, PD, or PID control, visualize the closed-loop step response, and inspect the corresponding TL074 analog circuit and component values in real time.

**Live demo:** https://arashmaghsoodi.github.io/PID-tuner/ (available after the first deployment)

## Features

- Plant transfer-function editor with numerator and denominator polynomial inputs
- Presets for third- and first-order lag, underdamped second-order, mass-spring-damper, and motor/integrator models
- P, I, PI, PD, and PID controller modes
- Live proportional, integral, derivative, reference, and output traces
- Overshoot, rise-time, settling-time, and steady-state error measurements
- State-space closed-loop simulation using fourth-order Runge-Kutta integration
- TL074 op-amp circuit visualization with `±15 V` rails
- Dedicated plant-output monitor block styled to match the reference input
- Animated current-flow direction for transient, overshoot, and steady-state conditions
- Clickable schematic stages with pinouts, component formulas, and node descriptions
- Automatic component calculations for feedback resistors and filter values
- Dynamically generated component BOM and copyable netlist summary
- Ziegler-Nichols-style heuristic auto-tuning and automatic time-scale estimation

## Getting Started

The project uses React, Vite, and Tailwind CSS.

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Open the local URL printed by Vite.

### Test and build

```bash
npm test
npm run build
```

The production bundle is written to `dist/`.

### Schematic component showcase

Run `npm run dev`, then open `http://localhost:5173/tests/schematics-showcase.html` to compare all SVG stage blocks in a grid. This development-only page is not included in the production build.

## GitHub Pages Deployment

Pushes to `main` build and deploy the site through GitHub Actions. In **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.

## Using the Simulator

1. Select a plant preset or enter a custom transfer function.
2. Choose a P, I, PI, PD, or PID controller topology.
3. Adjust `Kp`, `Ki`, or `Kd` using the sliders or number fields.
4. Set the reference step voltage, simulation window, and derivative filter value.
5. Inspect the live step response and performance metrics.
6. Open **Component BOM & Pinout** to view the calculated analog values.

For custom plants, enter:

- The numerator in coefficient or polynomial form, for example `1` or `2s + 5`
- The denominator as comma-separated coefficients from highest to lowest degree, for example `1e-9, 3e-6, 0.003, 1`

The denominator may describe systems up to sixth order. Improper transfer functions are rejected.

## Analog Implementation

The controller is modeled as an independent parallel analog topology using TL074 JFET-input op-amps:

- Proportional branch: inverting amplifier with gain `Kp`
- Integral branch: inverting integrator with gain `Ki = 1 / (Ri * Ci)`
- Derivative branch: filtered derivative stage with gain `Kd`
- Summing stage: combines P, I, and D branch outputs
- Output-feedback stage: mirrored U2:B unity-gain inverter returns the plant output to U1:A
- Output monitor: `Y_out` displays the measured plant response at the feedback tap
- Plant schematic: transfer function with per-pole and per-zero RC sections; complex-conjugate roots are identified as second-order sections

The default hardware assumptions include:

- `Rin = 10 kΩ`
- `Ci = Cd = 100 nF`
- `±15 V` op-amp supply rails
- `100 nF` supply-decoupling capacitors

The application calculates resistor values from the selected gains and allows the circuit visualization and BOM to update continuously.

## Simulation Details

The app converts the configured rational transfer function into state-space form and numerically integrates the coupled plant/controller system with RK4. The controller output is capped at `±14 V` to approximate TL074 rail saturation.

The scope reports:

- Overshoot
- 10% to 90% rise time
- 2% settling time
- Steady-state error

P-only, I-only, and D-only traces can be toggled independently for tuning comparisons.

## Project Structure

```text
PID-tuner/
├── index.html
├── src/
│   ├── App.jsx
│   ├── components/
│   ├── hooks/
│   ├── lib/
│   └── styles.css
├── tests/
├── package.json
├── tailwind.config.js
├── vite.config.js
├── README.md
└── LICENSE
```

## Browser Requirements

Use a modern browser with JavaScript and Canvas support. Google Fonts are loaded from Google Fonts when an internet connection is available.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE).