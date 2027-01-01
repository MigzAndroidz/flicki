# Wigglecon (`wigglecon-react`)

Free, open source animated icons for devs. Made in the Philippines by **Miguel Cayetano**.

- **425 base icons × 11 styles × 10 stroke weights = 46,750 icons** (built on a deterministic engine scaling to 250,000 icons)
- **11 styles**: `outline`, `solid`, `duotone`, `kulay`, `glass`, `clay`, `pixel`, `sticker`, `sketch`, `neon`, `ios`
- **10 weights**: `1.0` to `3.0`
- **Dependency-free spring physics** + subtle 8-ray Filipino sun burst
- **Runtime Web Audio synthesizer** with stereo panning (Filipino marimba/kulintang, Dev & AI digital FM, General UI tactile pops), sound OFF by default
- **Accessible & tree-shakeable**: respects `prefers-reduced-motion: reduce` and sets `sideEffects: false`

## Usage

```tsx
import { Jeepney, Bagyo, Agent, Bell } from "wigglecon-react";

export function Example() {
  return (
    <div style={{ display: "flex", gap: 16 }}>
      <Jeepney style="kulay" weight={1.75} size={28} trigger="hover" sound />
      <Bagyo style="neon" weight={2.0} size={28} trigger="tap" sound />
      <Agent style="clay" size={28} trigger="mount" />
      <Bell style="sketch" weight={1.6} size={28} trigger="hover" />
    </div>
  );
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `style` | `WiggleconStyle` (11 styles) | `"outline"` | Visual style renderer |
| `weight` | `number` (`1.0` to `3.0`) | `1.75` | Stroke or contour weight |
| `variant` | `"stroke" \| "fill"` | `"stroke"` | Backwards-compatible alias (`outline` / `duotone`) |
| `size` | `number` | `24` | Width and height in pixels |
| `color` | `string` | `"currentColor"` | Primary color for monochrome styles |
| `trigger` | `"hover" \| "tap" \| "mount" \| "none"` | `"hover"` | Interaction that triggers motion & sound |
| `sound` | `boolean` | `false` | Enable synthesized Web Audio feedback |
| `volume` | `number` | `0.25` | Playback volume (`0.01` to `0.5`) |

## License

MIT © 2027 Miguel Cayetano
