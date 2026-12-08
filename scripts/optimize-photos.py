#!/usr/bin/env python3
"""Regenerate Photos display images; keep the original JPEGs untouched.

Requires ImageMagick 7 (`magick` on PATH). Run from any directory:
    python3 scripts/optimize-photos.py

WebP candidates cover ordinary and high-density displays. Progressive JPEGs
provide a responsive fallback. Update _pages/photo.md if changing the widths.
"""

from pathlib import Path
import shutil
import subprocess


ROOT = Path(__file__).resolve().parents[1]
PHOTOS = (
    ("prml_lab_2024", (640, 960, 1280, 1707), (640, 1280)),
    ("prml_lab", (640, 960, 1280, 1620), (640, 1280)),
    ("hokudai_winter1", (640, 960, 1280), (640, 960)),
    ("hokudai_winter2", (640, 960, 1280), (640, 960)),
    ("sapporo", (640, 960, 1280), (640, 960)),
    ("hokudai_summer", (640, 960, 1280), (640, 960)),
)


def main():
    if not shutil.which("magick"):
        raise SystemExit("ImageMagick 7 is required: install it to provide magick.")
    output = ROOT / "images" / "photos"
    output.mkdir(parents=True, exist_ok=True)
    for stem, webp_widths, jpeg_widths in PHOTOS:
        original = ROOT / "images" / f"{stem}.jpg"
        for extension, widths in (("webp", webp_widths), ("jpg", jpeg_widths)):
            for width in widths:
                destination = output / f"{stem}-{width}.{extension}"
                command = [
                    "magick", str(original), "-auto-orient", "-resize",
                    f"{width}x>", "-strip", "-quality", "82",
                ]
                if extension == "webp":
                    command += ["-define", "webp:method=6"]
                else:
                    command += ["-sampling-factor", "4:2:0", "-interlace", "Plane"]
                subprocess.run(command + [str(destination)], check=True)
                print(f"{destination.relative_to(ROOT)}: {destination.stat().st_size:,} bytes", flush=True)


if __name__ == "__main__":
    main()
