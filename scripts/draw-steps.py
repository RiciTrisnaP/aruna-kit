"""
Draws the six "Cara pakai" illustrations (public/cara-pakai/1.svg ... 6.svg): soft flat pictures of the
real Aruna v1.4 device (pink capsule body, result panel, vial on the port), the kit card, the swab and a
phone, held by simple hands. Run: python3 scripts/draw-steps.py
"""
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "public" / "cara-pakai"
W, H = 480, 360

NAVY, PINK, MIST = "#1c2a6e", "#e0458a", "#6b7194"
SKIN, SKIN_D, SKIN_L = "#f6c8b0", "#e3a688", "#fbdccb"
SLEEVE, SLEEVE_D = "#cfc6f2", "#b5a9e6"
GREEN, AMBER = "#3fd27a", "#ff9a2e"

DEFS = """
<defs>
  <linearGradient id="g-top" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdeef4"/><stop offset="1" stop-color="#f9dbe8"/></linearGradient>
  <linearGradient id="g-upper" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f7d2e2"/><stop offset=".55" stop-color="#fbe2ec"/><stop offset="1" stop-color="#f1c2d6"/></linearGradient>
  <linearGradient id="g-lower" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#eaa8c4"/><stop offset=".55" stop-color="#f3bfd5"/><stop offset="1" stop-color="#e49cbb"/></linearGradient>
  <linearGradient id="g-glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#dfe9f8" stop-opacity=".95"/><stop offset=".35" stop-color="#ffffff" stop-opacity=".9"/><stop offset="1" stop-color="#cfdcf2" stop-opacity=".95"/></linearGradient>
  <linearGradient id="g-cap" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ec93b8"/><stop offset=".45" stop-color="#f7b9d3"/><stop offset="1" stop-color="#e486ad"/></linearGradient>
  <linearGradient id="g-phone" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a3780"/><stop offset="1" stop-color="#151f57"/></linearGradient>
  <linearGradient id="g-ribbon" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f7b6d2" stop-opacity="0"/><stop offset=".4" stop-color="#f39ac2" stop-opacity=".55"/><stop offset="1" stop-color="#c9d6fb" stop-opacity=".5"/></linearGradient>
  <radialGradient id="g-glow-green"><stop offset="0" stop-color="#7dffb0"/><stop offset=".35" stop-color="#3fd27a" stop-opacity=".75"/><stop offset="1" stop-color="#3fd27a" stop-opacity="0"/></radialGradient>
  <radialGradient id="g-glow-amber"><stop offset="0" stop-color="#ffd59a"/><stop offset=".35" stop-color="#ff9a2e" stop-opacity=".75"/><stop offset="1" stop-color="#ff9a2e" stop-opacity="0"/></radialGradient>
  <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6"/></filter>
</defs>"""


def lotus(x, y, s):
    """The Aruna lotus (Brand.tsx), 64 x 56 box scaled by s, top-left at x, y."""
    return f"""<g transform="translate({x},{y}) scale({s})">
  <path d="M32 4C38 13 39 25 32 36C25 25 26 13 32 4Z" fill="#ef7fb0"/>
  <path d="M14 14C24 16 31 25 32 36C21 34 14 26 14 14Z" fill="#f39ac2"/>
  <path d="M50 14C40 16 33 25 32 36C43 34 50 26 50 14Z" fill="#f39ac2"/>
  <path d="M4 30C14 28 26 32 32 40C22 46 10 42 4 30Z" fill="#6f90e6"/>
  <path d="M60 30C50 28 38 32 32 40C42 46 54 42 60 30Z" fill="#6f90e6"/>
  <path d="M18 44C24 40 40 40 46 44C40 52 24 52 18 44Z" fill="#5b7ddc"/></g>"""


def scene(bg1, bg2, body, table=True):
    t = (f'<ellipse cx="{W/2}" cy="{H-40}" rx="260" ry="70" fill="#ffffff" opacity=".55"/>' if table else "")
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">{DEFS}
<rect width="{W}" height="{H}" rx="28" fill="{bg1}"/>
<circle cx="{W-70}" cy="70" r="120" fill="{bg2}" opacity=".7"/>
<circle cx="60" cy="{H-30}" r="110" fill="#ffffff" opacity=".45"/>
{t}
{body}
</svg>"""


# ------------------------------------------------------------------ the device
# Local frame: the top face is a stadium 230 px long centred on (0, 0); the body drops 80 px below it.
def stadium(dy, fill, rx=62, ry=34, half=53, extra=""):
    return (f'<path d="M{-half} {dy-ry} L{half} {dy-ry} A{rx} {ry} 0 0 1 {half} {dy+ry} L{-half} {dy+ry} '
            f'A{rx} {ry} 0 0 1 {-half} {dy-ry} Z" fill="{fill}" {extra}/>')


def extrude(a, b, fill, rx=62, ry=34, half=53):
    e = half + rx
    return (f'<path d="M{-e} {a} L{-e} {b} A{rx} {ry} 0 0 0 {-half} {b+ry} L{half} {b+ry} A{rx} {ry} 0 0 0 {e} {b} '
            f'L{e} {a} Z" fill="{fill}"/>')


def vial(x, bottom, cap=True, swab=False, liquid=True):
    """A vial standing with its base at y = bottom (tube 28 x 62, cap 32 x 22)."""
    top = bottom - 62
    s = f'<g>'
    s += f'<rect x="{x-14}" y="{top}" width="28" height="62" fill="url(#g-glass)" stroke="#b8c7e3" stroke-width="1.2"/>'
    s += f'<ellipse cx="{x}" cy="{bottom}" rx="14" ry="5" fill="#dfe8f6" stroke="#b8c7e3" stroke-width="1.2"/>'
    if liquid:
        s += f'<rect x="{x-12.5}" y="{bottom-26}" width="25" height="26" fill="#bcd3f7" opacity=".8"/>'
        s += f'<ellipse cx="{x}" cy="{bottom-26}" rx="12.5" ry="4" fill="#d6e5fb"/>'
    if swab:
        s += swab_stick(x + 2, bottom - 12, -84, 150, head_in=True)
    s += f'<rect x="{x-11}" y="{top+6}" width="4" height="44" rx="2" fill="#ffffff" opacity=".8"/>'
    if cap:
        s += f'<rect x="{x-16}" y="{top-22}" width="32" height="24" rx="3" fill="url(#g-cap)"/>'
        for i in range(7):
            s += f'<rect x="{x-14+i*4.4}" y="{top-20}" width="1.6" height="20" fill="#d9779f" opacity=".5"/>'
        s += f'<ellipse cx="{x}" cy="{top-22}" rx="16" ry="5" fill="#f9c9dc"/>'
    else:
        s += f'<ellipse cx="{x}" cy="{top}" rx="14" ry="4.5" fill="#eef3fb" stroke="#b8c7e3" stroke-width="1.2"/>'
    return s + "</g>"


def device(cx, cy, s=1.0, vial_state="parked", lit=(), blink=False, panel_label=True):
    """vial_state: none | parked | pressed | open (pressed, cap off, swab in) | stir."""
    g = f'<g transform="translate({cx},{cy}) scale({s})">'
    g += f'<ellipse cx="6" cy="122" rx="150" ry="22" fill="{NAVY}" opacity=".10" filter="url(#soft)"/>'
    g += extrude(40, 80, "url(#g-lower)")
    g += extrude(37, 43, "#ffffff")
    g += extrude(0, 40, "url(#g-upper)")
    g += stadium(0, "url(#g-top)")
    g += stadium(0, "none", extra='stroke="#ffffff" stroke-width="2" opacity=".8"')
    # result panel
    g += '<rect x="12" y="-24" width="92" height="50" rx="9" fill="#ffffff" stroke="#efd3e0" stroke-width="1"/>'
    leds = {"ready": (24, -14), "done": (92, -14), "1618": (24, 8), "other": (92, 8), "negative": (42, 19)}
    for k, (lx, ly) in leds.items():
        on = k in lit
        col = AMBER if k == "other" else GREEN
        if on:
            g += f'<circle cx="{lx}" cy="{ly}" r="13" fill="url(#g-glow-{"amber" if k == "other" else "green"})"/>'
        g += f'<circle cx="{lx}" cy="{ly}" r="3.6" fill="{col if on else "#e3e6ee"}" stroke="{"#ffffff" if on else "#c9cdd9"}" stroke-width="1"/>'
    if panel_label:
        t = f'font-family="Plus Jakarta Sans, Arial, sans-serif" font-weight="700" fill="{NAVY}"'
        g += f'<text x="31" y="-11.5" font-size="6.5" {t}>Ready</text>'
        g += f'<text x="85" y="-11.5" font-size="6.5" text-anchor="end" {t}>Done</text>'
        g += f'<text x="58" y="1" font-size="10" text-anchor="middle" font-family="Lora, Georgia, serif" font-weight="700" fill="{PINK}">HPV</text>'
        g += f'<text x="31" y="10.5" font-size="6.5" {t}>16/18</text>'
        g += f'<text x="85" y="10.5" font-size="6.5" text-anchor="end" {t}>Other</text>'
        g += f'<text x="49" y="21.5" font-size="6.5" {t}>Negative</text>'
    if blink:
        lx, ly = leds["ready"]
        for a, r in ((-50, 18), (-15, 20), (20, 18)):
            g += f'<path d="M{lx-12} {ly-12}" />'
        g += (f'<g stroke="{GREEN}" stroke-width="2" stroke-linecap="round" opacity=".9">'
              f'<path d="M{lx-10} {ly-16} l-5 -6"/><path d="M{lx} {ly-19} l0 -8"/><path d="M{lx+10} {ly-16} l5 -6"/></g>')
    # logo
    g += lotus(-48, 4, 0.36)
    g += f'<text x="-36" y="34" font-size="11" text-anchor="middle" font-family="Lora, Georgia, serif" font-weight="700" letter-spacing="1" fill="{NAVY}">ARUNA</text>'
    # port (back of the rim first, the vial, then the front of the rim)
    px, py = -70, -8
    g += f'<ellipse cx="{px}" cy="{py}" rx="22" ry="11" fill="#f3bfd5"/>'
    g += f'<ellipse cx="{px}" cy="{py}" rx="16" ry="7.5" fill="#c9849f"/>'
    if vial_state == "parked":
        g += vial(px, py - 4)
    elif vial_state == "pressed":
        g += vial(px, py + 4)
    elif vial_state in ("open", "stir"):
        g += vial(px, py + 4, cap=False, swab=False)
    g += f'<path d="M{px-22} {py} A22 11 0 0 0 {px+22} {py} A22 8 0 0 1 {px-22} {py} Z" fill="#f7cde0"/>'
    return g + "</g>"


# ------------------------------------------------------------------ hands and things
def capsule(x1, y1, x2, y2, w, fill=SKIN, stroke=SKIN_D):
    return (f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{stroke}" stroke-width="{w+2.4}" stroke-linecap="round"/>'
            f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{fill}" stroke-width="{w}" stroke-linecap="round"/>')


def sleeve(y0, rot_note=""):
    return (f'<path d="M-30 {y0} L30 {y0} L36 {y0+90} L-36 {y0+90} Z" fill="{SLEEVE}"/>'
            f'<rect x="-31" y="{y0-4}" width="62" height="12" rx="6" fill="{SLEEVE_D}"/>')


def hand_pinch(x, y, rot, scale=1.0, mirror=False):
    """A hand whose thumb and index fingertips meet at (x, y); the arm runs down the local +y axis."""
    m = -1 if mirror else 1
    s = f'<g transform="translate({x},{y}) rotate({rot}) scale({m*scale},{scale})">'
    s += sleeve(92)
    s += f'<path d="M-26 90 C-34 60 -30 34 -8 28 C10 24 30 34 30 58 C30 76 22 88 20 92 Z" fill="{SKIN}" stroke="{SKIN_D}" stroke-width="1.2"/>'
    s += capsule(22, 44, 30, 56, 12) + capsule(22, 58, 29, 70, 12) + capsule(19, 71, 25, 81, 11)
    s += capsule(6, 32, 3, 4, 13)
    s += capsule(-22, 56, -7, 8, 14)
    s += f'<path d="M-2 9 q4 -4 9 -1" stroke="{SKIN_L}" stroke-width="3" fill="none" stroke-linecap="round"/>'
    return s + "</g>"


def hand_press(x, y, rot=0, scale=1.0):
    """A hand pressing down with two fingertips at (x, y); the arm comes from above-right."""
    s = f'<g transform="translate({x},{y}) rotate({rot}) scale({scale})">'
    s += f'<g transform="rotate(180)">{sleeve(96)}</g>'
    s += f'<path d="M-30 -96 C-38 -60 -30 -30 -10 -22 C10 -16 32 -28 32 -56 C32 -76 26 -90 24 -96 Z" fill="{SKIN}" stroke="{SKIN_D}" stroke-width="1.2"/>'
    s += capsule(-14, -30, -10, -3, 13) + capsule(2, -30, 4, -2, 13) + capsule(17, -32, 16, -9, 12)
    s += capsule(-28, -46, -22, -20, 13)
    return s + "</g>"


def phone(x, y, rot=0, screen="", w=96, h=184):
    s = f'<g transform="translate({x},{y}) rotate({rot})">'
    s += f'<rect x="{-w/2}" y="{-h/2}" width="{w}" height="{h}" rx="16" fill="url(#g-phone)"/>'
    s += f'<rect x="{-w/2+6}" y="{-h/2+8}" width="{w-12}" height="{h-16}" rx="11" fill="#ffffff"/>'
    s += f'<rect x="-14" y="{-h/2+12}" width="28" height="6" rx="3" fill="#151f57"/>'
    s += screen
    return s + "</g>"


def hand_hold_phone(x, y, rot=0, screen="", mirror=False):
    m = -1 if mirror else 1
    s = f'<g transform="translate({x},{y}) rotate({rot})">'
    s += f'<g transform="scale({m},1)">' + f'<g transform="translate(6,96)">{sleeve(40)}</g>'
    s += f'<path d="M-40 40 C-50 90 -30 140 6 140 C40 140 52 100 46 50 Z" fill="{SKIN}" stroke="{SKIN_D}" stroke-width="1.2"/></g>'
    s += phone(0, 0, 0, screen)
    s += f'<g transform="scale({m},1)">'
    s += capsule(-52, 10, -44, 2, 13) + capsule(-52, 34, -44, 26, 13) + capsule(-52, 58, -44, 50, 13) + capsule(-48, 80, -42, 72, 12)
    s += capsule(54, 96, 46, 50, 15)
    s += "</g></g>"
    return s


def swab_stick(x, y, ang, length=170, head_in=False):
    """A flocked swab from (x, y) (its head) along angle ang (deg), shaft length px."""
    s = f'<g transform="translate({x},{y}) rotate({ang})">'
    s += f'<rect x="0" y="-2.2" width="{length}" height="4.4" rx="2.2" fill="#ffffff" stroke="#c7cde0" stroke-width="1"/>'
    s += f'<rect x="{length*0.55}" y="-2.6" width="4" height="5.2" rx="1" fill="#e6e9f2"/>'
    s += f'<rect x="{length-38}" y="-3.4" width="38" height="6.8" rx="3.4" fill="#f4f6fb" stroke="#c7cde0" stroke-width="1"/>'
    s += f'<rect x="-22" y="-6.5" width="28" height="13" rx="6.5" fill="#fbfbff" stroke="#c7cde0" stroke-width="1"/>'
    for i in range(6):
        s += f'<circle cx="{-17+i*4.2}" cy="{(-1)**i*2.2}" r="1.2" fill="#d9deec"/>'
    return s + "</g>"


def kit_card(x, y, rot=0, scale=1.0):
    s = f'<g transform="translate({x},{y}) rotate({rot}) scale({scale})">'
    s += f'<rect x="-64" y="-40" width="128" height="80" rx="8" fill="#ffffff" stroke="#e7dff1" stroke-width="1.2"/>'
    s += f'<path d="M-64 18 C-30 6 0 34 64 4 L64 32 Q64 40 56 40 L-56 40 Q-64 40 -64 32 Z" fill="url(#g-ribbon)"/>'
    s += lotus(-58, -34, 0.2)
    s += f'<text x="-42" y="-24" font-size="8" font-family="Lora, Georgia, serif" font-weight="700" fill="{NAVY}">ARUNA</text>'
    s += f'<text x="-58" y="-4" font-size="7.5" font-family="Lora, Georgia, serif" font-weight="700" fill="{NAVY}">Kartu Kit</text>'
    s += qr(12, -30, 46)
    return s + "</g>"


def qr(x, y, size, col=NAVY):
    """A QR-like block (three finders and a fixed scatter); decorative, not a real code."""
    n = 21
    c = size / n
    s = f'<g transform="translate({x},{y})"><rect x="-2" y="-2" width="{size+4}" height="{size+4}" rx="2" fill="#ffffff"/>'
    for fx, fy in ((0, 0), (n - 7, 0), (0, n - 7)):
        s += f'<rect x="{fx*c}" y="{fy*c}" width="{7*c}" height="{7*c}" fill="{col}"/>'
        s += f'<rect x="{(fx+1)*c}" y="{(fy+1)*c}" width="{5*c}" height="{5*c}" fill="#ffffff"/>'
        s += f'<rect x="{(fx+2)*c}" y="{(fy+2)*c}" width="{3*c}" height="{3*c}" fill="{col}"/>'
    seed = 7
    for j in range(n):
        for i in range(n):
            if (i < 8 and j < 8) or (i > n - 9 and j < 8) or (i < 8 and j > n - 9):
                continue
            seed = (seed * 1103515245 + 12345) & 0x7FFFFFFF
            if seed % 100 < 46:
                s += f'<rect x="{i*c:.2f}" y="{j*c:.2f}" width="{c:.2f}" height="{c:.2f}" fill="{col}"/>'
    return s + "</g>"


def sparks(x, y, col=PINK, rot=0):
    return (f'<g transform="translate({x},{y}) rotate({rot})" stroke="{col}" stroke-width="3" stroke-linecap="round">'
            f'<path d="M0 0 l10 -12"/><path d="M8 8 l16 -4"/><path d="M-6 -4 l2 -16"/></g>')


def label(x, y, txt, col=NAVY, size=15, anchor="middle"):
    return (f'<text x="{x}" y="{y}" font-size="{size}" text-anchor="{anchor}" font-family="Plus Jakarta Sans, Arial, sans-serif" '
            f'font-weight="800" fill="{col}">{txt}</text>')


# ------------------------------------------------------------------ the six steps
def step1():
    screen = (f'<rect x="-36" y="-56" width="72" height="12" rx="6" fill="#f4f1fb"/>'
              f'<text x="0" y="-47" font-size="7" text-anchor="middle" font-family="Arial" font-weight="700" fill="{NAVY}">Pindai kartu kit</text>'
              + qr(-26, -30, 52) +
              f'<g stroke="{PINK}" stroke-width="3" fill="none" stroke-linecap="round">'
              f'<path d="M-32 -24 v-10 h10"/><path d="M32 -24 v-10 h-10"/><path d="M-32 30 v10 h10"/><path d="M32 30 v10 h-10"/></g>'
              f'<rect x="-30" y="56" width="60" height="14" rx="7" fill="{PINK}"/>'
              f'<text x="0" y="66" font-size="7" text-anchor="middle" font-family="Arial" font-weight="700" fill="#fff">Daftarkan kit</text>')
    body = kit_card(150, 190, -10, 1.05)
    body += hand_pinch(96, 214, 32, 0.95)
    body += hand_hold_phone(330, 170, 8, screen, mirror=True)
    body += sparks(398, 74)
    return scene("#f5eefb", "#fbe1ee", body, table=False)


def step2():
    body = device(250, 196, 1.0, "none")
    body += vial(180, 146, liquid=True)
    body += hand_pinch(180, 68, 205, 0.85)
    body += f'<path d="M222 120 v40" stroke="{PINK}" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 7"/>'
    body += f'<path d="M215 154 l7 9 l7 -9" fill="none" stroke="{PINK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'
    body += (f'<g transform="translate(372,78)"><rect x="-70" y="-20" width="140" height="40" rx="20" fill="#ffffff"/>'
             + label(0, 6, "jangan ditekan", PINK, 14) + "</g>")
    return scene("#eef2fd", "#fbe1ee", body)


def step3():
    body = f'<g transform="translate(96,250) rotate(-16)"><rect x="0" y="0" width="150" height="40" rx="6" fill="#ffffff" stroke="#e7dff1"/>' \
           f'<path d="M0 0 L150 0 L150 14 L0 14 Z" fill="#f6eaf2"/>' \
           f'<text x="12" y="30" font-size="9" font-family="Arial" font-weight="700" fill="{MIST}">Swab steril</text></g>'
    body += swab_stick(140, 118, 20, 190)
    body += hand_pinch(300, 172, -52, 1.0)
    body += sparks(102, 96, PINK, -30)
    return scene("#fbeef4", "#e4e9fd", body)


def step4():
    body = device(260, 200, 1.0, "open")
    body += swab_stick(192, 176, -80, 150)
    body += hand_pinch(213, 58, 196, 0.8)
    # stir arrow round the vial mouth
    body += f'<path d="M166 138 a26 9 0 1 0 46 -3" fill="none" stroke="{PINK}" stroke-width="3" stroke-linecap="round"/>'
    body += f'<path d="M205 128 l8 6 l-9 4" fill="none" stroke="{PINK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'
    # the cap set aside on the table
    body += (f'<g transform="translate(400,290)"><rect x="-16" y="-22" width="32" height="24" rx="3" fill="url(#g-cap)"/>'
             f'<ellipse cx="0" cy="-22" rx="16" ry="5" fill="#f9c9dc"/></g>')
    body += (f'<g transform="translate(380,70)"><rect x="-62" y="-20" width="124" height="40" rx="20" fill="#ffffff"/>'
             + label(0, 6, "aduk 10 kali", NAVY, 14) + "</g>")
    return scene("#eef6fb", "#efe4fb", body)


def step5():
    body = device(240, 206, 1.0, "pressed", lit=("ready",), blink=True)
    body += hand_press(178, 124, -18, 0.95)
    body += (f'<g transform="translate(150,132)"><path d="M0 0 l-12 -10 M-4 14 l-18 2 M4 -6 l-4 -18" stroke="{PINK}" '
             f'stroke-width="3.5" stroke-linecap="round"/></g>')
    body += (f'<g transform="translate(96,100) rotate(-8)"><rect x="-38" y="-18" width="76" height="36" rx="18" fill="{PINK}"/>'
             + label(0, 6, "klik!", "#ffffff", 16) + "</g>")
    # timer chip
    body += (f'<g transform="translate(386,82)"><rect x="-66" y="-24" width="132" height="48" rx="24" fill="#ffffff"/>'
             f'<circle cx="-40" cy="0" r="13" fill="none" stroke="{NAVY}" stroke-width="2.5"/>'
             f'<path d="M-40 -7 v7 l5 4" stroke="{NAVY}" stroke-width="2.5" fill="none" stroke-linecap="round"/>'
             + label(14, 6, "±45 menit", NAVY, 14) + "</g>")
    return scene("#fdf0f5", "#e2e8fd", body)


def step6():
    screen = (f'<circle cx="0" cy="-34" r="20" fill="#e5f6ee"/><path d="M-9 -34 l6 7 l12 -14" stroke="#24855f" '
              f'stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
              f'<text x="0" y="0" font-size="11" text-anchor="middle" font-family="Lora, Georgia, serif" font-weight="700" fill="{NAVY}">Negatif</text>'
              f'<text x="0" y="13" font-size="6.5" text-anchor="middle" font-family="Arial" fill="{MIST}">HPV risiko tinggi</text>'
              f'<text x="0" y="22" font-size="6.5" text-anchor="middle" font-family="Arial" fill="{MIST}">tidak terdeteksi</text>'
              f'<rect x="-30" y="34" width="60" height="14" rx="7" fill="{NAVY}"/>'
              f'<text x="0" y="44" font-size="6.5" text-anchor="middle" font-family="Arial" font-weight="700" fill="#fff">Lihat sertifikat</text>')
    body = device(186, 210, 0.92, "pressed", lit=("done", "negative"))
    body += hand_hold_phone(384, 168, 6, screen, mirror=True)
    body += (f'<g stroke="{NAVY}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".55">'
             f'<path d="M300 92 a26 26 0 0 1 0 36"/><path d="M290 100 a14 14 0 0 1 0 20"/></g>')
    return scene("#eef8f3", "#fbe1ee", body)


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for i, f in enumerate((step1, step2, step3, step4, step5, step6), 1):
        (OUT / f"{i}.svg").write_text(f())
    print("wrote", OUT)
