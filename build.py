import pathlib
src = pathlib.Path(__file__).parent / "src"
css = (src/"styles.css").read_text()
js = "\n".join((src/f).read_text() for f in ["data.js","images.js","core.js","shop.js","admin.js","boot.js"])
html = (src/"index.template.html").read_text().replace("/*CSS*/", css).replace("/*JS*/", js)
out = pathlib.Path(__file__).parent
(out/"index.html").write_text(html)
print(len(html)//1024, "KB")
