#!/usr/bin/env python3
"""Optimize Digesh source imagery into web-ready WebP + JPEG variants.

Reads the original ChatGPT/logo assets from the project root and writes
clean, semantically-named, size-bounded WebP (primary) and JPEG (fallback)
files into website/assets/img/. Logos keep transparency (PNG + SVG).

Run from the project root:
    python3 website/src/optimize_assets.py
"""
from __future__ import annotations

import shutil
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[2]          # project root (…/Digesh)
SRC_PRODUCTS = ROOT / "Products"
SRC_HERO = ROOT / "Hero"
OUT = ROOT / "website" / "assets" / "img"
OUT_VIDEO = ROOT / "website" / "assets" / "video"

JPEG_Q = 82
WEBP_Q = 80

# (source path, output relative path without extension, max long edge)
PHOTO_JOBS: list[tuple[Path, str, int]] = [
    # ---- Hero / texture macros (dark, premium) ----
    (SRC_HERO / "ChatGPT Image 13 Haz 2026 16_58_07.png", "texture/denim-weave-macro", 1920),
    (SRC_HERO / "ChatGPT Image 13 Haz 2026 16_54_24 (1).png", "texture/monogram-twill", 1600),
    (SRC_HERO / "ChatGPT Image 13 Haz 2026 16_52_40 (1).png", "texture/denim-pocket-detail", 1600),
    (SRC_HERO / "ChatGPT Image 13 Haz 2026 16_52_40 (2).png", "texture/denim-pocket-detail-2", 1600),
    (SRC_HERO / "ChatGPT Image 13 Haz 2026 16_54_24 (2).png", "texture/monogram-twill-2", 1600),
    (ROOT / "ChatGPT Image 13 Haz 2026 16_40_00.png", "texture/monogram-indigo", 1600),
    # ---- Studio jeans (clean grey seamless) ----
    (SRC_HERO / "ChatGPT Image 13 Haz 2026 16_50_14 (1).png", "collections/denim-studio-1", 1400),
    (SRC_HERO / "ChatGPT Image 13 Haz 2026 16_50_14 (2).png", "collections/denim-studio-2", 1400),

    # ---- Denim ----
    (SRC_PRODUCTS / "ChatGPT Image 13 Haz 2026 16_04_00 (1).png", "collections/denim-selvedge-stack", 1400),
    (SRC_PRODUCTS / "ChatGPT Image 13 Haz 2026 16_04_00 (2).png", "products/denim-on-model-back", 1100),
    (SRC_PRODUCTS / "ChatGPT Image 13 Haz 2026 16_18_17.png", "products/denim-back-detail", 1100),

    # ---- Heritage / Ceremonial ----
    (SRC_PRODUCTS / "ChatGPT Image 13 Haz 2026 16_10_20 (4).png", "collections/heritage-ceremonial-mannequin", 1400),
    (SRC_PRODUCTS / "ChatGPT Image 13 Haz 2026 16_01_23 (1).png", "products/heritage-ceremonial-model", 1100),
    (SRC_PRODUCTS / "ChatGPT Image 13 Haz 2026 16_01_23 (2).png", "products/heritage-gold-embroidery", 1100),
    (SRC_PRODUCTS / "ChatGPT Image 13 Haz 2026 16_10_19 (2).png", "products/heritage-field-jacket-navy", 1100),
    (SRC_PRODUCTS / "ChatGPT Image 13 Haz 2026 16_05_43.png", "products/heritage-flatlay", 1200),

    # ---- Field / Tactical ----
    (SRC_PRODUCTS / "ChatGPT Image 13 Haz 2026 16_15_12.png", "collections/field-camo-shirt-model", 1400),
    (SRC_PRODUCTS / "ChatGPT Image 13 Haz 2026 16_17_05.png", "products/field-camo-jacket-model", 1100),
    (SRC_PRODUCTS / "ChatGPT Image 13 Haz 2026 16_12_44 (1).png", "products/field-digital-camo-set", 1100),
    (SRC_PRODUCTS / "ChatGPT Image 13 Haz 2026 16_12_46 (2).png", "products/field-digital-camo-detail", 1100),
    (SRC_PRODUCTS / "ChatGPT Image 13 Haz 2026 16_08_36.png", "products/field-cap-and-sleeve", 1100),

    # ---- Essentials / Knitwear ----
    (SRC_PRODUCTS / "ChatGPT Image 13 Haz 2026 16_10_19 (1).png", "collections/essentials-hoodie-navy", 1400),
    (SRC_PRODUCTS / "ChatGPT Image 13 Haz 2026 16_10_20 (3).png", "products/essentials-tee-navy", 1100),

    # ---- Technology / Innovation ----
    (SRC_PRODUCTS / "ChatGPT Image 13 Haz 2026 16_10_20 (5).png", "products/tech-uav-monogram", 1200),
]


def process_photo(src: Path, rel_out: str, max_edge: int) -> None:
    if not src.exists():
        print(f"  ! MISSING  {src.name}")
        return
    img = Image.open(src)
    img = ImageOps.exif_transpose(img)
    if img.mode in ("RGBA", "P", "LA"):
        bg = Image.new("RGB", img.size, (12, 18, 38))  # navy matte for any transparency
        img = img.convert("RGBA")
        bg.paste(img, mask=img.split()[-1])
        img = bg
    else:
        img = img.convert("RGB")

    w, h = img.size
    scale = min(1.0, max_edge / max(w, h))
    if scale < 1.0:
        img = img.resize((round(w * scale), round(h * scale)), Image.LANCZOS)

    dst = OUT / rel_out
    dst.parent.mkdir(parents=True, exist_ok=True)
    img.save(dst.with_suffix(".jpg"), "JPEG", quality=JPEG_Q, optimize=True, progressive=True)
    img.save(dst.with_suffix(".webp"), "WEBP", quality=WEBP_Q, method=6)
    jpg_kb = dst.with_suffix(".jpg").stat().st_size // 1024
    webp_kb = dst.with_suffix(".webp").stat().st_size // 1024
    print(f"  ok  {rel_out:<44} {img.size[0]}x{img.size[1]}  jpg {jpg_kb}KB / webp {webp_kb}KB")


def process_logo(src: Path, rel_out: str, max_edge: int) -> None:
    if not src.exists():
        print(f"  ! MISSING  {src.name}")
        return
    img = Image.open(src).convert("RGBA")
    img = ImageOps.exif_transpose(img)
    w, h = img.size
    scale = min(1.0, max_edge / max(w, h))
    if scale < 1.0:
        img = img.resize((round(w * scale), round(h * scale)), Image.LANCZOS)
    dst = OUT / rel_out
    dst.parent.mkdir(parents=True, exist_ok=True)
    img.save(dst.with_suffix(".png"), "PNG", optimize=True)
    img.save(dst.with_suffix(".webp"), "WEBP", quality=92, method=6)
    print(f"  ok  {rel_out:<44} {img.size[0]}x{img.size[1]} (logo)")


def make_favicons(monogram_src: Path) -> None:
    """Generate favicon PNGs + ICO from the D monogram on a navy tile."""
    if not monogram_src.exists():
        return
    base = Image.open(monogram_src).convert("RGBA")
    for size, name in [(32, "favicon-32.png"), (180, "apple-touch-icon.png"), (512, "icon-512.png")]:
        tile = Image.new("RGBA", (size, size), (14, 29, 70, 255))  # navy
        pad = int(size * 0.16)
        inner = size - pad * 2
        m = base.resize((inner, inner), Image.LANCZOS)
        tile.paste(m, (pad, pad), m)
        tile.convert("RGB").save(OUT / "brand" / name)
    # multi-res ICO
    ico = Image.open(monogram_src).convert("RGBA")
    tile = Image.new("RGBA", ico.size, (14, 29, 70, 255))
    tile.paste(ico, (0, 0), ico)
    tile.convert("RGB").save(OUT / "brand" / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
    print("  ok  favicons (32 / apple-touch / 512 / ico)")


def main() -> None:
    print("Processing photographs …")
    for src, rel, edge in PHOTO_JOBS:
        process_photo(src, rel, edge)

    print("Processing logos …")
    process_logo(ROOT / "Digesh_Logo.png", "brand/digesh-wordmark", 1200)
    process_logo(ROOT / "Digesh_D_Logo.png", "brand/digesh-monogram", 600)

    svg_src = ROOT / "D_monogram_vector_transparent.svg"
    if svg_src.exists():
        shutil.copy2(svg_src, OUT / "brand" / "digesh-monogram.svg")
        print("  ok  brand/digesh-monogram.svg (vector)")

    print("Generating favicons …")
    make_favicons(ROOT / "Digesh_D_Logo.png")

    print("Copying hero video …")
    video_src = SRC_HERO / "Hero_Video.mp4"
    if video_src.exists():
        OUT_VIDEO.mkdir(parents=True, exist_ok=True)
        shutil.copy2(video_src, OUT_VIDEO / "hero.mp4")
        mb = (OUT_VIDEO / "hero.mp4").stat().st_size / 1_048_576
        print(f"  ok  video/hero.mp4 ({mb:.1f} MB)")

    print("Done.")


if __name__ == "__main__":
    main()
