"""Inline the diorama SVGs into the tile templates -> concepts/<id>.html (offline, no scripts)."""
import pathlib, re, sys
root = pathlib.Path(sys.argv[1])
names = {"a": "a-plan", "b": "b-night-shift", "c": "c-companion"}
for k, n in names.items():
    t = (root / "src" / f"tile-{k}.html").read_text()
    t = re.sub(r"<!--ISO:(\w)-->", lambda m: (root / "img" / f"iso-{m.group(1)}.svg").read_text(), t)
    (root / f"{n}.html").write_text(t)
    print("built", n)
