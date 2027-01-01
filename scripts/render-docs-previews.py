#!/usr/bin/env python3
"""Rewrite the README preview titles so they stay on the Wigglecon brand.

The docs previews are raster images, so a text rename cannot update the words
baked into docs/styles-preview.png and docs/motion-preview.gif. This script
clears the title band on each asset and redraws:

  Wigglecon · Style & Weight Engine
  Wigglecon · Spring Motion Preview

Everything outside the title band is left unchanged. Re-running the script is
safe: it covers both the previous title and the Wigglecon title before drawing.
"""

from __future__ import annotations

import argparse
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
STYLES_PATH = ROOT / "docs" / "styles-preview.png"
GIF_PATH = ROOT / "docs" / "motion-preview.gif"

STYLES_TITLE = "Wigglecon · Style & Weight Engine"
GIF_TITLE = "Wigglecon · Spring Motion Preview"
TITLE_FILL = (11, 13, 18)

# Title bands cover the original Flicki titles and the longer Wigglecon titles.
# They stop above the subtitles so the rest of each preview stays identical.
STYLES_CLEAR = (74, 74, 1100, 148)
STYLES_ORIGIN = (81, 72)
STYLES_SIZE = 58

GIF_CLEAR = (28, 28, 460, 58)
GIF_ORIGIN = (36, 28)
GIF_SIZE = 23
GIF_BG_SAMPLE_X = 520

FONT_CANDIDATES = (
    Path("/usr/share/fonts/truetype/macos/Inter-Bold.ttf"),
    Path("/usr/share/fonts/truetype/inter/Inter-Bold.ttf"),
    Path("/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"),
    Path("/usr/share/fonts/truetype/croscore/Arimo-Bold.ttf"),
)


def load_font(size: int) -> ImageFont.FreeTypeFont:
    for path in FONT_CANDIDATES:
        if path.exists():
            return ImageFont.truetype(str(path), size)
    raise SystemExit("No bold sans font found for preview titles")


def rewrite_styles(source: Path, dest: Path) -> None:
    image = Image.open(source).convert("RGB")
    draw = ImageDraw.Draw(image)
    draw.rectangle(STYLES_CLEAR, fill=(255, 255, 255))
    draw.text(STYLES_ORIGIN, STYLES_TITLE, font=load_font(STYLES_SIZE), fill=TITLE_FILL)
    dest.parent.mkdir(parents=True, exist_ok=True)
    image.save(dest, format="PNG", optimize=True)


def _nearest_index(colors: list[tuple[int, int, int]], rgb: tuple[int, int, int]) -> int:
    best_index = 0
    best_distance = 10**9
    for index, color in enumerate(colors):
        distance = (
            (color[0] - rgb[0]) ** 2
            + (color[1] - rgb[1]) ** 2
            + (color[2] - rgb[2]) ** 2
        )
        if distance < best_distance:
            best_distance = distance
            best_index = index
            if distance == 0:
                break
    return best_index


def _pixels(image: Image.Image):
    getter = getattr(image, "get_flattened_data", None)
    return getter() if getter else image.getdata()


def _exact_palette_frame(rgb: Image.Image) -> Image.Image:
    """Pack an RGB frame into a GIF palette without changing existing colors."""
    colors = list(dict.fromkeys(_pixels(rgb)))
    if len(colors) > 256:
        raise SystemExit(f"GIF frame needs {len(colors)} colors; exact palette rewrite failed")
    palette: list[int] = []
    for color in colors:
        palette.extend(color)
    palette.extend([0, 0, 0] * (256 - len(colors)))
    indexed = Image.new("P", rgb.size)
    indexed.putpalette(palette)
    lookup = {color: index for index, color in enumerate(colors)}
    indexed.putdata([lookup[pixel] for pixel in _pixels(rgb)])
    return indexed


def rewrite_gif(source: Path, dest: Path) -> None:
    original = Image.open(source)
    font = load_font(GIF_SIZE)
    frames: list[Image.Image] = []
    durations: list[int] = []
    left, top, right, bottom = GIF_CLEAR

    for index in range(original.n_frames):
        original.seek(index)
        durations.append(int(original.info.get("duration", 60)))
        # convert() returns the fully composited frame. Later GIF frames decode as RGB.
        rgb = original.convert("RGB")
        # Keep the frame on its original GIF colors. New title antialiasing is
        # snapped back to that palette so later frames stay exact outside the title.
        source_colors = list(dict.fromkeys(_pixels(rgb)))
        draw = ImageDraw.Draw(rgb)
        for y in range(top, bottom + 1):
            background = rgb.getpixel((GIF_BG_SAMPLE_X, y))
            draw.line((left, y, right, y), fill=background)
        draw.text(GIF_ORIGIN, GIF_TITLE, font=font, fill=TITLE_FILL)
        pixels = rgb.load()
        for y in range(top, bottom + 1):
            for x in range(left, right + 1):
                nearest = source_colors[_nearest_index(source_colors, pixels[x, y])]
                pixels[x, y] = nearest
        frames.append(_exact_palette_frame(rgb))

    dest.parent.mkdir(parents=True, exist_ok=True)
    frames[0].save(
        dest,
        format="GIF",
        save_all=True,
        append_images=frames[1:],
        duration=durations,
        loop=original.info.get("loop", 0),
        disposal=1,
        optimize=True,
    )


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--styles-source", type=Path, default=STYLES_PATH)
    parser.add_argument("--gif-source", type=Path, default=GIF_PATH)
    parser.add_argument("--styles-dest", type=Path, default=STYLES_PATH)
    parser.add_argument("--gif-dest", type=Path, default=GIF_PATH)
    args = parser.parse_args()

    rewrite_styles(args.styles_source, args.styles_dest)
    rewrite_gif(args.gif_source, args.gif_dest)
    print(f"wrote {args.styles_dest}")
    print(f"wrote {args.gif_dest}")


if __name__ == "__main__":
    main()
