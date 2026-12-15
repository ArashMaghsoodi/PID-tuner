# Spec: PID-tuner React Migration

## Objective

Migrate PID-tuner from a standalone HTML/imperative JavaScript page to a React application styled with Tailwind CSS. Preserve the simulator's current behavior and visual language while separating the major page areas into components. Keep individual SVG circuit blocks together in the schematic for this migration; split them into dedicated components in a follow-up.

## Tech Stack

- React and ReactDOM with JavaScript (JSX)
- Vite for development and production builds
- Tailwind CSS 3.x, retaining the existing custom colors and font families
- Node.js built-in test runner for simulator logic tests

## Commands

- Development: `npm run dev`
- Production build: `npm run build`
- Tests: `npm test`

## Project Structure

```text
src/
  main.jsx                 # React entry point
  App.jsx                  # Application composition and shared state
  components/
    Header.jsx
    ConfigurationPanel.jsx
    SchematicPanel.jsx     # Owns the schematic; block-level components are deferred
    StageInspector.jsx
    GainControls.jsx
    Oscilloscope.jsx
    BillOfMaterials.jsx
  hooks/
    usePidSimulator.js     # Shared simulator state and updates
  lib/
    pidSimulation.js       # Polynomial, component, and simulation calculations
  styles.css               # Tailwind directives and existing custom styles
tests/
  pidSimulation.test.js
```

## Code Style

Use focused functional components with explicit props. Keep simulation calculations independent from the DOM and test them as plain JavaScript:

```jsx
export function StageInspector({ stage }) {
  return <section aria-label="Stage details">{stage.title}</section>;
}
```

Use React state and event handlers for UI updates. Use refs for canvas drawing; do not retain imperative DOM updates or string-based inline event handlers from the legacy page.

## Testing Strategy

- Add focused Node built-in tests for polynomial parsing, component calculations, and simulation output.
- Run `npm test` and `npm run build` after migration changes.
- Verify in a browser that configuration, all controller modes, gains, plant presets/custom validation, current-flow controls, stage inspection, scope traces/metrics, BOM, copy, reset, and responsive layout still work.

## Boundaries

- **Always:** Preserve existing simulator behavior, calculations, schematic content, and Tailwind visual style; keep stage-block extraction out of this migration.
- **Ask first:** Change simulation semantics, remove an existing feature, introduce a nonessential runtime dependency, or change the visual design beyond what React requires.
- **Never:** Replace working simulator functionality with placeholders, discard unrelated working-tree changes, or commit without request.

## Success Criteria

- The application starts with Vite and builds successfully.
- Existing simulator features continue to work after the React migration.
- Major page areas are rendered by focused React components.
- The legacy DOM-driven `app.js` entry and CDN-only Tailwind setup are no longer required.
- Automated tests cover the pure simulator logic, and browser verification confirms the primary user flows.

## Open Questions

- None. Vite + React/JavaScript + Tailwind CSS 3.x, behavior preservation, and panel-level componentization are confirmed.
