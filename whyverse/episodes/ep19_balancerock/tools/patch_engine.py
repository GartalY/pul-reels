# Adds the "squeegee" transition (a silkscreen pull: four ink stripes sweep over the old picture and leave the new one) and a "range" render mode
# to the vendored, git-ignored engine copy. Run once after copying the engine: python3 tools/patch_engine.py
import os
F = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'film', 'engine')
p = F + '/video/shots.js'; s = open(p).read()
if "case 'squeegee'" not in s:
    a = "      case 'fade': {"
    b = """      case 'squeegee': {
        drawFrom(ctx); const q = clamp(p), e = q < 0.5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2, sk = 170, bw = 250, cols = ['#1C2733', '#DE6234', '#EBAA3B', '#F4E8CB'];
        const L = dir === 'right' ? -1 : 1, x = -sk - 20 + e * (W + bw + sk * 2 + 40);
        const X = (v) => (L > 0 ? v : W - v); const quad = (a0, a1) => { ctx.beginPath(); ctx.moveTo(X(a0 + sk / 2), -10); ctx.lineTo(X(a1 + sk / 2), -10); ctx.lineTo(X(a1 - sk / 2), H + 10); ctx.lineTo(X(a0 - sk / 2), H + 10); ctx.closePath(); };
        ctx.save(); quad(-2000, x - bw + 2); ctx.clip(); drawTo(ctx); ctx.restore();
        cols.forEach((c, i) => { ctx.fillStyle = c; quad(x - bw * (i + 1) / 4 - 1, x - bw * i / 4); ctx.fill(); });
        return;
      }
"""
    assert a in s; s = s.replace(a, b + a, 1).replace("paper: 0.6 }", "paper: 0.6, squeegee: 0.75 }", 1); open(p, 'w').write(s)
p = F + '/render.js'; s = open(p).read()
if "mode === 'range'" not in s:
    a = "  } else if (mode === 'video') {"
    b = "  } else if (mode === 'range') {\n    const f0 = parseInt(args[0], 10), f1 = parseInt(args[1], 10);\n    const { frames, secs } = await renderRange(f0, f1, 2, path.join(OUT, args[2]));\n    console.log(`range ${f0}-${f1} done in ${secs.toFixed(1)}s (${frames} frames)`);\n"
    assert a in s; s = s.replace(a, b + a, 1); c = "'clip', 'video', 'preview', 'cast'].includes(mode)"; assert c in s
    s = s.replace(c, "'clip', 'video', 'range', 'preview', 'cast'].includes(mode)"); open(p, 'w').write(s)
print('engine patched')
