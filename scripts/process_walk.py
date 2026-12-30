#!/usr/bin/env python3
"""
Optional upgrade script: if you generate a 6-second green-screen walk.mp4
using Google Flow (Veo) from the Cinematic Portfolio guide, drop it at:
    public/video/walk.mp4
and run:
    python3 scripts/process_walk.py

It uses ffmpeg to chroma-key the green background, smooth-upsample to 60 fps,
and output a side-by-side color + alpha-matte WebM/MP4 ready for Three.js!
"""

import subprocess
import sys
from pathlib import Path

SRC = Path("public/video/walk.mp4")
OUT = Path("public/video/walk-keyed.webm")

if not SRC.exists():
    print(f"Place your Google Flow green-screen walk video at {SRC} first.")
    sys.exit(1)

cmd = [
    "ffmpeg", "-y", "-i", str(SRC),
    "-vf", "fps=60,colorkey=0x00FF00:0.28:0.10,despill=green,format=yuva420p",
    "-c:v", "libvpx-vp9", "-pix_fmt", "yuva420p", "-b:v", "2M", "-an",
    str(OUT),
]
print("Running:", " ".join(cmd))
subprocess.check_call(cmd)
print(f"Done! Created transparent 60fps walk video at {OUT}")
