# Adds the "tiles" transition (azulejo wall: every tile flips from the old picture to the new one) and a "range" render mode
# to the vendored, git-ignored engine copy. Run once after copying the engine: python3 tools/patch_engine.py
import os
F = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'film', 'engine')
p = F + '/video/shots.js'; s = open(p).read()
if "case 'tiles'" not in s:
    a = "      case 'fade': {"
    b = """      case 'tiles': {
        const A = buffer(0), B = buffer(1); drawFrom(A.getContext('2d')); drawTo(B.getContext('2d'));
        const T = 120, s = G.scale || 1, sw = 0.42; ctx.fillStyle = '#24407C'; ctx.fillRect(0, 0, W, H);
        for (let j = 0; j < 9; j++) for (let i = 0; i < 16; i++) {
          const o = dir === 'right' ? 1 - i / 15 : dir === 'up' ? 1 - j / 8 : dir === 'down' ? j / 8 : dir === 'out' ? Math.hypot(i - 7.5, (j - 4) * 1.4) / 9.4 : (i / 15) * 0.75 + (j / 8) * 0.25;
          const q = clamp((p - o * (1 - sw) * 0.94 - U.hash(i, j, 3) * 0.035) / sw), c = Math.abs(Math.cos(q * Math.PI)); const src = q < 0.5 ? A : B; const w = Math.max(1.2, T * c);
          ctx.drawImage(src, i * T * s, j * T * s, T * s, T * s, i * T + (T - w) / 2, j * T, w, T);
          if (c < 0.98) { ctx.fillStyle = q < 0.5 ? `rgba(10,25,70,${0.4 * (1 - c)})` : `rgba(255,255,255,${0.5 * (1 - c)})`; ctx.fillRect(i * T + (T - w) / 2, j * T, w, T); }
        }
        return;
      }
"""
    assert a in s; s = s.replace(a, b + a, 1).replace("paper: 0.6 }", "paper: 0.6, tiles: 0.9 }", 1); open(p, 'w').write(s)
p = F + '/render.js'; s = open(p).read()
if "mode === 'range'" not in s:
    a = "  } else if (mode === 'video') {"
    b = "  } else if (mode === 'range') {\n    const f0 = parseInt(args[0], 10), f1 = parseInt(args[1], 10);\n    const { frames, secs } = await renderRange(f0, f1, 2, path.join(OUT, args[2]));\n    console.log(`range ${f0}-${f1} done in ${secs.toFixed(1)}s (${frames} frames)`);\n"
    assert a in s; s = s.replace(a, b + a, 1); c = "'clip', 'video', 'preview', 'cast'].includes(mode)"; assert c in s
    s = s.replace(c, "'clip', 'video', 'range', 'preview', 'cast'].includes(mode)"); open(p, 'w').write(s)
print('engine patched')
