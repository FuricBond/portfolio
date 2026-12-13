"""Make the dot-portrait source: remove the photo's background, crop head + shoulders, save a small PNG.

Usage: python scripts/make-portrait.py assets/photo.webp public/portrait/cutout.png
"""

import io
import sys
from pathlib import Path

from PIL import Image
from rembg import new_session, remove

SIZE = 240
MAX_BYTES = 60 * 1024


def main(src: str, dst: str) -> None:
    photo = Image.open(src).convert("RGBA")
    cut = remove(photo, session=new_session("u2net_human_seg"))

    # Square crop around the person: their full width, starting just above the hair.
    left, top, right, bottom = cut.getchannel("A").point(lambda a: 255 if a > 16 else 0).getbbox()
    w, h = cut.size
    side = min(max(right - left, bottom - top), w, h)
    cx = (left + right) // 2
    x0 = max(0, min(w - side, cx - side // 2))
    y0 = max(0, min(h - side, top - int(0.03 * h)))
    square = cut.crop((x0, y0, x0 + side, y0 + side)).resize((SIZE, SIZE), Image.LANCZOS)

    buf = io.BytesIO()
    square.save(buf, format="PNG", optimize=True)
    data = buf.getvalue()
    if len(data) > MAX_BYTES:
        sys.exit(f"cut-out is {len(data)} bytes, over the {MAX_BYTES}-byte budget")

    out = Path(dst)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_bytes(data)
    print(f"wrote {out} ({len(data)} bytes, {SIZE}x{SIZE})")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit("usage: make-portrait.py <in> <out>")
    main(sys.argv[1], sys.argv[2])
