# PID-Tuner

An interactive, browser-based PID controller and analog op-amp circuit simulator.

PID-Tuner lets you configure a plant transfer function, tune P, I, PI, PD, or PID control, visualize the closed-loop step response, and inspect the corresponding TL074 analog circuit and component values in real time.

**Live demo:** ~https://arashmaghsoodi.github.io/PID-tuner/~ (Coming soon)

## Features

- Plant transfer-function editor with numerator and denominator polynomial inputs
- Presets for third- and first-order lag, underdamped second-order, mass-spring-damper, and motor/integrator models
- P, I, PI, PD, and PID controller modes
- Live proportional, integral, derivative, reference, and output traces
- Overshoot, rise-time, settling-time, and steady-state error measurements
- State-space closed-loop simulation using fourth-order Runge-Kutta integration
- TL074 op-amp circuit visualization with `±15 V` rails
- Animated current-flow direction for transient, overshoot, and steady-state conditions
- Clickable schematic stages with pinouts, component formulas, and node descriptions
- Automatic component calculations for feedback resistors and filter values
- Dynamically generated component BOM and copyable netlist summary
- Ziegler-Nichols-style heuristic auto-tuning and automatic time-scale estimation

## Getting Started

The project is a standalone static web application. No build step or package installation is required.

### Open directly

Open `index.html` in a modern browser.

### Serve locally

From the repository root, run:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000/.

Any static server, such as VS Code Live Server, can also be used.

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
- Plant realization: dynamically represented as a controllable-canonical state-space model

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
├── index.html  # Interface, circuit visualization, and simulation logic
├── README.md
└── LICENSE
```

## Browser Requirements

Use a modern browser with JavaScript and Canvas support. The page uses Tailwind CSS and Google Fonts from CDNs, so an internet connection is required for those external styles and fonts.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE).