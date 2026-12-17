# Run from a folder holding fonts/Montserrat-700.ttf and fonts/Saira-700.ttf (Google Fonts, OFL); writes logo13.svg -> public/images/summit-2027/logo-13th-summit.svg
# 13th summit logo in the layout of NATHEALTH's 12th summit logo ("12th NATHEALTH / ANNUAL / AROGYA BHARAT / SUMMIT 2026" + tree).
# The official NATHEALTH logo is embedded untouched; all other lettering is outlined (no font needed to view it).
# The tree is our redrawing in the spirit of the original emblem; NATHEALTH's own artwork should replace it.
# usage: python3 gen13.py [dark]   -> logo13.svg / logo13-light.svg
import base64, math, sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

DARK = "dark" in sys.argv
PLUM, ORANGE, GREEN, PURPLE = ("#8E2F7E", "#E07A2E", "#3E8E4C", "#4E3A78") if not DARK else ("#E7A6DA", "#F6A25E", "#7FD08C", "#C9B8F2")
TRUNK, RULE = ("#4B2468", "#C9C9D2") if not DARK else ("#C9B8F2", "rgba(255,255,255,.35)")
LOGO = "/Users/inderjeet/Desktop/annual_summit/nathealth/public/images/nathealth-logo.webp"
B64 = base64.b64encode(open(LOGO, "rb").read()).decode()
F = {}
def font(n):
    if n not in F: F[n] = TTFont(f"fonts/{n}.ttf")
    return F[n]
fmt = lambda v: f"{v:.1f}".rstrip("0").rstrip(".")

def text(s, n, cap, x, base, fill, track=0, fit=None):
    """Outlined text with cap height `cap`, left ink edge at x, on baseline `base`. Returns (svg, right edge)."""
    f = font(n); gs = f.getGlyphSet(); cm = f.getBestCmap()
    b = BoundsPen(gs); gs[cm[ord("H")]].draw(b); k = cap / b.bounds[3]
    def run(tr, draw):
        cx = 0; lo = None; hi = 0; pen = SVGPathPen(gs, ntos=fmt)
        for ch in s:
            g = gs[cm[ord(ch)]]; bb = BoundsPen(gs); g.draw(bb)
            if bb.bounds:
                if lo is None: lo = bb.bounds[0] * k
                if draw: g.draw(TransformPen(pen, (k, 0, 0, -k, x - lo + cx, base)))
                hi = cx + bb.bounds[2] * k - lo
            cx += g.width * k + tr
        return pen.getCommands(), hi
    if fit: _, w = run(0, False); track = (fit - w) / (len(s) - 1)
    d, w = run(track, True)
    return f'<path fill="{fill}" d="{d}"/>', x + w

def arc_text(s, n, cap, cx, cy, r, a0, a1, fill):
    """Text along a circle (centre cx,cy, radius r to the baseline), running clockwise from angle a0 to a1 (degrees, 0 = right, -90 = top)."""
    f = font(n); gs = f.getGlyphSet(); cm = f.getBestCmap()
    b = BoundsPen(gs); gs[cm[ord("H")]].draw(b); k = cap / b.bounds[3]
    widths = [gs[cm[ord(c)]].width * k for c in s]
    span = math.radians(a1 - a0) * r; track = (span - sum(widths)) / (len(s) - 1)
    pen = SVGPathPen(gs, ntos=fmt); pos = 0
    for c, w in zip(s, widths):
        mid = pos + w / 2; th = math.radians(a0) + mid / r  # angle of the glyph centre
        ux, uy = math.cos(th), math.sin(th)                  # outward normal
        tx, ty = -uy, ux                                     # tangent, clockwise
        ox, oy = cx + r * ux, cy + r * uy                    # baseline point
        # glyph x along the tangent (centred), glyph y outward from the circle
        m = (k * tx, k * ty, k * ux, k * uy, ox - tx * w / 2, oy - ty * w / 2)  # glyph "up" = away from the centre
        gs[cm[ord(c)]].draw(TransformPen(pen, m))
        pos += w + track
    return f'<path fill="{fill}" d="{pen.getCommands()}"/>'

def tree(cx, base):
    """A hand rising from water; its fingers reach up into a round crown of many-coloured leaves (drawn behind the hand)."""
    import random; rnd = random.Random(7)
    out = []
    cols = ["#E53935", "#F57C00", "#FBC02D", "#7CB342", "#2E9D5B", "#00897B", "#1E88E5", "#3949AB", "#8E24AA", "#D81B60"]
    cy, R = base - 205, 86             # crown centre and radius
    px, py = cx, base - 118            # palm centre
    # crown: leaves on a sunflower spiral, each pointing away from the centre, kept above the palm
    golden = math.pi * (3 - math.sqrt(5)); prev = None; n = 0
    for k in range(90):
        rr = R * math.sqrt((k + .5) / 90); a = k * golden
        x, y = cx + rr * math.cos(a), cy + rr * math.sin(a) * .92
        if y > py - 34: continue
        c = rnd.choice([c for c in cols if c != prev]); prev = c
        L, W = rnd.uniform(24, 29), rnd.uniform(13, 15)
        rot = math.degrees(a) + 90 if rr > 8 else rnd.uniform(0, 360)
        out.append(f'<path fill="{c}" transform="translate({x:.1f} {y:.1f}) rotate({rot + rnd.uniform(-18, 18):.1f})" d="M0 {L/2:.1f}C{W/2:.1f} {L/5:.1f} {W/2:.1f} {-L/4:.1f} 0 {-L/2:.1f}C{-W/2:.1f} {-L/4:.1f} {-W/2:.1f} {L/5:.1f} 0 {L/2:.1f}Z"/>')
        n += 1
    # hand: forearm flaring at the water, palm, and five tapered fingers that start inside the palm, so nothing floats loose
    out.append(f'<path fill="{TRUNK}" d="M{cx-21} {base-26} C{cx-14} {base-50} {cx-15} {py+40} {px-24} {py+8} L{px+24} {py+8} C{cx+15} {py+40} {cx+14} {base-50} {cx+21} {base-26} Z"/>')
    out.append(f'<ellipse fill="{TRUNK}" cx="{px}" cy="{py}" rx="27" ry="25"/>')
    for ang, ln, w0 in [(-64, 58, 15), (-30, 92, 14), (-6, 104, 14), (17, 94, 13.5), (41, 74, 12.5)]:
        t = math.radians(ang); dx, dy = math.sin(t), -math.cos(t); nx, ny = -dy, dx
        sx, sy = px + dx * 4, py + dy * 4 + (12 if ang < -50 else 0)   # the thumb starts lower on the palm
        ex, ey = sx + dx * ln, sy + dy * ln; w1 = w0 * .62
        out.append(f'<path fill="{TRUNK}" d="M{sx+nx*w0/2:.1f} {sy+ny*w0/2:.1f} L{ex+nx*w1/2:.1f} {ey+ny*w1/2:.1f} A{w1/2:.1f} {w1/2:.1f} 0 0 0 {ex-nx*w1/2:.1f} {ey-ny*w1/2:.1f} L{sx-nx*w0/2:.1f} {sy-ny*w0/2:.1f} Z"/>')
    # water
    out.append(f'<path fill="none" stroke="#1E88E5" stroke-width="7" stroke-linecap="round" d="M{cx-92} {base-20} C{cx-62} {base-38} {cx-30} {base-4} {cx} {base-20} S{cx+62} {base-36} {cx+92} {base-20}"/>')
    out.append(f'<path fill="none" stroke="#64B5F6" stroke-width="5" stroke-linecap="round" d="M{cx-76} {base-2} C{cx-46} {base-20} {cx-16} {base+12} {cx+14} {base-4} S{cx+66} {base-18} {cx+84} {base-4}"/>')
    out.append(arc_text("COLLABORATION. INTEGRATION. REIMAGINATION.", "Montserrat-700", 9.5, cx, cy, R + 16, 146, 338, GREEN))
    return out

b = []
# line 1: "13th" + the official logo, wordmark letters the same height as "13"
T, CAP = 40, 84
p, r = text("13", "Montserrat-700", CAP, 0, T + CAP, PLUM); b.append(p)
p, r2 = text("th", "Montserrat-700", 34, r + 6, T + 34, PLUM); b.append(p)
lx = r2 + 30 - 12; b.append(f'<image x="{lx:.1f}" y="{T-37}" width="830" height="190" href="data:image/png;base64,"/>' if False else f'<image x="{lx:.1f}" y="{T-37}" width="830" height="190" href="data:image/webp;base64,{B64}"/>')
logo_right = lx + 819
# lines 2-4, as in the 12th logo
y2 = T + 190 + 36
p, ra = text("ANNUAL", "Saira-700", 60, 4, y2 + 60, PLUM); b.append(p)
p, rb = text("AROGYA", "Saira-700", 62, 4, y2 + 60 + 40 + 62, ORANGE); b.append(p)
p, rc = text("BHARAT", "Saira-700", 62, rb + 26, y2 + 60 + 40 + 62, GREEN); b.append(p)
base4 = y2 + 60 + 40 + 62 + 40 + 66
p, rd = text("SUMMIT 2027", "Saira-700", 66, 4, base4, PURPLE); b.append(p)
b += tree(logo_right - 106, base4 + 8)
b.append(f'<rect x="0" y="{base4 + 34}" width="{logo_right:.0f}" height="3" fill="{RULE}"/>')
W, H = logo_right + 4, base4 + 40
name = "logo13" + ("-light" if DARK else "")
title = "13th NATHEALTH Annual Arogya Bharat Summit 2027"
open(name + ".svg", "w").write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 0 {W+6:.0f} {H:.0f}" width="{W+6:.0f}" height="{H:.0f}" role="img" aria-label="{title}"><title>{title}</title>{"".join(b)}</svg>')
print(name, round(W), round(H), "text right", round(rc), "logo right", round(logo_right))
