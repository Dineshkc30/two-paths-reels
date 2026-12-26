"""Shared kit for stick-figure reels (1080x1920, no voice)."""
import cairocffi as cairo, numpy as np, subprocess, math, wave, os, sys

W, H, FPS = 1080, 1920, 30
INK = (0.08, 0.08, 0.09)
FONT = "Inter"
PAPER = (0.88, 0.85, 0.78)
NIGHT = (0.10, 0.13, 0.22)

def clamp(x, a=0.0, b=1.0): return max(a, min(b, x))
def ease(x): x = clamp(x); return 1 - (1 - x) ** 3
def ease_in(x): x = clamp(x); return x * x
def ease_io(x): x = clamp(x); return x * x * (3 - 2 * x)
def lerp(a, b, p): return a + (b - a) * p
def lerpc(c1, c2, p): return tuple(lerp(a, b, p) for a, b in zip(c1, c2))
def win(t, a, b, fade=0.2):  # 0..1 visibility inside [a,b]
    return clamp((t - a) / fade) * (1 - clamp((t - (b - fade)) / fade))

def font(c, size, bold=True, mono=False):
    c.select_font_face("DejaVu Sans Mono" if mono else FONT, cairo.FONT_SLANT_NORMAL,
                       cairo.FONT_WEIGHT_BOLD if bold else cairo.FONT_WEIGHT_NORMAL)
    c.set_font_size(size)

def rrect(c, x, y, w, h, r):
    c.new_sub_path()
    c.arc(x + w - r, y + r, r, -math.pi/2, 0); c.arc(x + w - r, y + h - r, r, 0, math.pi/2)
    c.arc(x + r, y + h - r, r, math.pi/2, math.pi); c.arc(x + r, y + r, r, math.pi, 3*math.pi/2)
    c.close_path()

def text_c(c, txt, cx, y, size, col=INK, a=1.0, bold=True, mono=False):
    font(c, size, bold, mono); e = c.text_extents(txt)
    c.set_source_rgba(*col, a); c.move_to(cx - e[4] / 2 - e[0], y); c.show_text(txt)
    return e[4]

def typed(text, t, start, cps=20):
    n = int(clamp((t - start) * cps, 0, len(text)))
    return text[:n]

def wrap(c, text, maxw):
    words, lines, cur = text.split(), [], ""
    for w in words:
        tt = (cur + " " + w).strip()
        if c.text_extents(tt)[4] > maxw and cur: lines.append(cur); cur = w
        else: cur = tt
    lines.append(cur); return lines

# ---------- paper texture ----------
_rng = np.random.default_rng(1)
_n = _rng.normal(0, 1, (H // 8, W // 8)).astype(np.float32)
_n = np.kron(_n, np.ones((8, 8), np.float32)) * 0.6 + _rng.normal(0, 1, (H, W)).astype(np.float32) * 0.35
_n = ((_n - _n.min()) / (_n.max() - _n.min()) * 38).astype(np.uint8)
_buf = np.zeros((H, W, 4), np.uint8); _buf[..., 3] = _n
PAPER_TEX = cairo.ImageSurface.create_for_data(bytearray(_buf.tobytes()), cairo.FORMAT_ARGB32, W, H, W * 4)

def grain(c, amount=1.0):
    c.set_source_surface(PAPER_TEX); c.paint_with_alpha(amount)

# ---------- stick figure (drawn with feet at (x, g)) ----------
def figure(c, x, g, kind="him", s=1.0, sitting=False, arms=(22, -22), sad=False, walk=None,
           face=1, alpha=1.0, glasses=False, ink=INK, dress=(0.93, 0.66, 0.16), headfill=(0.98, 0.97, 0.94),
           carry=None, lean=0):
    """kind: him / her. arms: degrees from straight down (positive = forward/right). face: 1 right, -1 left.
    carry: callable(c, hand_x, hand_y) drawn at hands. Returns head-top point."""
    c.save(); c.translate(x, g); c.scale(s * face, s)
    c.push_group()
    c.set_source_rgb(*ink); c.set_line_width(7); c.set_line_cap(cairo.LINE_CAP_ROUND)
    def limb(x0, y0, ang, L):
        a = math.radians(ang); x1, y1 = x0 + math.sin(a) * L, y0 + math.cos(a) * L
        c.move_to(x0, y0); c.line_to(x1, y1); c.stroke(); return x1, y1
    if sitting:
        hip = -30
        c.move_to(0, hip); c.line_to(38, -52); c.line_to(70, 0); c.stroke()
        c.move_to(0, hip); c.line_to(30, -46); c.line_to(58, 0); c.stroke()
    else:
        hip = -78
        if kind != "her":
            sw = 24 * math.sin(walk) if walk is not None else 12
            limb(0, hip, sw, 80); limb(0, hip, -sw, 80)
    sh = hip - (78 if kind == "her" else 88)
    if sad: sh += 6
    hx, hy = (8 if sad else 0) + lean, sh - 34
    if kind == "her":
        top, bot = sh + 4, (hip + 18 if not sitting else hip + 6)
        c.move_to(-9 + lean * .5, top); c.line_to(9 + lean * .5, top); c.line_to(40, bot); c.line_to(-40, bot); c.close_path()
        c.set_source_rgb(*dress); c.fill_preserve(); c.set_source_rgb(*ink); c.set_line_width(4); c.stroke(); c.set_line_width(7)
        if not sitting:
            sw = 18 * math.sin(walk) if walk is not None else 5
            limb(-14, bot, sw, 62); limb(14, bot, -sw, 62)
        c.move_to(hx - 26, hy - 4); c.curve_to(hx - 30, hy - 40, hx + 28, hy - 44, hx + 24, hy - 6)
        c.line_to(hx + 30, hy + 52); c.line_to(hx + 12, hy + 50); c.line_to(hx + 12, hy + 6)
        c.line_to(hx - 14, hy + 4); c.line_to(hx - 28, hy + 48); c.line_to(hx - 36, hy + 46); c.close_path()
        c.set_source_rgb(*ink); c.fill()
    else:
        c.move_to(0, hip); c.line_to(hx * 0.9, sh); c.stroke()
    c.set_source_rgb(*ink); c.set_line_width(7)
    ax, ay = hx * 0.9, sh + 8
    if arms is None and walk is not None:
        arms = (-22 * math.sin(walk), 22 * math.sin(walk))
    if carry is not None:
        h1 = limb(ax, ay, 115, 62); limb(ax, ay, 95, 66)
        c.save(); carry(c, h1[0], h1[1]); c.restore()
    else:
        limb(ax, ay, arms[0], 74); limb(ax, ay, arms[1], 74)
    c.arc(hx, hy, 27, 0, 2 * math.pi); c.set_source_rgb(*headfill); c.fill_preserve()
    c.set_source_rgb(*ink); c.set_line_width(6); c.stroke()
    if glasses:
        c.rectangle(hx - 22, hy - 10, 44, 14); c.fill()
    else:
        c.arc(hx + 8, hy - 4, 3.5, 0, 2 * math.pi); c.fill()
        if kind == "her": c.arc(hx - 6, hy - 4, 3.5, 0, 2 * math.pi); c.fill()
    c.set_line_width(3.5)
    if sad: c.arc_negative(hx + 2, hy + 16, 8, -0.3, -math.pi + 0.3)
    else: c.arc(hx + 2, hy + 6, 8, 0.4, math.pi - 0.4)
    c.stroke()
    c.pop_group_to_source(); c.paint_with_alpha(alpha)
    c.restore()
    return x + hx * s * face, g + (hy - 27) * s

def bubble(c, text, ax, ay, p, size=32, maxw=430, red=False):
    if p <= 0: return
    font(c, size)
    lines = wrap(c, text, maxw)
    tw = max(c.text_extents(l)[4] for l in lines)
    lh = size * 1.3
    bw, bh = tw + 50, len(lines) * lh + 28
    bx = clamp(ax - bw / 2, 30, W - 30 - bw); by = ay - 60 - bh
    c.save(); c.translate(ax, ay - 30); sc = 0.4 + 0.6 * ease(p); c.scale(sc, sc); c.translate(-ax, -(ay - 30))
    a = ease(p)
    tx = clamp(ax, bx + 26, bx + bw - 26)
    c.move_to(tx - 13, by + bh - 3); c.line_to(ax, ay - 8); c.line_to(tx + 13, by + bh - 3); c.close_path()
    c.set_source_rgba(1, 1, 1, a); c.fill_preserve(); c.set_source_rgba(*INK, a); c.set_line_width(4); c.stroke()
    rrect(c, bx, by, bw, bh, 14); c.set_source_rgba(1, 1, 1, a); c.fill_preserve()
    c.set_source_rgba(*INK, a); c.stroke()
    c.set_source_rgba(1, 1, 1, a); c.rectangle(tx - 10, by + bh - 6, 20, 8); c.fill()
    col = (0.78, 0.10, 0.10) if red else INK
    for k, l in enumerate(lines):
        e = c.text_extents(l); c.set_source_rgba(*col, a)
        c.move_to(bx + (bw - e[4]) / 2, by + 14 + size + k * lh - 4); c.show_text(l)
    c.restore()

def heart(c, x, y, s, col=(0.86, 0.14, 0.16), a=1.0):
    if s <= 0.01: return
    c.save(); c.translate(x, y); c.scale(s, s)
    c.move_to(0, 12); c.curve_to(-26, -6, -14, -28, 0, -14); c.curve_to(14, -28, 26, -6, 0, 12)
    c.set_source_rgba(*col, a); c.fill(); c.restore()

def ground(c, g, x0=0, x1=W, col=INK, tufts=True):
    c.set_source_rgb(*col); c.set_line_width(6); c.move_to(x0, g); c.line_to(x1, g); c.stroke()
    if tufts:
        c.set_line_width(3)
        for gx in range(int(x0) + 30, int(x1), 95):
            c.move_to(gx, g); c.line_to(gx - 6, g - 15); c.move_to(gx + 6, g); c.line_to(gx + 8, g - 17); c.stroke()

def panel_label(c, txt, y, col=INK, a=1.0, size=40):
    text_c(c, txt, W / 2, y, size, col, a, mono=True)

def coin(c, x, y, r=16, a=1.0):
    c.new_path(); c.arc(x, y, r, 0, 2 * math.pi); c.set_source_rgba(0.96, 0.74, 0.20, a); c.fill_preserve()
    c.set_source_rgba(*INK, a); c.set_line_width(3); c.stroke()
    font(c, r * 1.1); e = c.text_extents("£"); c.move_to(x - e[4] / 2 - e[0], y + e[3] / 2); c.show_text("£")

def money(v): return f"£{int(round(v)):,}"

# ---------- render ----------
def render(draw, dur, out, sfx=()):
    """draw(c, t). sfx: list of (time, kind) kind in pop/tap/ding/whoosh/crash/tick."""
    surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H); c = cairo.Context(surf)
    stills = os.environ.get("STILLS")
    if stills:
        base = os.path.splitext(out)[0]
        for s in [float(x) for x in stills.split(",")]:
            c.save(); draw(c, s); c.restore(); surf.write_to_png(f"{base}_still_{s}.png")
        return
    tmp = out + ".silent.mp4"
    ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "bgra", "-s", f"{W}x{H}",
                           "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "veryfast", "-crf", "20",
                           "-pix_fmt", "yuv420p", tmp], stdin=subprocess.PIPE)
    for f in range(int(dur * FPS)):
        c.save(); draw(c, f / FPS); c.restore(); surf.flush(); ff.stdin.write(bytes(surf.get_data()))
    ff.stdin.close(); ff.wait()
    SR = 44100; au = np.zeros(int((dur + 2) * SR), np.float32); r = np.random.default_rng(7)
    def add(t0, sig):
        i = int(t0 * SR)
        if i < len(au): au[i:i + len(sig)] += sig[:len(au) - i]
    def tt(d): return np.arange(int(d * SR)) / SR
    a = tt(0.08); POP = (np.sin(2*np.pi*(900 - 3000*a)*a) * np.exp(-a*50) * 0.35)
    a = tt(0.12); TAP = (r.normal(0, 1, len(a)) * np.exp(-a*60) * 0.3 + np.sin(2*np.pi*140*a) * np.exp(-a*30) * 0.45)
    a = tt(0.5); DING = (np.sin(2*np.pi*1320*a) + 0.5*np.sin(2*np.pi*1980*a)) * np.exp(-a*7) * 0.22
    a = tt(0.04); TICK = np.sin(2*np.pi*2000*a) * np.exp(-a*120) * 0.15
    wn = np.convolve(r.normal(0, 1, int(1.2 * SR)), np.ones(150) / 150, "same") * 4
    WHOOSH = wn * np.sin(np.linspace(0, np.pi, len(wn))) * 0.5
    a = tt(1.0); CRASH = r.normal(0, 1, len(a)) * np.exp(-a*4) * 0.35
    lib = dict(pop=POP, tap=TAP, ding=DING, tick=TICK, whoosh=WHOOSH, crash=CRASH)
    for t0, k in sfx: add(t0, lib[k].astype(np.float32))
    au = np.clip(au[:int(dur * SR)], -1, 1)
    wav = out + ".wav"
    with wave.open(wav, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((au * 32767).astype(np.int16).tobytes())
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", tmp, "-i", wav, "-map", "0:v", "-map", "1:a",
                    "-c:v", "copy", "-c:a", "aac", "-b:a", "128k", "-shortest", out], check=True)
    os.remove(tmp); os.remove(wav)
    print("rendered", out)
