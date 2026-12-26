/* The start screen. Each letter of the name reshapes into a part of a laboratory instrument, the instruments run for a moment, and the app opens.
   It takes about 9 seconds and cannot be skipped. The outlines come from splash-shapes.js. */
(function () {
  const box = document.getElementById('splash'), cv = document.getElementById('splash-art'), rest = [...document.body.children].filter(e => e !== box && !/SCRIPT/.test(e.tagName));
  const HOLD = 1800, GAP = 170, MOVE = 1900, END = 9000, FADE = 600, D = window.SplashShapes, P = D?.parts || [];
  const begin = p => HOLD + p.letter * GAP, formed = [0, 1, 2, 3, 4].map(i => Math.max(...P.filter(p => p.tool === i).map(p => begin(p) + MOVE)));
  let done = false, W, H, dpr, g, fs, org, base, s, spot;
  function close() { if (done) return; done = true; rest.forEach(e => { e.inert = false; }); box.style.opacity = 0; setTimeout(() => box.remove(), FADE); }
  function size() {
    W = innerWidth; H = innerHeight; dpr = Math.min(2, devicePixelRatio || 1); cv.width = W * dpr; cv.height = H * dpr; g = cv.getContext('2d');
    const wide = W >= 700, mid = H * .42, w2 = D.width - D.second; fs = Math.min(1.3, W * .86 / (wide ? D.width : Math.max(D.first, w2)));
    org = l => wide ? W / 2 - D.width * fs / 2 : l < 8 ? W / 2 - D.first * fs / 2 : W / 2 - (w2 / 2 + D.second) * fs; base = l => mid + 35 * fs + (wide ? 0 : (l < 8 ? -53 : 53) * fs);
    const at = wide ? [0, 1, 2, 3, 4].map(i => [i * 205, 0]) : [[0, 0], [205, 0], [410, 0], [102, 275], [307, 275]], bw = wide ? 1000 : 590, bh = wide ? 240 : 515; s = Math.min(W * .88 / bw, H * .54 / bh, 1.35); spot = at.map(([x, y]) => [W / 2 + (x - bw / 2) * s, mid + (y - bh / 2) * s]);
  }
  const trace = (pts, map) => { for (let i = 0; i < pts.length; i += 2) { const [x, y] = map(pts[i], pts[i + 1]); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); };
  const ease = t => t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2, tint = (c, k) => `rgb(${[1, 3, 5].map(i => Math.round(255 + (parseInt(c.slice(i, i + 2), 16) - 255) * k))})`;
  function part(p, ms) {
    const l = p.letter, k0 = Math.max(0, Math.min(1, (ms - begin(p)) / MOVE)), k = ease(k0), [tx, ty] = spot[p.tool], from = (x, y) => [org(l) + (p.x + x) * fs, base(l) + y * fs + (W < 700 && l > 7 ? 60 * fs * ease(Math.max(0, Math.min(1, (ms - HOLD + 300) / 1200))) : 0)], to = (x, y) => [tx + x * s, ty + y * s];
    g.beginPath(); g.globalAlpha = 1; g.fillStyle = tint(p.color, k);
    if (k0 === 0) { const a = Math.max(0, Math.min(1, (ms - l * 40) / 450)), up = (1 - a) ** 3 * 40; g.globalAlpha = a; p.from.forEach(r => trace(r, (x, y) => { const q = from(x, y); return [q[0], q[1] + up]; })); return g.fill('evenodd'); }
    if (k0 < 1) { // the outline flows from the letter to the part, on a curved path and with a slight turn
      const pts = [], n = p.a.length; let cx = 0, cy = 0; for (let i = 0; i < n; i += 2) { const a = from(p.a[i], p.a[i + 1]), b = to(p.b[i], p.b[i + 1]), x = a[0] + (b[0] - a[0]) * k, y = a[1] + (b[1] - a[1]) * k; pts.push(x, y); cx += x; cy += y; }
      cx /= n / 2; cy /= n / 2; const way = l % 2 ? 1 : -1, arch = Math.sin(Math.PI * k), r = way * .45 * arch, c = Math.cos(r), z = Math.sin(r), lift = (W < 700 && l < 8 ? -1 : way) * H * .07 * arch;
      trace(pts, (x, y) => [cx + (x - cx) * c - (y - cy) * z, cy + (x - cx) * z + (y - cy) * c + lift]); g.fill(); g.lineWidth = .8; g.strokeStyle = g.fillStyle; return g.stroke();
    }
    const t = Math.max(0, ms - formed[p.tool]) / 1000; let move = (x, y) => [x, y];
    if (p.move === 'swing') { const a = .23 * Math.sin(t * 4.2) * Math.min(1, t * 2), c = Math.cos(a), z = Math.sin(a); move = (x, y) => [98 + (x - 98) * c - (y - 26) * z, 26 + (x - 98) * z + (y - 26) * c]; }
    if (p.move === 'bubble') { const q = (t * .45) % 1; move = (x, y) => [x + 5 * Math.sin(t * 5), y - 50 * q]; g.globalAlpha = Math.min(1, (1 - q) * 5); }
    if (p.move === 'pulse') g.globalAlpha = .7 + .3 * Math.cos(t * 6);
    p.to.forEach(r => trace(r, (x, y) => to(...move(x, y)))); g.fill('evenodd');
    if (p.move === 'bubble') for (let i = 1; i < 5; i++) { const q = (t * .45 + i * .21) % 1; g.globalAlpha = Math.min(1, t * 2) * Math.min(1, q * 8, (1 - q) * 5) * .85; g.beginPath(); g.arc(...to(56 + i * 15 + 4 * Math.sin(i + t * 5), 222 - 76 * q), (4 + i % 3) * s, 0, 7); g.fill(); }
  }
  function draw(ms) { g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H); P.forEach(p => part(p, ms)); g.globalAlpha = 1; }
  window.closeSplash = close; // used when an open page is only replaced by a newer version
  if (!P.length) return close();
  rest.forEach(e => { e.inert = true; }); size(); addEventListener('resize', size);
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, t0 = performance.now(); setTimeout(close, calm ? 4000 : END);
  (function tick() { if (!box.isConnected) return removeEventListener('resize', size); const ms = performance.now() - t0; draw(calm ? ms < 2000 ? 1000 : Math.max(...formed) : ms); requestAnimationFrame(tick); })();
})();
