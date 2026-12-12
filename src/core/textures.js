import * as THREE from 'three';
import { mulberry32, valueNoise } from './utils.js';

const cache = new Map();

function canvas(size) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  return c;
}

function shade(hex, amt) {
  const c = new THREE.Color(hex);
  const hsl = {};
  c.getHSL(hsl);
  c.setHSL(hsl.h, hsl.s, Math.min(1, Math.max(0, hsl.l + amt)));
  return '#' + c.getHexString();
}

function noiseOverlay(ctx, size, rng, alpha = 0.16, count = 6000, light = true) {
  for (let i = 0; i < count; i++) {
    const x = rng() * size, y = rng() * size;
    const a = rng() * alpha;
    ctx.fillStyle = light ? `rgba(255,240,215,${a})` : `rgba(0,0,0,${a})`;
    ctx.fillRect(x, y, 1 + rng() * 2, 1 + rng() * 2);
  }
}

function finish(c, { repeat = 1, srgb = true } = {}) {
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

export function stoneTexture(repeat = 1, tint = '#77746c') {
  const key = `stone-${repeat}-${tint}`;
  if (cache.has(key)) return cache.get(key);
  const S = 512, c = canvas(S), ctx = c.getContext('2d');
  const rng = mulberry32(7);
  ctx.fillStyle = '#3a3833';
  ctx.fillRect(0, 0, S, S);
  const rows = 9;
  const h = S / rows;
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (h * 1.1);
    for (let x = -h * 2; x < S + h; x += h * 2.2) {
      const v = 0.78 + rng() * 0.32;
      const col = new THREE.Color(tint).multiplyScalar(v);
      ctx.fillStyle = '#' + col.getHexString();
      const bx = x + off + 3 + rng() * 3, by = r * h + 3 + rng() * 2;
      const bw = h * 2.2 - 6 - rng() * 4, bh = h - 5;
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 2 + rng() * 2);
      ctx.fill();
      // top highlight
      ctx.fillStyle = `rgba(255,240,210,${0.05 + rng() * 0.05})`;
      ctx.fillRect(bx + 3, by + 2, bw - 6, 2);
      // cracks
      if (rng() < 0.35) {
        ctx.strokeStyle = 'rgba(20,18,15,.45)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        let px = bx + rng() * bw, py = by + rng() * bh;
        ctx.moveTo(px, py);
        for (let k = 0; k < 3; k++) { px += (rng() - 0.5) * 20; py += rng() * 8; ctx.lineTo(px, py); }
        ctx.stroke();
      }
    }
  }
  noiseOverlay(ctx, S, rng, 0.13, 5000);
  noiseOverlay(ctx, S, rng, 0.12, 4000, false);
  const tex = finish(c, { repeat });
  cache.set(key, tex);
  return tex;
}

export function cobbleTexture(repeat = 1) {
  const key = `cobble-${repeat}`;
  if (cache.has(key)) return cache.get(key);
  const S = 512, c = canvas(S), ctx = c.getContext('2d');
  const rng = mulberry32(21);
  ctx.fillStyle = '#2c2a25';
  ctx.fillRect(0, 0, S, S);
  for (let i = 0; i < 900; i++) {
    const x = rng() * S, y = rng() * S;
    const r = 5 + rng() * 11;
    const v = 0.7 + rng() * 0.5;
    const col = new THREE.Color('#6b685f').multiplyScalar(v);
    ctx.fillStyle = '#' + col.getHexString();
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * (0.6 + rng() * 0.4), rng() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = `rgba(255,240,215,${0.04 + rng() * 0.05})`;
    ctx.beginPath();
    ctx.ellipse(x - r * 0.2, y - r * 0.25, r * 0.5, r * 0.3, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  noiseOverlay(ctx, S, rng, 0.12, 5000);
  const tex = finish(c, { repeat });
  cache.set(key, tex);
  return tex;
}

export function woodTexture(repeat = 1, vertical = true, tint = '#5a4630') {
  const key = `wood-${repeat}-${vertical}-${tint}`;
  if (cache.has(key)) return cache.get(key);
  const S = 512, c = canvas(S), ctx = c.getContext('2d');
  const rng = mulberry32(33);
  ctx.fillStyle = tint;
  ctx.fillRect(0, 0, S, S);
  const planks = 6, w = S / planks;
  for (let p = 0; p < planks; p++) {
    const v = 0.8 + rng() * 0.35;
    ctx.fillStyle = '#' + new THREE.Color(tint).multiplyScalar(v).getHexString();
    if (vertical) ctx.fillRect(p * w + 2, 0, w - 4, S);
    else ctx.fillRect(0, p * w + 2, S, w - 4);
    // grain
    for (let g = 0; g < 26; g++) {
      ctx.strokeStyle = `rgba(20,12,6,${0.08 + rng() * 0.16})`;
      ctx.lineWidth = 0.7 + rng();
      ctx.beginPath();
      if (vertical) {
        const x = p * w + 4 + rng() * (w - 8);
        ctx.moveTo(x, 0);
        for (let y = 0; y < S; y += 26) ctx.lineTo(x + Math.sin(y * 0.02 + g) * 2 + (rng() - .5) * 1.5, y);
      } else {
        const y = p * w + 4 + rng() * (w - 8);
        ctx.moveTo(0, y);
        for (let x = 0; x < S; x += 26) ctx.lineTo(x, y + Math.sin(x * 0.02 + g) * 2 + (rng() - .5) * 1.5);
      }
      ctx.stroke();
    }
    // nails
    ctx.fillStyle = 'rgba(20,18,16,.8)';
    if (vertical) { ctx.beginPath(); ctx.arc(p * w + w * 0.5, 30, 2.3, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(p * w + w * 0.5, S - 30, 2.3, 0, 7); ctx.fill(); }
  }
  noiseOverlay(ctx, S, rng, 0.09, 3000);
  const tex = finish(c, { repeat });
  cache.set(key, tex);
  return tex;
}

export function slateTexture(repeat = 1) {
  const key = `slate-${repeat}`;
  if (cache.has(key)) return cache.get(key);
  const S = 512, c = canvas(S), ctx = c.getContext('2d');
  const rng = mulberry32(55);
  ctx.fillStyle = '#232529';
  ctx.fillRect(0, 0, S, S);
  const rows = 12, rh = S / rows;
  for (let r = 0; r < rows; r++) {
    const cols = 12;
    const off = (r % 2) * (S / cols / 2);
    for (let i = -1; i < cols + 1; i++) {
      const x = i * (S / cols) + off;
      const v = 0.6 + rng() * 0.5;
      ctx.fillStyle = '#' + new THREE.Color('#4d5158').multiplyScalar(v).getHexString();
      ctx.beginPath();
      ctx.roundRect(x + 1, r * rh + 1, S / cols - 2, rh - 1, 3);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.035)';
      ctx.fillRect(x + 3, r * rh + 2, S / cols - 8, 2);
    }
  }
  noiseOverlay(ctx, S, rng, 0.1, 3000);
  const tex = finish(c, { repeat });
  cache.set(key, tex);
  return tex;
}

export function groundTexture(repeat = 1, palette = 'forest') {
  const key = `ground-${repeat}-${palette}`;
  if (cache.has(key)) return cache.get(key);
  const S = 512, c = canvas(S), ctx = c.getContext('2d');
  const img = ctx.createImageData(S, S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const n = valueNoise(x * 0.03, y * 0.03) * 0.5 + valueNoise(x * 0.11, y * 0.11) * 0.3 + valueNoise(x * 0.4, y * 0.4) * 0.2;
    let r, g, b;
    if (palette === 'forest') { r = 38 + n * 32; g = 40 + n * 30; b = 28 + n * 18; }
    else if (palette === 'mud') { r = 41 + n * 30; g = 35 + n * 24; b = 28 + n * 18; }
    else if (palette === 'ruin') { r = 45 + n * 32; g = 43 + n * 30; b = 40 + n * 26; }
    else { r = 48 + n * 28; g = 43 + n * 24; b = 34 + n * 18; }
    const i = (y * S + x) * 4;
    img.data[i] = r; img.data[i + 1] = g; img.data[i + 2] = b; img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const rng = mulberry32(77);
  // moss / pebbles
  for (let i = 0; i < 500; i++) {
    const x = rng() * S, y = rng() * S, r = rng() * 3 + 0.5;
    ctx.fillStyle = palette === 'ruin' ? `rgba(90,85,90,${rng() * .4})` : `rgba(${rng() < .5 ? '60,70,45' : '90,80,55'},${rng() * .4})`;
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  }
  // cracks
  ctx.strokeStyle = 'rgba(10,8,6,.35)';
  for (let i = 0; i < 20; i++) {
    ctx.beginPath();
    let x = rng() * S, y = rng() * S;
    ctx.moveTo(x, y);
    for (let k = 0; k < 5; k++) { x += (rng() - .5) * 40; y += (rng() - .5) * 40; ctx.lineTo(x, y); }
    ctx.stroke();
  }
  const tex = finish(c, { repeat });
  cache.set(key, tex);
  return tex;
}

export function metalTexture(repeat = 1, base = '#8a8a90') {
  const key = `metal-${repeat}-${base}`;
  if (cache.has(key)) return cache.get(key);
  const S = 256, c = canvas(S), ctx = c.getContext('2d');
  const rng = mulberry32(91);
  ctx.fillStyle = base; ctx.fillRect(0, 0, S, S);
  for (let i = 0; i < 1400; i++) {
    ctx.strokeStyle = `rgba(${rng() < .5 ? '255,255,255' : '0,0,0'},${rng() * .06})`;
    const y = rng() * S;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(S, y + (rng() - .5) * 6); ctx.stroke();
  }
  // scratches
  for (let i = 0; i < 60; i++) {
    ctx.strokeStyle = `rgba(255,245,230,${rng() * .12})`;
    const x = rng() * S, y = rng() * S;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (rng() - .5) * 30, y + (rng() - .5) * 8); ctx.stroke();
  }
  const tex = finish(c, { repeat });
  cache.set(key, tex);
  return tex;
}

export function radialTexture(color = 'rgba(255,220,160,1)', hard = false) {
  const key = `radial-${color}-${hard}`;
  if (cache.has(key)) return cache.get(key);
  const S = 128, c = canvas(S), ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  g.addColorStop(0, color);
  g.addColorStop(hard ? 0.35 : 0.18, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  cache.set(key, tex);
  return tex;
}

export function smokeTexture(color = '160,160,175') {
  const key = `smoke-${color}`;
  if (cache.has(key)) return cache.get(key);
  const S = 128, c = canvas(S), ctx = c.getContext('2d');
  const rng = mulberry32(12);
  for (let i = 0; i < 16; i++) {
    const x = S * 0.5 + (rng() - 0.5) * S * 0.4;
    const y = S * 0.5 + (rng() - 0.5) * S * 0.4;
    const r = S * (0.16 + rng() * 0.24);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(${color},${0.16 + rng() * 0.12})`);
    g.addColorStop(1, `rgba(${color},0)`);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  cache.set(key, tex);
  return tex;
}

export function runeTexture(kind = 0, color = '#c9a6ff') {
  const key = `rune-${kind}-${color}`;
  if (cache.has(key)) return cache.get(key);
  const S = 256, c = canvas(S), ctx = c.getContext('2d');
  ctx.clearRect(0, 0, S, S);
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.shadowColor = color; ctx.shadowBlur = 12;
  ctx.translate(S / 2, S / 2);
  const rng = mulberry32(100 + kind * 13);
  ctx.beginPath();
  ctx.arc(0, 0, 74, 0, 7);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, 60, 0.3, 2.4);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, 60, 3.6, 5.7);
  ctx.stroke();
  for (let i = 0; i < 7; i++) {
    const a = rng() * Math.PI * 2, r1 = 10 + rng() * 38;
    const x1 = Math.cos(a) * r1, y1 = Math.sin(a) * r1;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x1 + (rng() - .5) * 46, y1 + (rng() - .5) * 46);
    ctx.stroke();
  }
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * Math.PI * 2;
    const x = Math.cos(a) * 30, y = Math.sin(a) * 30;
    i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
  }
  ctx.closePath(); ctx.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  cache.set(key, tex);
  return tex;
}

export function capeTexture(base = '#521512', trim = '#c9a35c') {
  const key = `cape-${base}-${trim}`;
  if (cache.has(key)) return cache.get(key);
  const W = 256, H = 384, c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d');
  const rng = mulberry32(11);

  // Deep oxblood cloth with a soft top-to-bottom falloff.
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, shade(base, 0.08));
  grad.addColorStop(0.45, base);
  grad.addColorStop(1, shade(base, -0.08));
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Vertical folds: alternating ridges and valleys break up the silhouette.
  for (let i = 0; i < 19; i++) {
    const x = (i + 0.5) * W / 19;
    const ridge = i % 2 === 0;
    const fold = ctx.createLinearGradient(x - 9, 0, x + 9, 0);
    fold.addColorStop(0, 'rgba(0,0,0,0)');
    fold.addColorStop(0.5, ridge ? 'rgba(255,196,156,0.075)' : 'rgba(0,0,0,0.10)');
    fold.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = fold;
    ctx.fillRect(x - 9, 0, 18, H);
  }
  // Woven texture.
  for (let i = 0; i < 2200; i++) {
    const a = rng() * 0.05;
    ctx.fillStyle = rng() > 0.5 ? `rgba(255,220,190,${a})` : `rgba(0,0,0,${a})`;
    ctx.fillRect(rng() * W, rng() * H, 1, 1 + rng() * 2);
  }

  // Gold border.
  ctx.strokeStyle = trim;
  ctx.lineWidth = 2.5;
  ctx.strokeRect(10, 12, W - 20, H - 34);
  ctx.strokeStyle = 'rgba(91,58,24,0.75)';
  ctx.lineWidth = 1;
  ctx.strokeRect(14, 16, W - 28, H - 42);

  // Heraldic cross-and-sword sigil.
  const cx = W / 2, cy = 160;
  ctx.strokeStyle = trim;
  ctx.fillStyle = trim;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, 54, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(0,0,0,0.28)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, 46, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = trim;
  ctx.fillStyle = trim;
  // blade with a tapered point
  ctx.beginPath();
  ctx.moveTo(cx - 5, cy - 38);
  ctx.lineTo(cx + 5, cy - 38);
  ctx.lineTo(cx + 5, cy + 24);
  ctx.lineTo(cx, cy + 39);
  ctx.lineTo(cx - 5, cy + 24);
  ctx.closePath();
  ctx.fill();
  // crossguard
  ctx.fillRect(cx - 31, cy - 12, 62, 9);
  ctx.beginPath();
  ctx.arc(cx - 31, cy - 7.5, 4.5, 0, Math.PI * 2);
  ctx.arc(cx + 31, cy - 7.5, 4.5, 0, Math.PI * 2);
  ctx.fill();
  // pommel
  ctx.beginPath();
  ctx.arc(cx, cy + 31, 6, 0, Math.PI * 2);
  ctx.fill();

  // Tattered hem.
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath();
  ctx.moveTo(0, H);
  for (let x = 0; x <= W; x += 10) ctx.lineTo(x, H - 10 - rng() * 26);
  ctx.lineTo(W, H);
  ctx.closePath();
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  cache.set(key, tex);
  return tex;
}

export function bannerTexture(base = '#5a1717', sigilColor = '#c9a35c', sigil = '✠') {
  const key = `banner-${base}-${sigil}`;
  if (cache.has(key)) return cache.get(key);
  const W = 128, H = 256, c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d');
  ctx.fillStyle = base; ctx.fillRect(0, 0, W, H);
  const g = ctx.createLinearGradient(0, 0, W, 0);
  g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(0.4, 'rgba(255,255,255,.05)'); g.addColorStop(1, 'rgba(0,0,0,.5)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = sigilColor; ctx.lineWidth = 2;
  ctx.strokeRect(9, 9, W - 18, H - 22);
  ctx.fillStyle = sigilColor;
  ctx.font = '78px serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.shadowColor = sigilColor; ctx.shadowBlur = 8;
  ctx.fillText(sigil, W / 2, H * 0.42);
  ctx.font = '12px serif';
  ctx.fillText('ABYSSBOUND', W / 2, H * 0.68);
  // tattered bottom
  ctx.globalCompositeOperation = 'destination-out';
  const rng = mulberry32(3);
  ctx.beginPath();
  ctx.moveTo(0, H);
  for (let x = 0; x <= W; x += 8) ctx.lineTo(x, H - 8 - rng() * 22);
  ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  cache.set(key, tex);
  return tex;
}

export function glowTexture() {
  return radialTexture('rgba(255,214,150,0.95)', false);
}

export function dotTexture() {
  return radialTexture('rgba(255,255,255,1)', true);
}

export function particleTexture(color = 'rgba(200,180,255,1)') { return radialTexture(color, false); }

export function makeTextSprite(text, { color = '#e8dcc0', size = 36, glow = null } = {}) {
  const c = document.createElement('canvas');
  const ctx = c.getContext('2d');
  const font = `${size}px Cinzel, serif`;
  ctx.font = font;
  const w = Math.ceil(ctx.measureText(text).width) + 40;
  c.width = w; c.height = size * 2;
  const ctx2 = c.getContext('2d');
  ctx2.font = font;
  ctx2.textAlign = 'center'; ctx2.textBaseline = 'middle';
  if (glow) { ctx2.shadowColor = glow; ctx2.shadowBlur = 18; }
  ctx2.fillStyle = color;
  ctx2.fillText(text, w / 2, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
