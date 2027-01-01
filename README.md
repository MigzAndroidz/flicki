<p align="left">
  <img src="assets/brand/flicki-app-icon.svg" alt="Flicki logo" width="56" height="56" />
</p>

# Flicki

**Free, open source animated icons for devs. Made in the Philippines.**

Flicki is a developer icon library built around a deterministic Style Engine. Every canonical 24x24 base icon compiles into **10 visual styles** and **10 stroke weights** while preserving named `<g data-part="...">` groups for spring physics animations and 24 tailored per icon Web Audio synthesized sounds (off by default, under 350ms).

**400 base icons x 10 styles x 10 weights = 40,000 icons today** (scaling to **2,500 base = 250,000 icons**).

![Flicki 10 Styles and Weight Ramp](docs/styles-preview.png)

![Flicki Spring Motion Preview](docs/motion-preview.gif)

## Links

* **Website:** [flicki.vercel.app](https://flicki.vercel.app)
* **Figma Design System:** [Flicki in Figma](https://www.figma.com/design/FlvkfB1lMyHPak7ZAfM2q0) (Cover, Foundations, Styles, Filipino, Dev & AI, General UI, and 3D Heroes)
* **License:** MIT (Copyright (c) 2027 Miguel Cayetano)


## Videos

* [Flicki v0.5 promo (38s)](https://github.com/MigzAndroidz/flicki/releases/download/v0.5.0/flicki-promo-v5.mp4)
* [Flicki teaser (14s)](https://github.com/MigzAndroidz/flicki/releases/download/v0.5.0/flicki-teaser.mp4)

See the [changelog](CHANGELOG.md) for what is new in each release.

## What Is Included

* **400 Base Icons** across 7 categories: **Filipino** (66), **Dev & AI** (86), **General UI** (120), **Weather & Nature** (49), **Commerce & Finance** (44), **Education** (15), and **Health** (20)
* **8 Glossy 3D Hero Icons** (512x512 PNGs in `assets/3d/`)
* **Deterministic Style Engine** (`engine/`) that validates base icons and compiles 40,000 SVGs in ~2.7 s
* **Tree Shakeable React Package** (`packages/react/`, `flicki-react`) with zero runtime dependencies, spring physics, Filipino sun yellow flick burst, and Web Audio micro sounds

## The 10 Styles

| Style | Description |
| :--- | :--- |
| `outline` | Clean 24x24 monoline strokes inheriting `currentColor` |
| `solid` | High contrast filled silhouettes with geometric interior knockouts |
| `duotone` | Crisp ink outlines layered over soft tinted secondary fills |
| `kulay` | Philippine palette fills (royal blue, sun yellow, crimson) with smart interior contrast |
| `glass` | Frosted translucent gradients with crisp specular highlights |
| `clay` | Soft inflated 3D clay surfaces with warm tactile shading |
| `pixel` | Crisp 24x24 retro pixel art snapped via Bresenham stepping |
| `sticker` | Die cut white contour badge with soft drop shadow |
| `sketch` | Organic hand drawn ink paths with subtle jitter |
| `neon` | Glowing cyan and gold electric strokes on a dark badge |

## 10 Stroke Weights

Every style supports 10 calibrated weights:

`1.0`, `1.2`, `1.4`, `1.6`, `1.75` (default), `2.0`, `2.25`, `2.5`, `2.75`, `3.0`

## Using `flicki-react`

```tsx
import { Jeepney, PhSun, Deploy, Agent, Bell } from "flicki-react";

export function Example() {
  return (
    <div style={{ display: "flex", gap: 16 }}>
      <Jeepney style="kulay" weight={1.75} size={32} trigger="hover" sound />
      <Deploy style="neon" weight={2.0} size={32} trigger="click" />
      <PhSun style="clay" weight={1.75} size={32} trigger="loop" />
      <Agent style="solid" size={28} />
      <Bell style="glass" weight={1.6} size={28} trigger="hover" />
    </div>
  );
}
```

### Key Props

* `style`: `"outline" | "solid" | "duotone" | "kulay" | "glass" | "clay" | "pixel" | "sticker" | "sketch" | "neon"` (default `"outline"`)
* `weight`: `1.0 | 1.2 | 1.4 | 1.6 | 1.75 | 2.0 | 2.25 | 2.5 | 2.75 | 3.0` (default `1.75`)
* `size`: number in px (default `24`)
* `color`: CSS color string (default `"currentColor"`)
* `trigger`: `"hover" | "click" | "loop" | "mount" | "none"` (default `"hover"`)
* `sound`: boolean for subtle Web Audio micro sounds (default `false`)
* `volume`: number from `0` to `1` (default `0.35`)

## Style Engine CLI

Run the validator, SVG builder, and React codegen from the monorepo root:

```bash
npm install
npm run build:engine
npm run validate
npm run build:icons
npm run codegen
npm run build:react
```

Or invoke the CLI directly from `engine/`:

```bash
node engine/dist/cli.js validate
node engine/dist/cli.js build --styles outline,kulay,neon --weights 1.75,2.0
node engine/dist/cli.js codegen
```

Generated SVGs are written to `dist-icons/<style>/<weight>/<category>/<name>.svg` alongside `dist-icons/icons.json`. Because all 40,000 SVGs rebuild deterministically in under 3 seconds, generated outputs are not committed to git.

## Roadmap to 250,000 Icons

* **v0.5 (Now):** 400 base icons x 10 styles x 10 weights = **40,000 icons**
* **v0.5:** 250 base icons x 10 styles x 10 weights = **25,000 icons**
* **v1.0:** 1,000 base icons x 10 styles x 10 weights = **100,000 icons**
* **v2.0:** 2,500 base icons x 10 styles x 10 weights = **250,000 icons**

## Contributing

We welcome new base icons! See [CONTRIBUTING.md](CONTRIBUTING.md) for the 24x24 grid rules, `data-part` motion grouping conventions, and validator checklist.

## License

MIT License. Copyright (c) 2027 Miguel Cayetano.
