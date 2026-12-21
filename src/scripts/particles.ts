// Fluid Lines in particles.
// Thousands of points take their positions and colours from the supplied Fluid Lines artwork
// (sampled from the original image, never redrawn), gather into the ribbon when its frame is
// in view, and drift apart into a quiet field of points as you scroll on. The original artwork
// fades in underneath once the particles have settled, so the approved image is always the
// final state. Off for reduced motion: the static artwork shows instead.

type Shape = { el: HTMLElement; img: HTMLElement | null; u: Float32Array; v: Float32Array; c: Uint8Array; iw: number; ih: number; px: number; py: number; ok: boolean; w: number; buckets: number[][] };

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const canvas = document.querySelector<HTMLCanvasElement>('[data-particles]');

// Start after the page has loaded and the browser is idle, so the animation never delays first paint or input.
const start = () => { if (canvas && !reduce) init(canvas); };
const whenIdle = () => ('requestIdleCallback' in window ? (window as any).requestIdleCallback(start, { timeout: 2500 }) : setTimeout(start, 1200));
if (document.readyState === 'complete') whenIdle(); else addEventListener('load', whenIdle, { once: true });

function init(cv: HTMLCanvasElement) {
  const ctx = cv.getContext('2d', { alpha: true })!;
  const small = innerWidth < 768;
  const N = small ? 1500 : 7000;
  // Phones draw every other frame: the motion is slow, so 30fps looks the same and halves the work.
  const STEP = small ? 2 : 1; let frame = 0;
  const DPR = Math.min(devicePixelRatio || 1, small ? 1.5 : 2);
  let W = 0, H = 0;

  // Star field state
  const sx = new Float32Array(N), sy = new Float32Array(N), sz = new Float32Array(N);
  const x = new Float32Array(N), y = new Float32Array(N), ph = new Float32Array(N);
  const resize = () => {
    W = innerWidth; H = innerHeight;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    cv.style.width = W + 'px'; cv.style.height = H + 'px';
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  };
  resize();
  for (let i = 0; i < N; i++) {
    sx[i] = Math.random() * W; sy[i] = Math.random() * H * 3; sz[i] = .2 + Math.random() * .8;
    x[i] = sx[i]; y[i] = sy[i] % H; ph[i] = Math.random() * Math.PI * 2;
  }
  addEventListener('resize', () => { resize(); shapes.forEach(layout); });

  // Shapes sampled from the artwork
  const shapes: Shape[] = [];
  document.querySelectorAll<HTMLElement>('[data-shape]').forEach((el) => {
    const s: Shape = { el, img: el.querySelector('[data-shape-img]'), u: new Float32Array(N), v: new Float32Array(N), c: new Uint8Array(N), iw: 1, ih: 1, px: 1, py: .5, ok: false, w: 0, buckets: [] };
    const [px, py] = (el.dataset.shapePos || '100% 50%').split(' ').map((p) => parseFloat(p) / 100);
    s.px = px; s.py = py;
    shapes.push(s);
    const im = new Image(); im.decoding = 'async'; im.src = el.dataset.shape!;
    im.onload = () => { sample(s, im); s.ok = true; };
  });

  // Colour buckets: a small palette drawn from the artwork keeps drawing fast.
  const PAL: string[] = [];
  function sample(s: Shape, im: HTMLImageElement) {
    const iw = 360, ih = Math.round(im.naturalHeight / im.naturalWidth * iw);
    const oc = document.createElement('canvas'); oc.width = iw; oc.height = ih;
    const o = oc.getContext('2d', { willReadFrequently: true })!; o.drawImage(im, 0, 0, iw, ih);
    const d = o.getImageData(0, 0, iw, ih).data;
    // Ground colour: the darkest corner region
    let gr = 255, gg = 255, gb = 255;
    for (const [cx, cy] of [[2, 2], [iw - 3, 2], [2, ih - 3], [iw - 3, ih - 3]]) { const k = (cy * iw + cx) * 4; if (d[k] + d[k + 1] + d[k + 2] < gr + gg + gb) { gr = d[k]; gg = d[k + 1]; gb = d[k + 2]; } }
    const cand: number[] = []; const wt: number[] = []; let tot = 0;
    for (let j = 0; j < ih; j++) for (let i = 0; i < iw; i++) {
      const k = (j * iw + i) * 4; const diff = Math.abs(d[k] - gr) + Math.abs(d[k + 1] - gg) + Math.abs(d[k + 2] - gb);
      if (diff > 60) { const w = (diff - 60) ** 1.3; cand.push(k); wt.push(w); tot += w; }
    }
    const cum = new Float32Array(wt.length); let acc = 0; for (let q = 0; q < wt.length; q++) { acc += wt[q]; cum[q] = acc; }
    s.iw = iw; s.ih = ih; s.buckets = [];
    for (let n = 0; n < N; n++) {
      const r = Math.random() * tot; let lo = 0, hi = cum.length - 1;
      while (lo < hi) { const m = (lo + hi) >> 1; if (cum[m] < r) lo = m + 1; else hi = m; }
      const k = cand[lo] ?? 0; const p = k / 4;
      s.u[n] = ((p % iw) + Math.random()) / iw; s.v[n] = (Math.floor(p / iw) + Math.random()) / ih;
      // Quantise colour to a palette entry
      const key = `rgb(${Math.min(255, d[k] + 30) & 0xf0},${Math.min(255, d[k + 1] + 30) & 0xf0},${Math.min(255, d[k + 2] + 30) & 0xf0})`;
      let b = PAL.indexOf(key); if (b < 0) { b = PAL.length; PAL.push(key); }
      s.c[n] = b; (s.buckets[b] ||= []).push(n);
    }
    layout(s);
  }

  // Map normalised artwork coordinates into the frame on screen, like object-fit: cover
  const mapX = new Map<Shape, { sc: number; ox: number; oy: number }>();
  function layout(s: Shape) {
    const r = s.el.getBoundingClientRect();
    const sc = Math.max(r.width / s.iw, r.height / s.ih);
    mapX.set(s, { sc, ox: (r.width - s.iw * sc) * s.px, oy: (r.height - s.ih * sc) * s.py });
  }

  let mx = -9999, my = -9999;
  addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; }, { passive: true });
  document.addEventListener('pointerleave', () => { mx = my = -9999; });

  const born = performance.now();
  let visible = true;
  document.addEventListener('visibilitychange', () => { visible = !document.hidden; if (visible) requestAnimationFrame(tick); });

  function tick(now: number) {
    if (!visible) return;
    if (STEP > 1 && (++frame % STEP)) { requestAnimationFrame(tick); return; }
    const t = (now - born) / 1000;
    const scroll = scrollY;
    ctx.clearRect(0, 0, W, H);

    // Which shape is in view, and how much
    let act: Shape | null = null; let aw = 0; let ar: DOMRect | null = null;
    for (const s of shapes) {
      if (!s.ok) continue;
      const r = s.el.getBoundingClientRect();
      const ov = Math.max(0, Math.min(r.bottom, H) - Math.max(r.top, 0)) / Math.min(r.height, H);
      const target = ov < .35 ? 0 : ov > .8 ? 1 : (ov - .35) / .45;
      s.w += (target - s.w) * .06;
      const intro = Math.min(1, Math.max(0, (t - .3) / 1.6));
      const w = s.w * (s.el.dataset.shapeIntro !== undefined ? intro * intro * (3 - 2 * intro) : 1);
      if (s.img) s.img.style.opacity = String(Math.max(0, (w - .75) / .25) * .9);
      if (w > aw) { aw = w; act = s; ar = r; }
    }
    const m = act ? mapX.get(act) : null;

    const ease = .075;
    for (let i = 0; i < N; i++) {
      // Star position, drifting slowly and moving with the scroll at its depth
      let tx = (sx[i] + Math.sin(t * .05 + ph[i]) * 20) % W;
      let ty = ((sy[i] - scroll * sz[i] * .35) % (H * 3) + H * 3) % (H * 3) - H;
      if (act && m && ar && aw > 0.001) {
        const fx = ar.left + m.ox + act.u[i] * act.iw * m.sc + Math.sin(t * .8 + ph[i]) * 1.2;
        const fy = ar.top + m.oy + act.v[i] * act.ih * m.sc + Math.cos(t * .7 + ph[i]) * 1.2;
        tx += (fx - tx) * aw; ty += (fy - ty) * aw;
      }
      x[i] += (tx - x[i]) * ease; y[i] += (ty - y[i]) * ease;
      const dx = x[i] - mx, dy = y[i] - my, dd = dx * dx + dy * dy;
      if (dd < 8100) { const f = (1 - dd / 8100) * 6; const l = Math.sqrt(dd) || 1; x[i] += dx / l * f; y[i] += dy / l * f; }
    }

    ctx.globalCompositeOperation = 'lighter';
    // Field of points
    const a1 = (1 - aw) * .55;
    if (a1 > .02) {
      ctx.globalAlpha = a1; ctx.fillStyle = '#a597f0';
      for (let i = 0; i < N; i++) { const s = sz[i] * 1.6; if (y[i] > -2 && y[i] < H + 2) ctx.fillRect(x[i], y[i], s, s); }
    }
    // The ribbon, in the artwork's own colours
    if (act && aw > .02) {
      ctx.globalAlpha = Math.min(1, aw * 1.1) * .85;
      act.buckets.forEach((list, b) => {
        if (!list) return; ctx.fillStyle = PAL[b];
        for (const i of list) if (y[i] > -2 && y[i] < H + 2) ctx.fillRect(x[i], y[i], 1.3, 1.3);
      });
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(tick);
  }
  addEventListener('scroll', () => shapes.forEach(layout), { passive: true });
  requestAnimationFrame(tick);
  document.documentElement.classList.add('has-particles');
}
