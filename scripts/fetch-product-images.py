#!/usr/bin/env python3
"""Descarga las imágenes de data/product-image-sources.json, les quita el fondo (rembg)
y las guarda como PNG cuadrado transparente en public/images/products/<slug>.png.
Mismo tratamiento que scripts/process-excel-images.py."""
import json
import sys
from io import BytesIO
from pathlib import Path
from urllib.request import Request, urlopen

from PIL import Image
from rembg import new_session, remove

try:  # soporte AVIF en Pillow < 11.2
    import pillow_avif  # noqa: F401
except ImportError:
    pass

ROOT = Path(__file__).resolve().parents[1]
SOURCES = ROOT / "data" / "product-image-sources.json"
OUT_DIR = ROOT / "public" / "images" / "products"
REPORT = ROOT / "data" / "product-image-report.json"
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"


def fetch(url: str) -> bytes:
    req = Request(url, headers={"User-Agent": UA, "Accept": "image/avif,image/webp,image/png,image/*,*/*;q=0.8"})
    with urlopen(req, timeout=60) as resp:
        return resp.read()


def main() -> int:
    sources = json.loads(SOURCES.read_text(encoding="utf-8"))
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    session = new_session("isnet-general-use")
    report = {}
    for name, url in sources.items():
        dest = OUT_DIR / f"{name}.png"
        try:
            raw = Image.open(BytesIO(fetch(url))).convert("RGBA")
            out = remove(raw, session=session).convert("RGBA")
            bbox = out.getbbox()
            if bbox:
                out = out.crop(bbox)
            w, h = out.size
            scale = min(1.0, 1200 / max(w, h))
            if scale < 1:
                out = out.resize((int(w * scale), int(h * scale)), Image.Resampling.LANCZOS)
            side = max(out.size)
            canvas = Image.new("RGBA", (side, side), (0, 0, 0, 0))
            canvas.paste(out, ((side - out.size[0]) // 2, (side - out.size[1]) // 2), out)
            canvas.save(dest, "PNG", optimize=True)
            report[name] = {"ok": True, "size": list(canvas.size), "source": list(raw.size)}
            print(f"ok   {name} {raw.size} -> {canvas.size}")
        except Exception as e:  # noqa: BLE001
            report[name] = {"ok": False, "error": str(e)[:200]}
            print(f"FAIL {name}: {e}")
    REPORT.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    return 0


if __name__ == "__main__":
    sys.exit(main())
