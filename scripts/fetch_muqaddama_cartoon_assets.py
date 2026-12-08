#!/usr/bin/env python3
"""Download the Muqaddama word-card pictograms from OpenMoji Color.

Each vocabulary entry gets its own PNG file. Repeated pictograms are stored at
each requested word path so the app can address assets by scene + word slug.
"""
from __future__ import annotations

import json
import re
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / "docs" / "MUQADDAMA_ILLUSTRATION_MANIFEST.json"
OUTPUT_ROOT = ROOT / "public"
BASE_URL = "https://raw.githubusercontent.com/hfg-gmuend/openmoji/master/color/618x618/"
USER_AGENT = "SarfMastery-Muqaddama-AssetBuilder/1.0"


def emoji_codepoints(value: str) -> str:
    return "-".join(
        f"{ord(char):X}" for char in value
        if ord(char) not in (0xFE0E, 0xFE0F)
    )


def safe_slug(value: str) -> str:
    value = value.lower().replace("ḥ", "h").replace("ṣ", "s").replace("ṭ", "t")
    value = value.replace("ḍ", "d").replace("ẓ", "z")
    value = re.sub(r"[ʿʾ]", "", value)
    return re.sub(r"^-|-$", "", re.sub(r"[^a-z0-9]+", "-", value)) or "word"


def fetch_png(code: str) -> bytes:
    request = urllib.request.Request(
        BASE_URL + code + ".png",
        headers={"User-Agent": USER_AGENT},
    )
    with urllib.request.urlopen(request, timeout=30) as response:
        data = response.read()
    if not data.startswith(b"\x89PNG\r\n\x1a\n"):
        raise ValueError(f"{code}: response is not a PNG")
    return data


def main() -> int:
    manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
    downloaded: dict[str, bytes] = {}
    written = 0
    missing: list[str] = []
    for theme in manifest["themes"]:
        for item in theme["existingItems"]:
            code = emoji_codepoints(item["emoji"])
            try:
                if code not in downloaded:
                    downloaded[code] = fetch_png(code)
                    time.sleep(0.08)
                relative = item["image"].lstrip("/")
                target = OUTPUT_ROOT / relative
                target.parent.mkdir(parents=True, exist_ok=True)
                target.write_bytes(downloaded[code])
                written += 1
            except (urllib.error.URLError, TimeoutError, ValueError) as exc:
                missing.append(f'{theme["id"]}/{safe_slug(item["transliteration"])} ({code}): {exc}')
    report = OUTPUT_ROOT / "images/muqaddama/illustrations/DOWNLOAD_REPORT.md"
    report.parent.mkdir(parents=True, exist_ok=True)
    report.write_text(
        "# Muqaddama cartoon asset download report\n\n"
        f"- Vocabulary items: {sum(len(t['existingItems']) for t in manifest['themes'])}\n"
        f"- PNG files written: {written}\n"
        f"- Unique OpenMoji pictograms downloaded: {len(downloaded)}\n"
        f"- Missing assets: {len(missing)}\n\n"
        + ("## Missing\n\n" + "\n".join(f"- {entry}" for entry in missing) + "\n" if missing else "All manifest entries received a PNG asset.\n"),
        encoding="utf-8",
    )
    print(f"Wrote {written} PNG files; {len(missing)} missing.")
    if missing:
        print("\n".join(missing), file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
