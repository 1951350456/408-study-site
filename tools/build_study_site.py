from __future__ import annotations

from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
APP = ROOT / "study-app"
OUT = ROOT / "output" / "408学习网站.html"


def main() -> None:
    css = (APP / "src" / "styles.css").read_text(encoding="utf-8")
    js = (APP / "src" / "app.js").read_text(encoding="utf-8")
    html = f"""<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>408学习网站</title>
  <style>
{css}
  </style>
</head>
<body>
  <div id="app"></div>
  <script>
{js}
  </script>
</body>
</html>
"""
    OUT.parent.mkdir(exist_ok=True)
    OUT.write_text(html, encoding="utf-8")
    print(OUT)


if __name__ == "__main__":
    main()
