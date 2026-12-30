#!/usr/bin/env python3
"""
Prepare all image assets for Harsh Upadhyay's Cinematic Portfolio:
1. Convert & optimize the 7 comic book panels to WebP (1280x720 max).
2. Chroma-key hero_harsh_green.jpg (#00FF00 background) with spill suppression
   and soft edge feathering -> public/assets/hero-harsh.webp (transparent PNG/WebP).
3. Cut out the glowing golden monitor screen rectangle from comic_monitor.jpg
   so the live Three.js 3D corridor plays directly behind the transparent screen,
   keeping Harsh's head, headphones, shoulders, and desk intact on top!
4. Copy & optimize existing portfolio images and generated project artwork.
"""

import os
import shutil
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter

BRAIN_DIR = Path(
    "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/2afe1087-b252-49bf-ba71-52039beb62ba"
)
REF_PUBLIC = Path("/home/antigravity/current-portfolio-ref/public")
OUT_DIR = Path("/home/antigravity/harsh-cinematic-portfolio/public/assets")
PROJ_OUT = OUT_DIR / "projects"

OUT_DIR.mkdir(parents=True, exist_ok=True)
PROJ_OUT.mkdir(parents=True, exist_ok=True)


def find_generated(prefix: str) -> Path:
    matches = sorted(BRAIN_DIR.glob(f"{prefix}_*.jpg"))
    if not matches:
        raise FileNotFoundError(f"Missing generated image for prefix: {prefix}")
    return matches[-1]


def save_webp(img: Image.Image, dest: Path, max_w: int = 1600, quality: int = 86):
    if img.width > max_w:
        ratio = max_w / img.width
        img = img.resize((max_w, int(img.height * ratio)), Image.Resampling.LANCZOS)
    img.save(dest, "WEBP", quality=quality, method=6)
    print(f"Saved {dest.name} ({img.width}x{img.height}, {dest.stat().st_size // 1024} KB)")


def chroma_key_hero(src: Path, dest_webp: Path, dest_png: Path):
    """High-quality green-screen removal with edge despill and feathering."""
    img = Image.open(src).convert("RGB")
    arr = np.asarray(img, dtype=np.float32) / 255.0
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]

    # Greenness score: how strongly green dominates max(r, b)
    max_rb = np.maximum(r, b)
    green_diff = g - max_rb

    # Strong chroma threshold tuned for studio #00FF00 backdrop
    # Pixels with green_diff > 0.24 are definitely background;
    # pixels with green_diff < 0.06 are definitely foreground.
    alpha = 1.0 - np.clip((green_diff - 0.05) / 0.22, 0.0, 1.0)

    # Also knock out bright pure-green fringe pixels
    pure_green = (g > 0.45) & (r < 0.35) & (b < 0.35)
    alpha[pure_green] = 0.0

    # Smooth slightly to remove jaggedness on hair edges
    alpha_img = Image.fromarray((alpha * 255).astype(np.uint8), mode="L")
    alpha_img = alpha_img.filter(ImageFilter.GaussianBlur(radius=0.6))
    alpha_smooth = np.asarray(alpha_img, dtype=np.float32) / 255.0

    # Despill green reflection on black bomber jacket shoulders, hair, and skin edges
    despill = np.clip((g - max_rb) * 1.15, 0.0, 1.0)
    # Apply subtle green clamp everywhere near edges / green tint
    spill_mask = np.clip((green_diff + 0.02) / 0.18, 0.0, 1.0)
    g_clean = g - despill * spill_mask * 0.92
    # Slightly darken dark hair/jacket rim where green bounced
    r_clean = r * (1.0 - 0.04 * spill_mask)
    b_clean = b * (1.0 - 0.02 * spill_mask)

    rgba = np.dstack([
        np.clip(r_clean * 255, 0, 255),
        np.clip(g_clean * 255, 0, 255),
        np.clip(b_clean * 255, 0, 255),
        np.clip(alpha_smooth * 255, 0, 255),
    ]).astype(np.uint8)

    out_img = Image.fromarray(rgba, mode="RGBA")

    # Crop horizontally tightly around the subject so CSS positioning is super clean
    bbox = out_img.getbbox()
    if bbox:
        # Keep top and bottom padding, crop excess empty green left/right
        x0, y0, x1, y1 = bbox
        pad_x = 16
        pad_y = 12
        crop_box = (
            max(0, x0 - pad_x),
            max(0, y0 - pad_y),
            min(out_img.width, x1 + pad_x),
            min(out_img.height, y1 + pad_y),
        )
        out_img = out_img.crop(crop_box)

    out_img.save(dest_png, "PNG", optimize=True)
    out_img.save(dest_webp, "WEBP", quality=90, method=6)
    print(f"Chroma-keyed hero cutout: {dest_webp.name} ({out_img.width}x{out_img.height}, {dest_webp.stat().st_size // 1024} KB)")


def punch_monitor_window(src: Path, dest_fg: Path, dest_full: Path):
    """
    Detect the bright golden-white blank monitor screen inside comic_monitor.jpg
    and make ONLY the glowing screen pixels transparent while keeping Harsh's
    head, white headphones, shoulders, bezel, and desk opaque on top!
    """
    img = Image.open(src).convert("RGB")
    save_webp(img, dest_full, max_w=1600, quality=88)

    arr = np.asarray(img, dtype=np.float32) / 255.0
    h, w, _ = arr.shape
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]

    # Luminance of screen (it's a huge bright warm-white rectangle)
    luma = 0.299 * r + 0.587 * g + 0.114 * b

    # Estimate exact inner bezel bounds by scanning the middle-top strip
    # Find bright horizontal span on row at ~22% height (clearly above head)
    row_top = luma[int(h * 0.22), :]
    bright_x = np.where(row_top > 0.78)[0]
    x_min = int(bright_x[0]) if len(bright_x) else int(w * 0.24)
    x_max = int(bright_x[-1]) if len(bright_x) else int(w * 0.76)

    # Find bright vertical span on col at ~28% width (left of head inside screen)
    col_left = luma[:, int(w * 0.28)]
    bright_y = np.where(col_left > 0.72)[0]
    y_min = int(bright_y[0]) if len(bright_y) else int(h * 0.13)
    y_max = int(bright_y[-1]) if len(bright_y) else int(h * 0.67)

    # Restrict strictly to interior of monitor bezel
    in_screen = np.zeros((h, w), dtype=bool)
    in_screen[y_min:y_max, x_min:x_max] = True

    # White headphones are bright too, so protect the central head/headphones silhouette!
    # Head/headphones live inside roughly x: [0.36..0.64], y: [0.22..0.72]
    # Use a flood-fill from two safe screen seeds (top-left and top-right inside screen)
    # stopping at dark ink outlines (headphones & hair have bold black ink borders!).
    from collections import deque

    # Barrier: dark ink outline or non-bright warm screen pixels
    # Monitor screen itself is very warm bright white (r > 0.80, g > 0.72, b > 0.50)
    is_screen_color = in_screen & (luma > 0.70) & (r > 0.75) & (g > 0.65) & (b > 0.42)

    visited = np.zeros((h, w), dtype=bool)
    q = deque()
    seeds = [
        (y_min + 20, x_min + 20),
        (y_min + 20, x_max - 20),
        (y_min + 10, w // 2),
        ((y_min + y_max) // 2, x_min + 20),
        ((y_min + y_max) // 2, x_max - 20),
    ]
    for sy, sx in seeds:
        if 0 <= sy < h and 0 <= sx < w and is_screen_color[sy, sx]:
            visited[sy, sx] = True
            q.append((sy, sx))

    while q:
        cy, cx = q.popleft()
        for ny, nx in ((cy - 1, cx), (cy + 1, cx), (cy, cx - 1), (cy, cx + 1)):
            if 0 <= ny < h and 0 <= nx < w and not visited[ny, nx] and is_screen_color[ny, nx]:
                visited[ny, nx] = True
                q.append((ny, nx))

    # Alpha: 0 inside flooded screen region, 255 everywhere else (Harsh, headphones, bezel, room)
    fg_alpha = (~visited).astype(np.float32) * 255.0
    alpha_img = Image.fromarray(fg_alpha.astype(np.uint8), mode="L").filter(
        ImageFilter.GaussianBlur(radius=1.0)
    )

    out_rgba = img.convert("RGBA")
    out_rgba.putalpha(alpha_img)

    # Save PNG for crisp alpha + store detected screen coordinates in metadata JSON
    out_rgba.save(dest_fg, "PNG", optimize=True)
    import json
    meta = {
        "width": w,
        "height": h,
        "screen": {
            "x": x_min / w,
            "y": y_min / h,
            "w": (x_max - x_min) / w,
            "h": (y_max - y_min) / h,
        },
    }
    (OUT_DIR / "monitor-meta.json").write_text(json.dumps(meta, indent=2))
    print(f"Punched monitor window: {meta['screen']} -> {dest_fg.name} ({dest_fg.stat().st_size // 1024} KB)")


def main():
    # 1. Comic panels
    comics = [
        ("comic_me", "comic-me.webp"),
        ("comic_eyes", "comic-eyes.webp"),
        ("comic_headphones", "comic-headphones.webp"),
        ("comic_hands", "comic-hands.webp"),
        ("comic_coffee", "comic-coffee.webp"),
        ("comic_cables", "comic-cables.webp"),
        ("comic_lastkey", "comic-lastkey.webp"),
    ]
    for prefix, fname in comics:
        save_webp(Image.open(find_generated(prefix)).convert("RGB"), OUT_DIR / fname, max_w=1600, quality=86)

    # 2. Monitor cutout foreground + full fallback
    punch_monitor_window(
        find_generated("comic_monitor"),
        OUT_DIR / "comic-monitor-fg.png",
        OUT_DIR / "comic-monitor-full.webp",
    )

    # 3. Hero green-screen cutout
    chroma_key_hero(
        find_generated("hero_harsh_green"),
        OUT_DIR / "hero-harsh.webp",
        OUT_DIR / "hero-harsh.png",
    )

    # 4. Copy existing profile portrait
    if (REF_PUBLIC / "profile.webp").exists():
        shutil.copy2(REF_PUBLIC / "profile.webp", OUT_DIR / "profile.webp")
        print("Copied profile.webp")

    # 5. Project artwork
    generated_projects = [
        ("proj_chhath", "chhath-geet.webp"),
        ("proj_nostalgic", "nostalgic.webp"),
        ("proj_pdf", "pdf-unlocker.webp"),
    ]
    for prefix, fname in generated_projects:
        save_webp(Image.open(find_generated(prefix)).convert("RGB"), PROJ_OUT / fname, max_w=1280, quality=85)

    existing_projects = [
        ("cinveood.webp", "cinevood.webp"),
        ("tarazu.webp", "tarazu.webp"),
        ("climatek.webp", "climatek.webp"),
    ]
    for src_name, dst_name in existing_projects:
        src = REF_PUBLIC / "projects" / src_name
        if src.exists():
            shutil.copy2(src, PROJ_OUT / dst_name)
            print(f"Copied {dst_name}")

    print("Asset prep complete!")


if __name__ == "__main__":
    main()
