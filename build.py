"""Tek sayfalık demo derleyicisi: src/ → dist/index.html (+ images/)."""
import pathlib, json, shutil
from PIL import Image
root = pathlib.Path(__file__).parent
src = root / "src"
imgdir = root / "images" / "bysmell"
dims = {}
for f in sorted(imgdir.glob("*.webp")):
    w, h = Image.open(f).size
    dims[f.stem] = [w, h, 1 if (imgdir / "sm" / f.name).exists() else 0]
css = (src/"styles.css").read_text()
js = "\n".join((src/f).read_text() for f in ["data.js","images.js","core.js","shop.js","modules.js","experience.js","admin.js","boot.js"])
html = (src/"index.template.html").read_text().replace("/*CSS*/", css).replace("/*IMG*/", "window.__IMG_DIM=" + json.dumps(dims, separators=(",",":")) + ";").replace("/*JS*/", js)
out = root
(out/"index.html").write_text(html)


print(len(html)//1024, "KB html,", len(dims), "görsel")
