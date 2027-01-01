# Contributing to Wigglecon

Thank you for helping grow Wigglecon toward 2,500 base icons (250,000 styled icon variants).

## Base Icon Specification

Every icon in Wigglecon starts from a single canonical base SVG in `engine/base/<category>/<name>.svg` paired with a metadata JSON file `engine/base/<category>/<name>.json`. The deterministic Style Engine renders all 10 styles and 10 stroke weights automatically from that base file.

### Geometry Rules (Enforced by `npm run validate`)

1. **Grid:** `viewBox="0 0 24 24"` with `width="24"` and `height="24"`.
2. **Safe Padding:** Keep strokes inside the 20x20 live area (2px padding on every side).
3. **Stroke Style:** `stroke="currentColor"`, `stroke-width="1.75"`, `stroke-linecap="round"`, `stroke-linejoin="round"`, `fill="none"` on the root `<svg>`.
4. **Allowed Primitives:** Only `<path>`, `<circle>`, `<rect>`, `<line>`, `<polyline>`, `<polygon>`, and `<ellipse>` inside `<g data-part="...">` groups. No `<style>`, `<script>`, `<image>`, `<text>`, or raw transforms.
5. **Named Motion Parts:** Group shapes with `<g data-part="...">` (for example `body`, `wheels`, `roof`, `rays`, `flame`, `accent`) so Wigglecon's spring animations work across all 10 styles.
6. **Clean Coordinates:** At most 2 decimal places per coordinate.

### Metadata JSON (`<name>.json`)

```json
{
  "name": "jeepney",
  "category": "filipino",
  "tags": ["transport", "philippines", "commute"],
  "defaultWeight": 1.75,
  "motion": "bounce",
  "sound": "pop",
  "parts": ["body", "wheels", "headlights"]
}
```

## Local Verification Checklist

Before opening a pull request, run the full pipeline from the repository root:

```bash
npm install
npm run build:engine
npm run validate
npm run build:icons
npm run codegen
npm run build:react
```

All base icons must pass `npm run validate` with **0 errors and 0 warnings**.
