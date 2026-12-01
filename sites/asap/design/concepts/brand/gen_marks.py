"""Generates the three ASAP logo directions as SVG (symbol, symbol on dark, app icon, lockup)."""
import pathlib, sys
out = pathlib.Path(sys.argv[1])
INK, PORC, COB, COB_D, GRAPH = "#1D2126", "#F2F3EF", "#2340C8", "#8EA2FF", "#15181C"

def through(ink, acc):
    return (f'<path fill="{ink}" d="M21 104 L50 16 H70 L99 104 H80.5 L60 41.5 L39.5 104 Z"/>'
            f'<rect fill="{acc}" x="10" y="66" width="100" height="14" rx="7"/>'
            f'<circle fill="{acc}" cx="10" cy="73" r="9.5"/><circle fill="{acc}" cx="110" cy="73" r="9.5"/>')

def converge(ink, acc):
    s = f'fill="none" stroke="{ink}" stroke-width="13" stroke-linecap="round"'
    return (f'<path {s} d="M14 28 C 42 28, 46 60, 70 60"/><path {s} d="M14 60 H70"/>'
            f'<path {s} d="M14 92 C 42 92, 46 60, 70 60"/>'
            f'<path fill="none" stroke="{acc}" stroke-width="22" stroke-linecap="round" d="M70 60 H104"/>')

def ringa(ink, acc):
    return (f'<circle cx="50" cy="68" r="29" fill="none" stroke="{ink}" stroke-width="16"/>'
            f'<rect fill="{ink}" x="79" y="39" width="16" height="66" rx="8"/>'
            f'<circle fill="{acc}" cx="87" cy="19" r="10"/>')

MARKS = {"through-line": through, "converge": converge, "ring-a": ringa}
for name, fn in MARKS.items():
    (out / f"{name}.svg").write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">{fn(INK, COB)}</svg>')
    (out / f"{name}-dark.svg").write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">{fn("#ECEEEA", COB_D)}</svg>')
    (out / f"{name}-mono.svg").write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">{fn("currentColor", "currentColor")}</svg>')
    (out / f"{name}-icon.svg").write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" rx="27" fill="{GRAPH}"/>'
        f'<g transform="translate(60 60) scale(0.62) translate(-60 -60)">{fn(PORC, COB_D)}</g></svg>')
    print("wrote", name)
