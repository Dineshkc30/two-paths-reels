"""Two Paths — clean paper-style split-screen template. One reel = one spec dict."""
import sys, math
sys.path.insert(0, "/home/claude/reels8")
from reellib import (W, H, INK, PAPER, clamp, ease, ease_in, ease_io, lerp, lerpc, win, rrect,
                     figure, bubble, heart, ground, coin, grain, render)
import cairocffi as cairo

DUR = 18.0
TOP, MID, BOT = 330, 975, 1620
GA, GB = 880, 1530
RED, GREEN, GOLD = (0.80, 0.14, 0.12), (0.10, 0.52, 0.25), (0.96, 0.74, 0.20)
T_LAB, P0, P1, REVEAL, END = 1.4, 2.2, 12.0, 12.2, 14.0

def anton(c, s, x, y, size, col=INK, a=1.0, align="c"):
    c.new_path(); c.select_font_face("Anton"); c.set_font_size(size); e = c.text_extents(s)
    xx = x - e[4] / 2 - e[0] if align == "c" else (x - e[4] - e[0] if align == "r" else x)
    c.set_source_rgba(*col, a); c.move_to(xx, y); c.show_text(s); c.new_path(); return e[4]

def sans(c, s, x, y, size, col=INK, a=1.0, bold=True):
    c.new_path(); c.select_font_face("Inter", cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD if bold else cairo.FONT_WEIGHT_NORMAL)
    c.set_font_size(size); e = c.text_extents(s)
    c.set_source_rgba(*col, a); c.move_to(x - e[4] / 2 - e[0], y); c.show_text(s); c.new_path(); return e[4]

def typed(s, t, t0, cps=26): return s[:int(clamp((t - t0) * cps, 0, len(s)))]

# ---------------- props (cx = centre x, g = ground y, s = scale) ----------------
def _stroke(c, w=5): c.set_source_rgb(*INK); c.set_line_width(w); c.stroke()
def _fill(c, col): c.set_source_rgb(*col); c.fill_preserve(); _stroke(c)

def p_envelope(c, cx, g, s, t, label="£3,000"):
    c.new_path(); y = g - 150 * s
    rrect(c, cx - 90 * s, y - 55 * s, 180 * s, 110 * s, 10); _fill(c, (0.98, 0.88, 0.55))
    c.new_path(); c.move_to(cx - 90 * s, y - 55 * s); c.line_to(cx, y + 5 * s); c.line_to(cx + 90 * s, y - 55 * s); _stroke(c, 4)
    if label: anton(c, label, cx, y + 45 * s, 34 * s, GREEN)

def p_bags(c, cx, g, s, t, **k):
    for i, (dx, col) in enumerate(((-70, (0.92, 0.45, 0.55)), (0, (0.45, 0.62, 0.92)), (70, (0.98, 0.75, 0.30)))):
        c.new_path(); x = cx + dx * s; h = (110 + 20 * (i % 2)) * s
        rrect(c, x - 40 * s, g - h, 80 * s, h, 6); _fill(c, col)
        c.new_path(); c.arc(x, g - h, 18 * s, math.pi, 2 * math.pi); _stroke(c, 4)

def p_wallet(c, cx, g, s, t, **k):
    c.new_path(); rrect(c, cx - 80 * s, g - 110 * s, 160 * s, 100 * s, 14); _fill(c, (0.55, 0.38, 0.25))
    c.new_path(); rrect(c, cx + 20 * s, g - 75 * s, 70 * s, 34 * s, 8); _fill(c, (0.65, 0.48, 0.32))
    for k_ in range(2):  # moths
        a = (t * 2 + k_) % 2
        c.new_path(); x = cx - 20 * s + k_ * 40 * s; y = g - 140 * s - a * 30 * s
        c.arc(x - 8, y, 8, 0, 2 * math.pi); c.arc(x + 8, y, 8, 0, 2 * math.pi); c.set_source_rgba(0.6, 0.6, 0.6, 0.8); c.fill()

def p_jar(c, cx, g, s, t, fill=0.5, **k):
    c.new_path(); h = 220 * s; w = 150 * s
    c.move_to(cx - w / 2, g - h); c.line_to(cx - w / 2, g - 12); c.curve_to(cx - w / 2, g, cx + w / 2, g, cx + w / 2, g - 12); c.line_to(cx + w / 2, g - h)
    path = c.copy_path()
    if fill > 0:
        c.save(); c.new_path(); c.append_path(path); c.line_to(cx - w / 2, g - h); c.clip()
        c.rectangle(cx - w, g - (h - 10) * clamp(fill), 2 * w, h); c.set_source_rgb(*GOLD); c.fill()
        for i in range(int(fill * 8)):
            c.new_path(); c.arc(cx - 40 * s + (i % 3) * 40 * s, g - 20 * s - (i // 3) * 30 * s, 10 * s, 0, 2 * math.pi); c.set_source_rgba(0.85, 0.6, 0.1, 0.8); c.stroke()
        c.restore()
    c.new_path(); c.append_path(path); _stroke(c)
    c.new_path(); rrect(c, cx - w / 2 - 8, g - h - 22 * s, w + 16, 22 * s, 6); _fill(c, (0.55, 0.40, 0.25))

def p_house(c, cx, g, s, t, **k):
    c.new_path(); c.rectangle(cx - 100 * s, g - 150 * s, 200 * s, 150 * s); _fill(c, (0.95, 0.88, 0.72))
    c.new_path(); c.move_to(cx - 125 * s, g - 150 * s); c.line_to(cx, g - 250 * s); c.line_to(cx + 125 * s, g - 150 * s); c.close_path(); _fill(c, RED)
    c.new_path(); c.rectangle(cx - 25 * s, g - 85 * s, 50 * s, 85 * s); _fill(c, (0.45, 0.28, 0.16))
    c.new_path(); c.rectangle(cx - 80 * s, g - 125 * s, 40 * s, 35 * s); _fill(c, (1.0, 0.86, 0.45))
    c.new_path(); c.rectangle(cx + 40 * s, g - 125 * s, 40 * s, 35 * s); _fill(c, (1.0, 0.86, 0.45))

def p_keys(c, cx, g, s, t, **k):
    p_house(c, cx, g, s, t)
    c.new_path(); y = g - 300 * s + math.sin(t * 4) * 6
    c.arc(cx, y, 22 * s, 0, 2 * math.pi); _fill(c, GOLD)
    c.new_path(); c.rectangle(cx - 6 * s, y + 18 * s, 12 * s, 50 * s); _fill(c, GOLD)

def p_car(c, cx, g, s, t, shiny=True, **k):
    body = (0.85, 0.15, 0.18) if shiny else (0.55, 0.62, 0.55)
    c.new_path(); c.save(); c.translate(cx, g); c.scale(s, s)
    c.move_to(-150, -22); c.line_to(-150, -60); c.line_to(-75, -68); c.line_to(-38, -110); c.line_to(60, -110); c.line_to(102, -66); c.line_to(150, -58); c.line_to(150, -22); c.close_path()
    c.set_source_rgb(*body); c.fill_preserve(); c.set_source_rgb(*INK); c.set_line_width(5); c.stroke()
    c.new_path(); c.move_to(-28, -100); c.line_to(10, -100); c.line_to(10, -72); c.line_to(-60, -72); c.close_path()
    c.move_to(22, -100); c.line_to(54, -100); c.line_to(86, -72); c.line_to(22, -72); c.close_path()
    c.set_source_rgb(0.78, 0.9, 0.97); c.fill_preserve(); c.set_source_rgb(*INK); c.set_line_width(3); c.stroke()
    for wx in (-90, 90):
        c.new_path(); c.arc(wx, -20, 26, 0, 2 * math.pi); c.set_source_rgb(*INK); c.fill()
        c.new_path(); c.arc(wx, -20, 10, 0, 2 * math.pi); c.set_source_rgb(0.8, 0.8, 0.8); c.fill()
    c.restore()
    if shiny:
        for i in range(3):
            a = (t * 2 + i / 3) % 1; c.new_path()
            c.move_to(cx - 120 * s + i * 100 * s, g - 140 * s - a * 20); c.line_to(cx - 112 * s + i * 100 * s, g - 150 * s - a * 20)
            c.set_source_rgba(*GOLD, 1 - a); c.set_line_width(4); c.stroke()

def p_coffee(c, cx, g, s, t, **k):
    c.new_path(); c.move_to(cx - 55 * s, g - 150 * s); c.line_to(cx - 40 * s, g); c.line_to(cx + 40 * s, g); c.line_to(cx + 55 * s, g - 150 * s); c.close_path(); _fill(c, (0.96, 0.93, 0.88))
    c.new_path(); rrect(c, cx - 62 * s, g - 170 * s, 124 * s, 24 * s, 6); _fill(c, (0.40, 0.25, 0.18))
    c.new_path(); c.rectangle(cx - 47 * s, g - 105 * s, 94 * s, 40 * s); _fill(c, (0.20, 0.55, 0.40))
    for i in range(3):
        a = (t * 0.8 + i / 3) % 1; c.new_path(); x = cx - 20 * s + i * 20 * s
        c.move_to(x, g - 180 * s - a * 60); c.curve_to(x + 12, g - 195 * s - a * 60, x - 12, g - 210 * s - a * 60, x, g - 225 * s - a * 60)
        c.set_source_rgba(0.5, 0.5, 0.5, 1 - a); c.set_line_width(4); c.stroke()

def p_chart(c, cx, g, s, t, prog=1.0, up=True, **k):
    c.new_path(); x0, x1, y0 = cx - 130 * s, cx + 130 * s, g - 20 * s
    c.move_to(x0, g - 260 * s); c.line_to(x0, y0); c.line_to(x1, y0); _stroke(c, 5)
    n = 40; c.new_path()
    for i in range(int(n * clamp(prog)) + 1):
        f = i / n; v = (f ** 2.2) if up else (1 - f ** 0.5)
        x, y = lerp(x0 + 10, x1 - 10, f), y0 - 15 - v * 210 * s
        c.line_to(x, y)
    c.set_source_rgb(*(GREEN if up else RED)); c.set_line_width(9); c.stroke()

def p_card(c, cx, g, s, t, **k):
    c.new_path(); c.save(); c.translate(cx, g - 130 * s); c.rotate(-0.12)
    rrect(c, -110 * s, -65 * s, 220 * s, 130 * s, 14); _fill(c, (0.25, 0.35, 0.65))
    c.new_path(); c.rectangle(-80 * s, -30 * s, 40 * s, 30 * s); _fill(c, GOLD)
    anton(c, "CREDIT", 40 * s, 45 * s, 28 * s, (1, 1, 1)); c.restore()

def p_wrench(c, cx, g, s, t, ok=False, **k):
    p_car(c, cx, g, s * 0.9, t, shiny=False)
    c.new_path(); y = g - 170 * s
    if ok:
        c.arc(cx, y, 34 * s, 0, 2 * math.pi); _fill(c, GREEN)
        c.new_path(); c.move_to(cx - 15 * s, y); c.line_to(cx - 3 * s, y + 13 * s); c.line_to(cx + 18 * s, y - 12 * s); c.set_source_rgb(1, 1, 1); c.set_line_width(7); c.stroke()
    else:
        for i in range(3):
            a = (t * 1.2 + i / 3) % 1; c.new_path()
            c.arc(cx + 120 * s + a * 30, g - 60 * s - a * 90, 14 + a * 16, 0, 2 * math.pi); c.set_source_rgba(0.35, 0.35, 0.35, 0.6 * (1 - a)); c.fill()

def p_laptop(c, cx, g, s, t, **k):
    c.new_path(); c.rectangle(cx - 120 * s, g - 90 * s, 240 * s, 12 * s); _fill(c, (0.55, 0.40, 0.25))
    c.new_path(); c.move_to(cx - 100 * s, g - 78 * s); c.line_to(cx - 100 * s, g); c.move_to(cx + 100 * s, g - 78 * s); c.line_to(cx + 100 * s, g); _stroke(c)
    c.new_path(); rrect(c, cx - 70 * s, g - 200 * s, 140 * s, 100 * s, 8); _fill(c, (0.18, 0.22, 0.30))
    c.new_path(); c.rectangle(cx - 58 * s, g - 188 * s, 116 * s, 76 * s); c.set_source_rgb(0.55, 0.85, 1.0); c.fill()
    anton(c, "£", cx, g - 125 * s + math.sin(t * 5) * 3, 44 * s, GREEN)

def p_tv(c, cx, g, s, t, **k):
    c.new_path(); rrect(c, cx - 130 * s, g - 220 * s, 260 * s, 160 * s, 10); _fill(c, (0.15, 0.15, 0.2))
    c.new_path(); c.rectangle(cx - 118 * s, g - 208 * s, 236 * s, 136 * s)
    v = 0.5 + 0.3 * math.sin(t * 7); c.set_source_rgb(0.3 * v, 0.4 * v, 0.9 * v); c.fill()
    c.new_path(); c.move_to(cx, g - 60 * s); c.line_to(cx, g); _stroke(c, 8)
    anton(c, "NEXT EPISODE", cx, g - 130 * s, 26 * s, (1, 1, 1))

def p_heart(c, cx, g, s, t, broken=False, **k):
    y = g - 170 * s + math.sin(t * 3) * 5
    heart(c, cx, y, 3.6 * s, (0.55, 0.55, 0.58) if broken else (0.86, 0.14, 0.16))
    if broken:
        c.new_path(); c.move_to(cx - 4, y - 50 * s); c.line_to(cx + 14 * s, y - 15 * s); c.line_to(cx - 10 * s, y + 5 * s); c.line_to(cx + 6 * s, y + 40 * s)
        c.set_source_rgb(*PAPER); c.set_line_width(8); c.stroke()

def p_gift(c, cx, g, s, t, dusty=False, **k):
    col = (0.70, 0.65, 0.62) if dusty else (0.55, 0.35, 0.85)
    c.new_path(); c.rectangle(cx - 80 * s, g - 140 * s, 160 * s, 140 * s); _fill(c, col)
    c.new_path(); c.rectangle(cx - 14 * s, g - 140 * s, 28 * s, 140 * s); _fill(c, GOLD)
    c.new_path(); c.arc(cx - 26 * s, g - 158 * s, 22 * s, 0, 2 * math.pi); c.arc(cx + 26 * s, g - 158 * s, 22 * s, 0, 2 * math.pi); _fill(c, GOLD)
    if dusty: anton(c, "FORGOTTEN", cx, g - 190 * s, 30 * s, (0.5, 0.5, 0.5))

def p_letter(c, cx, g, s, t, **k):
    c.new_path(); c.save(); c.translate(cx, g - 150 * s); c.rotate(0.05 * math.sin(t * 2))
    c.rectangle(-75 * s, -95 * s, 150 * s, 190 * s); _fill(c, (1, 0.98, 0.92))
    c.set_line_width(3)
    for i in range(6):
        c.new_path(); c.move_to(-55 * s, -60 * s + i * 25 * s); c.line_to(55 * s - (30 * s if i == 5 else 0), -60 * s + i * 25 * s); c.set_source_rgba(*INK, 0.6); c.stroke()
    c.restore(); heart(c, cx + 50 * s, g - 70 * s, 1.0 * s)

def p_phone(c, cx, g, s, t, **k):
    c.new_path(); y = g - 170 * s
    rrect(c, cx - 55 * s, y - 100 * s, 110 * s, 200 * s, 16); _fill(c, (0.12, 0.12, 0.16))
    c.new_path(); c.rectangle(cx - 45 * s, y - 85 * s, 90 * s, 165 * s)
    c.set_source_rgb(0.55, 0.85, 1.0); c.fill()
    off = (t * 120) % 40
    for i in range(5):
        c.new_path(); rrect(c, cx - 38 * s, y - 80 * s + i * 34 * s - off * s * 0.5, 76 * s, 26 * s, 5); c.set_source_rgba(1, 1, 1, 0.8); c.fill()

def p_book(c, cx, g, s, t, **k):
    for i, col in enumerate(((0.20, 0.45, 0.80), (0.85, 0.35, 0.30), (0.25, 0.62, 0.40))):
        c.new_path(); rrect(c, cx - 90 * s + i * 8, g - (i + 1) * 40 * s, 180 * s, 38 * s, 4); _fill(c, col)
    c.new_path(); c.move_to(cx - 80 * s, g - 150 * s); c.curve_to(cx - 40 * s, g - 175 * s, cx, g - 160 * s, cx, g - 150 * s)
    c.curve_to(cx, g - 160 * s, cx + 40 * s, g - 175 * s, cx + 80 * s, g - 150 * s); c.line_to(cx + 80 * s, g - 125 * s); c.line_to(cx - 80 * s, g - 125 * s); c.close_path(); _fill(c, (1, 0.98, 0.92))

def p_trophy(c, cx, g, s, t, label="HIRED", **k):
    c.new_path(); y = g - 120 * s
    c.move_to(cx - 60 * s, y - 100 * s); c.line_to(cx + 60 * s, y - 100 * s); c.curve_to(cx + 60 * s, y - 20 * s, cx + 20 * s, y, cx, y); c.curve_to(cx - 20 * s, y, cx - 60 * s, y - 20 * s, cx - 60 * s, y - 100 * s); _fill(c, GOLD)
    c.new_path(); c.rectangle(cx - 12 * s, y, 24 * s, 60 * s); _fill(c, GOLD)
    c.new_path(); rrect(c, cx - 50 * s, y + 60 * s, 100 * s, 30 * s, 5); _fill(c, (0.55, 0.40, 0.25))
    if label: anton(c, label, cx, y - 130 * s, 40 * s, GREEN)
    for i in range(6):
        a = (t * 0.7 + i / 6) % 1; ang = i * 1.05
        c.new_path(); c.arc(cx + math.cos(ang) * (90 + a * 60) * s, y - 60 * s + math.sin(ang) * (60 + a * 50) * s, 6, 0, 2 * math.pi)
        c.set_source_rgba(*[(0.9, 0.3, 0.3), GOLD, (0.3, 0.6, 0.9)][i % 3], 1 - a); c.fill()

def p_calendar(c, cx, g, s, t, text="MONDAY", **k):
    c.new_path(); rrect(c, cx - 90 * s, g - 230 * s, 180 * s, 200 * s, 12); _fill(c, (1, 1, 1))
    c.new_path(); rrect(c, cx - 90 * s, g - 230 * s, 180 * s, 50 * s, 12); _fill(c, RED)
    anton(c, text, cx, g - 192 * s, 30 * s, (1, 1, 1))
    anton(c, "?", cx, g - 70 * s, 100 * s, INK)

def p_dumbbell(c, cx, g, s, t, **k):
    y = g - 140 * s - abs(math.sin(t * 4)) * 40 * s
    c.new_path(); c.move_to(cx - 80 * s, y); c.line_to(cx + 80 * s, y); _stroke(c, 10)
    for dx in (-80, 80):
        c.new_path(); rrect(c, cx + dx * s - 18 * s, y - 50 * s, 36 * s, 100 * s, 8); _fill(c, (0.30, 0.30, 0.38))

def p_email(c, cx, g, s, t, text="REJECTED", **k):
    p_envelope(c, cx, g, s, t, label="")
    c.new_path(); c.save(); c.translate(cx, g - 150 * s); c.rotate(-0.2)
    rrect(c, -95 * s, -28 * s, 190 * s, 56 * s, 8); c.set_source_rgba(*RED, 0.9); c.set_line_width(5); c.stroke()
    anton(c, text, 0, 18 * s, 38 * s, RED); c.restore()

def p_bed(c, cx, g, s, t, **k):
    c.new_path(); rrect(c, cx - 150 * s, g - 90 * s, 300 * s, 55 * s, 10); _fill(c, (0.55, 0.65, 0.85))
    c.new_path(); c.rectangle(cx - 160 * s, g - 160 * s, 18 * s, 160 * s); _fill(c, (0.55, 0.40, 0.25))
    c.new_path(); rrect(c, cx - 140 * s, g - 115 * s, 80 * s, 30 * s, 12); _fill(c, (1, 1, 1))
    for k_ in range(3):
        a = (t * 0.6 + k_ / 3) % 1; anton(c, "Z", cx - 60 * s + a * 80, g - 140 * s - a * 120, 30 + 20 * a, INK, 1 - a)

def p_sunrise(c, cx, g, s, t, **k):
    c.new_path(); c.arc(cx, g - 40 * s, 90 * s, math.pi, 2 * math.pi); _fill(c, (0.98, 0.65, 0.25))
    for i in range(7):
        ang = math.pi + (i + 0.5) * math.pi / 7; c.new_path()
        c.move_to(cx + math.cos(ang) * 110 * s, g - 40 * s + math.sin(ang) * 110 * s)
        c.line_to(cx + math.cos(ang) * (140 + 10 * math.sin(t * 4)) * s, g - 40 * s + math.sin(ang) * (140 + 10 * math.sin(t * 4)) * s); _stroke(c, 5)

def p_flag(c, cx, g, s, t, **k):
    c.new_path(); c.move_to(cx - 140 * s, g); c.line_to(cx, g - 200 * s); c.line_to(cx + 140 * s, g); c.close_path(); _fill(c, (0.72, 0.80, 0.65))
    c.new_path(); c.move_to(cx, g - 200 * s); c.line_to(cx, g - 330 * s); _stroke(c, 5)
    wv = math.sin(t * 6) * 8; c.new_path(); c.move_to(cx, g - 330 * s); c.line_to(cx + 80 * s, g - 310 * s + wv); c.line_to(cx, g - 285 * s); c.close_path(); _fill(c, RED)

def p_steps(c, cx, g, s, t, prog=1.0, **k):
    n = 6
    for i in range(int(n * clamp(prog)) + 1):
        if i >= n: break
        c.new_path(); c.rectangle(cx - 150 * s + i * 50 * s, g - (i + 1) * 40 * s, 50 * s, (i + 1) * 40 * s); _fill(c, (0.80, 0.74, 0.64))

def p_none(c, cx, g, s, t, **k): pass

PROPS = {k[2:]: v for k, v in globals().items() if k.startswith("p_")}

def mood_cloud(c, x, y, a, t, y0, g):
    if a <= 0: return
    for dx, dy, r in ((-55, 10, 42), (0, -12, 55), (55, 10, 42)):
        c.new_path(); c.arc(x + dx, y + dy, r, 0, 2 * math.pi); c.set_source_rgba(0.45, 0.48, 0.55, a); c.fill()
    c.new_path(); c.rectangle(x - 95, y + 10, 190, 40); c.fill()
    c.set_source_rgba(0.35, 0.55, 0.9, a); c.set_line_width(3)
    for i in range(14):
        yy = y + 60 + ((i * 37 + t * 420) % (g - y - 70)); xx = x - 140 + (i * 53) % 280
        c.new_path(); c.move_to(xx, yy); c.line_to(xx - 5, yy + 22); c.stroke()

def mood_sun(c, x, y, a, t):
    if a <= 0: return
    c.new_path(); c.arc(x, y, 48, 0, 2 * math.pi); c.set_source_rgba(0.98, 0.72, 0.22, a); c.fill()
    for i in range(10):
        ang = i * math.pi / 5 + t * 0.4; c.new_path()
        c.move_to(x + math.cos(ang) * 60, y + math.sin(ang) * 60); c.line_to(x + math.cos(ang) * 78, y + math.sin(ang) * 78)
        c.set_source_rgba(0.98, 0.72, 0.22, a); c.set_line_width(5); c.stroke()

# ---------------- panel ----------------
def fmt(v, kind):
    if kind == "money": return f"£{int(round(v)):,}"
    if kind == "pct": return f"{int(round(v))}%"
    return f"{int(round(v)):,}"

def panel(c, t, spec, side):
    P = spec[side]; top = TOP if side == "A" else MID; g = GA if side == "A" else GB
    col = RED if side == "A" else GREEN; good = side == "B"
    prog = ease_io(clamp((t - P0) / (P1 - P0)))
    rev = ease(clamp((t - REVEAL) / 0.5))
    # mood
    if good: mood_sun(c, 930, top + 230, rev, t)
    else: mood_cloud(c, 700, top + 230, rev * 0.9, t, top, g)
    ground(c, g, tufts=False)
    # label
    la = ease(clamp((t - T_LAB) / 0.35))
    if la > 0:
        c.save(); c.translate(70, top + 105); s = 0.7 + 0.3 * la; c.scale(s, s)
        anton(c, P["label"], 0, 0, 78, col, la, align="l"); c.restore()
    # counter (top right)
    cnt = spec.get("counter")
    if cnt and t >= T_LAB:
        v0, v1 = P["val"]; v = lerp(v0, v1, prog)
        anton(c, fmt(v, cnt["kind"]), 1010, top + 100, 72, col, la, align="r")
        sans(c, P.get("vlabel", cnt["label"]), 900, top + 140, 26, INK, la * 0.8)
    # prop
    px = 640
    if t < P0:
        PROPS[spec.get("start", "none")](c, px, g, 1.0, t, **spec.get("start_kw", {}))
    elif t < REVEAL:
        kw = dict(P.get("act_kw", {}));
        if "prog" in PROPS[P["act"]].__code__.co_varnames: kw.setdefault("prog", prog)
        if P["act"] == "jar": kw["fill"] = lerp(*P.get("fill", (0, 1)), prog)
        PROPS[P["act"]](c, px, g, 1.0, t, **kw)
    else:
        kw = dict(P.get("end_kw", {}))
        if P["end"] == "jar": kw["fill"] = P.get("fill", (0, 1))[1]
        sc = 0.6 + 0.4 * rev
        c.save(); c.translate(px, g); c.scale(sc, sc); c.translate(-px, -g)
        PROPS[P["end"]](c, px, g, 1.0, t, **kw); c.restore()
    # characters
    couple = spec.get("couple", False)
    end_pose = P.get("end_pose", "cheer" if good else "sad")
    hx = 190 if couple else 250
    bob = math.sin(t * 6) * 3 if P0 <= t < REVEAL else 0
    heads = {}
    if t < REVEAL:
        arms = P.get("arms", (60, -20)) if t >= P0 else (22, -22)
        heads["him"] = figure(c, hx, g + bob, "him", 1.2, arms=arms)
        if couple: heads["her"] = figure(c, hx + 150, g, "her", 1.2, face=-1, arms=(22, -22))
    else:
        if end_pose == "cheer":
            a = (160 + math.sin(t * 8) * 10, -160 - math.sin(t * 8) * 10)
            heads["him"] = figure(c, hx + (40 if couple else 0), g, "him", 1.2, arms=a)
            if couple:
                heads["her"] = figure(c, hx + 120, g, "her", 1.2, face=-1, arms=(-60, -22))
                heart(c, hx + 80, g - 330 + math.sin(t * 3) * 6, 1.6 * rev)
        elif end_pose == "sit":
            heads["him"] = figure(c, hx, g, "him", 1.2, sitting=True, sad=True, arms=(40, -40))
            if couple: heads["her"] = figure(c, hx + 140 + 120 * rev, g, "her", 1.2, sad=True, face=1)
        else:
            heads["him"] = figure(c, hx, g, "him", 1.2, sad=True, arms=(10, -10))
            if couple: heads["her"] = figure(c, hx + 140 + 140 * rev, g, "her", 1.2, sad=True, face=1)
    # bubbles
    for who, t0, t1, txt in P.get("bubbles", []):
        if who in heads: bubble(c, txt, heads[who][0], heads[who][1], win(t, t0, t1, 0.2), 30)

def make_draw(spec):
    def draw(c, t):
        c.set_source_rgb(*PAPER); c.paint()
        # top text
        if t < END:
            anton(c, typed(spec["hook1"], t, 0.0, 30), W / 2, 215, 76)
            if spec.get("hook2"): sans(c, typed(spec["hook2"], t, 0.6, 30), W / 2, 285, 40, RED)
        else:
            p1, p2 = ease((t - END) / 0.4), ease((t - END - 1.0) / 0.4)
            anton(c, spec["end1"], W / 2, 205, 64, INK, p1)
            anton(c, spec["end2"], W / 2, 290, 64, GREEN, p2)
        panel(c, t, spec, "A")
        c.new_path(); c.set_source_rgb(*INK); c.set_line_width(3); c.move_to(60, MID); c.line_to(W - 60, MID); c.stroke()
        tl = spec.get("timeline")
        if tl and t >= P0 - 0.3:
            name, a, b = tl; v = int(lerp(a, b, ease_io(clamp((t - P0) / (P1 - P0)))))
            s = f"{name} {v}"; c.select_font_face("Anton"); c.set_font_size(38); e = c.text_extents(s)
            c.new_path(); rrect(c, W / 2 - e[4] / 2 - 28, MID - 34, e[4] + 56, 66, 33); c.set_source_rgb(*INK); c.fill()
            anton(c, s, W / 2, MID + 14, 38, (1, 1, 1))
        panel(c, t, spec, "B")
        if spec.get("note"): sans(c, spec["note"], W / 2, 1600, 21, INK, 0.6, bold=False)
        if t >= END + 2.0:
            a = ease((t - END - 2.0) / 0.4)
            c.new_path(); s = spec.get("cta", "WHICH PATH ARE YOU ON?"); c.select_font_face("Anton"); c.set_font_size(46); e = c.text_extents(s)
            rrect(c, W / 2 - e[4] / 2 - 36, 1665, e[4] + 72, 84, 42); c.set_source_rgba(*INK, a); c.fill()
            anton(c, s, W / 2, 1724, 46, (1, 1, 1), a)
        sans(c, "@twopath.stories", W / 2, 1820, 26, INK, 0.55)
        grain(c, 0.6)
    return draw

def sfx_for(spec):
    sf = [(0.05, "tap"), (T_LAB, "pop"), (T_LAB + 0.1, "pop"), (REVEAL, "whoosh"), (REVEAL + 0.4, "ding"), (END, "tap")]
    if spec.get("timeline"):
        sf += [(P0 + (P1 - P0) * k / 10, "tick") for k in range(11)]
    for side in "AB":
        for _, t0, _, _ in spec[side].get("bubbles", []): sf.append((t0, "pop"))
    return sf

def build(spec, out):
    render(make_draw(spec), DUR, out, sfx_for(spec))
