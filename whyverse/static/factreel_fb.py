"""Whyverse static "photo + words" fact reel, FULL-BLEED version (Gartal 2026-11-30 "FULL-SCREEN PHOTOS" rule).

python3 whyverse/static/factreel_fb.py out.mp4 spec.json [preview_dir]

spec: hook, hook_sub, beats[], credit, cta, seed, photos: [{"file":..., "cx":0.5, "cy":0.5, "from_beat":0}, ...]
Each photo fills the whole 1080x1920 frame (crop to 9:16, slow Ken-Burns 1.00->1.12), hard cut when its beat starts.
Text layout and timing = factreel.py (safe zones): wordmark y110, hook y190+, coral pill y1188, beats y1272 (x 70..890),
credit y1495, CTA in the last 2.2 s. Dark gradients top and bottom keep text readable. Quiet ambience bed, no music.
"""
import json, os, subprocess, sys, tempfile
from PIL import Image, ImageDraw, ImageOps
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from factreel import (W, H, FPS, NAVY, GOLD, CORAL, WHITE, MUTED, SAFE_X0, SAFE_W, F, wrap, ease,  # noqa: E402
                      ambience, lines_block, fadec)

MUTED_L = (215, 220, 240)


def fill(photo, over=1.12):
    """Scale so the photo covers a (W*over x H*over) window; keep the whole scaled image (for pans)."""
    im = ImageOps.exif_transpose(Image.open(photo)).convert("RGB")
    tw, th = int(W * over) + 2, int(H * over) + 2
    s = max(tw / im.width, th / im.height)
    return im.resize((int(im.width * s) + 1, int(im.height * s) + 1), Image.LANCZOS)


def shade():
    m = Image.new("L", (W, H), 0); d = ImageDraw.Draw(m)
    for y in range(H):
        a = 0
        if y < 700: a = 215 * (1 - y / 700) ** 1.2 + 25
        elif y > 1050: a = min(225, max(25, 235 * ((y - 1050) / 600) ** 0.9))
        else: a = 25
        d.line([(0, y), (W, y)], fill=int(a))
    return m


def build(out, c, previews=None):
    beats = c["beats"]
    HK, OUT = c.get("hook_dur", 1.2), c.get("out_dur", 2.2)
    BT = [max(2.6, 0.25 * len(b.split()) + 0.6) for b in beats]
    ST = [sum(BT[:j]) for j in range(len(beats))]
    dur = HK + sum(BT) + OUT
    phs = [(p.get("from_beat", 0), fill(p["file"]), p) for p in c["photos"]]
    starts = [0.0 if (fb <= 0 and n == 0) else HK + ST[fb] for n, (fb, _, _) in enumerate(phs)]
    ends = starts[1:] + [dur]
    sh = shade(); black = Image.new("RGB", (W, H), (4, 6, 18))
    tmp = tempfile.mkdtemp()
    fh, fs, fb_, fp = F("Black", 170), F("Bold", 50), F("Bold", 52), F("Black", 38)
    fsm = F("Medium", 30)
    for i in range(int(round(dur * FPS))):
        t = i / FPS
        k_ph = max(j for j in range(len(phs)) if starts[j] <= t + 1e-6)
        _, src, pp = phs[k_ph]; u = (t - starts[k_ph]) / max(0.1, ends[k_ph] - starts[k_ph])
        z = 1.12 - 0.12 * u if k_ph % 2 else 1.0 + 0.12 * u      # alternate push-in / pull-out
        ww, wh = W * 1.12 / z, H * 1.12 / z                       # window in scaled-photo pixels
        cx = pp.get("cx", 0.5) + (pp.get("cx_to", pp.get("cx", 0.5)) - pp.get("cx", 0.5)) * ease(u)
        cy = pp.get("cy", 0.5)
        x0, y0 = (src.width - ww) * cx, (src.height - wh) * cy
        fr = src.crop((int(x0), int(y0), int(x0 + ww), int(y0 + wh))).resize((W, H), Image.BILINEAR)
        fr = Image.composite(black, fr, sh)
        d = ImageDraw.Draw(fr)
        wm = "WHYVERSE"; fw = F("Black", 40)
        d.text(((W - d.textlength(wm, font=fw)) / 2, 110), wm, font=fw, fill=GOLD)
        y = lines_block(d, 0, 190, c["hook"], fh, GOLD, W - 120, lh=1.0, center=True)
        lines_block(d, 0, y + 4, c["hook_sub"], fs, WHITE, W - 60, lh=1.15, center=True)
        s = t - HK
        if s >= 0:
            k = max(j for j in range(len(beats)) if ST[j] <= s); sb = s - ST[k]
            a = ease(sb / 0.25)
            if k < len(beats) - 1: a *= 1 - ease((sb - (BT[k] - 0.25)) / 0.25)
            lab = c.get("first_pill", "DID YOU KNOW?") if k == 0 else f"{k + 1}/{len(beats)}"
            pw = d.textlength(lab, font=fp) + 50
            d.rounded_rectangle([SAFE_X0, 1188, SAFE_X0 + pw, 1188 + 62], 31, fill=fadec(CORAL, a, (20, 20, 30)))
            d.text((SAFE_X0 + 25, 1199), lab, font=fp, fill=NAVY)
            ls = wrap(d, beats[k], fb_, SAFE_W)
            for n, ln in enumerate(ls):
                yy = 1272 + (1 - a) * 30 + n * fb_.size * 1.22
                d.text((SAFE_X0 + 2, yy + 3), ln, font=fb_, fill=(0, 0, 0))
                d.text((SAFE_X0, yy), ln, font=fb_, fill=fadec(WHITE, a, (20, 20, 30)))
        lines_block(d, SAFE_X0, 1495, c.get("credit", ""), fsm, MUTED_L, SAFE_W, lh=1.2)
        if t > dur - OUT:
            a = ease((t - (dur - OUT)) / 0.3)
            msg = c.get("cta", "Follow Whyverse for a new \"why\" every day")
            fc = F("Bold", 40); cww = d.textlength(msg, font=fc)
            d.rounded_rectangle([SAFE_X0, 1080, SAFE_X0 + cww + 56, 1080 + 76], 38, fill=fadec(GOLD, a, (20, 20, 30)))
            d.text((SAFE_X0 + 28, 1096), msg, font=fc, fill=NAVY)
        d.rectangle([0, H - 8, W * t / dur, H], fill=GOLD)
        fr.save(f"{tmp}/{i:05d}.jpg", quality=92)
        if previews is not None and i in [int(x * FPS) for x in c.get("preview_at", [0, 3.5, 7, 10.5, dur - 0.6])]:
            os.makedirs(previews, exist_ok=True); fr.save(f"{previews}/f_{t:05.1f}.jpg", quality=85)
    ambience(f"{tmp}/m.wav", dur, c.get("seed", 7))
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", str(FPS), "-i", f"{tmp}/%05d.jpg",
                    "-i", f"{tmp}/m.wav", "-filter:a", "volume=0.9", "-c:v", "libx264", "-pix_fmt", "yuv420p",
                    "-crf", "20", "-c:a", "aac", "-b:a", "128k", "-shortest", "-movflags", "+faststart", out], check=True)
    subprocess.run(["rm", "-rf", tmp])
    return dur


if __name__ == "__main__":
    spec = json.load(open(sys.argv[2]))
    print(build(sys.argv[1], spec, sys.argv[3] if len(sys.argv) > 3 else None))
