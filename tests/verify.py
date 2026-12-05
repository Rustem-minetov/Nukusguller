"""Lightweight static and syntax checks for Nukus Guller Mini App and bot."""
import py_compile
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def check_frontend() -> None:
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    js = (ROOT / "app.js").read_text(encoding="utf-8")
    css = (ROOT / "styles.css").read_text(encoding="utf-8")

    symbols = set(re.findall(r'<symbol id="([^"]+)"', html))
    js_refs = {f"i-{m}" for m in re.findall(r"svg\('([^']+)'\)", js)}
    html_refs = set(re.findall(r'href="#([^"]+)"', html))
    missing_svg = sorted((js_refs | html_refs) - symbols)
    assert not missing_svg, f"Missing SVG symbols: {missing_svg}"

    imgs = re.findall(r"image:\s*'([^']+)'", js)
    missing_imgs = [img for img in imgs if not (ROOT / "assets" / img).is_file()]
    assert not missing_imgs, f"Missing asset images: {missing_imgs}"

    assert css.count("{") == css.count("}"), "Unbalanced CSS braces"


def check_bot() -> None:
    py_compile.compile(str(ROOT / "bot" / "bot.py"), doraise=True)
    py_compile.compile(str(ROOT / "bot" / "web_server.py"), doraise=True)


def main() -> None:
    check_frontend()
    check_bot()
    print("All Nukus Guller checks passed.")


if __name__ == "__main__":
    try:
        main()
    except AssertionError as exc:
        print(f"Check failed: {exc}", file=sys.stderr)
        sys.exit(1)
