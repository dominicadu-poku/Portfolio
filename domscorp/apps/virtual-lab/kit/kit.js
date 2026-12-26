/* The bench that every kit lab runs on. A lab file only describes one experiment (see README.md): this file draws the page. */
(function (root) {
  const labs = {}, node = typeof module !== 'undefined';
  const add = lab => { labs[lab.id] = lab; return lab; };
  const start = lab => Object.fromEntries(Object.entries(lab.set).map(([k, c]) => [k, c.start]));
  const round = (x, dp) => Math.round(x * 10 ** dp) / 10 ** dp;
  /* A small measuring error, up to the given size either way. */
  const slip = size => (Math.random() + Math.random() - 1) * size;
  /* Readings that belong on one graph have the same value for every setting in lab.hold. */
  const group = (lab, s) => (lab.hold || []).map(k => s[k]).join('|');
  const points = (lab, rows) => rows.filter(r => r.use !== false).map(r => ({ x: r[lab.x.k], y: r[lab.y.k] })).filter(p => Number.isFinite(p.x) && Number.isFinite(p.y));
  function fit(pts) {
    const n = pts.length, mx = pts.reduce((s, p) => s + p.x, 0) / n, my = pts.reduce((s, p) => s + p.y, 0) / n, sxx = pts.reduce((s, p) => s + (p.x - mx) ** 2, 0);
    if (n < 2 || !sxx) return null;
    const m = pts.reduce((s, p) => s + (p.x - mx) * (p.y - my), 0) / sxx; return { m, c: my - m * mx, x: mx, y: my };
  }
  /* The line counts once there are enough different readings. */
  function line(lab, rows) { const pts = points(lab, rows); if (lab.curve) return new Set(pts.map(p => p.x)).size >= (lab.need || 4) ? { curve: true } : null; return lab.x && new Set(pts.map(p => p.x)).size >= (lab.need || 4) ? fit(pts) : null; }

  function show(lab) {
    const { $, calm, glide, newTest, persist, table, copy, chart, dots, nice, quiz } = window.Lab, num = lab.ask, pickOne = lab.decide;
    document.title = lab.name + ' lab'; document.documentElement.style.setProperty('--wall', `light-dark(${lab.wall[0]},${lab.wall[1]})`);
    const control = ([k, c]) => c.of ? `<label class="ctl" for="c-${k}">${c.label}<select id="c-${k}">${Object.entries(c.of).map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></label>`
      : `<label class="ctl" for="c-${k}"><span>${c.label}: <b id="v-${k}"></b></span><input id="c-${k}" type="range" min="${c.min}" max="${c.max}" step="${c.step}"></label>`;
    $('page').innerHTML = `<section class="lab"><div class="wall"><header><h1>${lab.name}</h1><p>${lab.aim}</p></header><svg id="scene" viewBox="0 0 600 440" role="img" aria-label="${lab.name}: the apparatus"></svg></div>
      <div class="panel">${Object.entries(lab.set).map(control).join('')}<div class="row"><button id="go" class="main">${lab.button || 'Take a reading'}</button><button id="auto">Take a full set for me</button></div><p id="tip" role="status"></p>
      <details><summary>What this model leaves out</summary><p class="note">This is a virtual model, not instructions for a real lab. ${lab.limits} Results include small random errors. Based on: ${lab.from}.</p></details></div></section>
      <section class="band"><div class="in"><h2>${lab.x ? 'Results and graph' : 'Results'}</h2><div class="${lab.x ? 'data' : ''}"><div><div class="wide"><table id="tab"></table></div><div class="row" style="margin-top:14px"><button id="undo">Undo</button><button id="copy">Copy table</button></div><p id="pts" style="margin-top:14px"></p></div>${lab.x ? '<div><svg id="chart" role="img" aria-label="Graph of the results"></svg></div>' : ''}</div></div></section>
      <section class="band"><div class="in"><h2>${(num || pickOne).title}</h2><p id="ask" style="margin:14px 0;max-width:70ch"></p>${num ? `<div class="row"><label class="ctl num" for="an">${num.unit}<input id="an" type="number" inputmode="decimal" step="any"></label><button id="check" class="main">Check my answer</button></div>` : '<div class="row" id="picks"></div>'}<p id="res" role="status" style="margin:14px 0;max-width:70ch"></p><div id="work" hidden></div></div></section><section class="band" id="quiz"></section>`;
    let S = { v: start(lab), rows: [], last: null, test: newTest() }, undo = null, tip = '', save = () => {}, anim = 0, busy = false;
    const here = () => S.rows.map((r, i) => ({ ...r, i })).filter(r => r.g === group(lab, S.v));
    const draw = u => { $('scene').innerHTML = lab.scene(S.v, lab.model(S.v), u, S.last, here()); };
    function panel() {
      for (const [k, c] of Object.entries(lab.set)) { $('c-' + k).value = S.v[k]; if (!c.of) $('v-' + k).textContent = S.v[k].toFixed(c.dp || 0) + (c.unit || ''); }
      $('tip').textContent = tip || lab.tip;
    }
    function results() {
      const rows = here(), f = lab.x && line(lab, rows);
      table($('tab'), lab.cols.map(([k, h, dp]) => [h, r => typeof r[k] === 'number' ? r[k].toFixed(dp || 0) : r[k]]), rows, 'No readings yet.', { ...(lab.x ? { use: i => { S.rows = S.rows.map((r, n) => n === i ? { ...r, use: r.use === false } : r); save(); results(); } } : {}), del: i => { undo = S.rows; S.rows = S.rows.filter((r, n) => n !== i); save(); results(); draw(S.last ? 1 : 0); } });
      $('undo').disabled = !undo; $('copy').disabled = !rows.length; $('ask').innerHTML = typeof (num || pickOne).q === 'function' ? (num || pickOne).q(S.v) : (num || pickOne).q;
      $('pts').innerHTML = !lab.x ? (rows.length ? '' : lab.tip) : f ? lab.found(f, S.v) : `Take at least ${lab.need || 4} readings with different values of ${lab.x.name}, and ${lab.curve ? 'a curve' : 'a best-fit line'} will appear.`;
      if (!lab.x) return;
      const pts = rows.map(r => ({ x: r[lab.x.k], y: r[lab.y.k], use: r.use })).filter(p => Number.isFinite(p.x) && Number.isFinite(p.y)), axis = a => ({ ...(a.max ? a : nice(Math.max(a.least, ...pts.map(p => p[a === lab.x ? 'x' : 'y'])) * 1.05)), label: a.label });
      const X0 = axis(lab.x), Y0 = axis(lab.y);
      chart($('chart'), X0, Y0, (X, Y) => {
        let l = '';
        if (f && f.curve) l = `<polyline points="${points(lab, rows).sort((a, b) => a.x - b.x).map(p => `${X(p.x)},${Y(p.y)}`).join(' ')}" fill="none" stroke="var(--act)" stroke-width="2"/>`;
        else if (f) { let a = X0.min || 0, b = X0.max; const lo = Y0.min || 0, at = y => (y - f.c) / f.m; for (const edge of [lo, Y0.max]) { const x = at(edge); if (x > a && x < b) (f.m > 0) === (edge === lo) ? a = x : b = x; } l = `<path d="M${X(a)} ${Y(f.m * a + f.c)}L${X(b)} ${Y(f.m * b + f.c)}" stroke="var(--act)" stroke-width="2"/>`; }
        return l + dots(pts, X, Y);
      });
    }
    const wipe = () => { $('res').textContent = ''; $('work').hidden = true; if (num) $('an').value = ''; };
    function change(o) { cancelAnimationFrame(anim); busy = false; const g = group(lab, S.v); S.v = { ...S.v, ...o }; S.last = null; tip = ''; if (group(lab, S.v) !== g || lab.fresh) wipe(); save(); panel(); draw(0); results(); }
    for (const [k, c] of Object.entries(lab.set)) $('c-' + k)[c.of ? 'onchange' : 'oninput'] = e => change({ [k]: c.of ? e.target.value : +e.target.value });
    const take = v => { const r = lab.read(v, lab.model(v)); return { ...v, ...r, g: group(lab, v), use: !r.skip }; };
    const keep = r => { undo = S.rows; S.rows = [...S.rows, r]; S.last = r; busy = false; tip = lab.said ? lab.said(r, S.v) : 'Reading added to the table below. Now change a setting and take another.'; save(); panel(); draw(1); results(); };
    $('go').onclick = () => {
      if (busy) return; const r = take(S.v), time = lab.time || 0;
      if (calm || !time) return keep(r);
      busy = true; S.last = null; const t0 = performance.now(), step = t => { const u = Math.min(1, Math.max(0, t - t0) / time); if (u < 1) { draw(u); anim = requestAnimationFrame(step); } else keep(r); }; step(t0);
    };
    $('auto').onclick = () => { cancelAnimationFrame(anim); busy = false; const g = group(lab, S.v); undo = S.rows; S.rows = [...S.rows.filter(r => r.g !== g), ...lab.sweep(S.v).map(o => take({ ...S.v, ...o }))]; tip = 'A full set of readings is in the table below.'; save(); panel(); draw(S.last ? 1 : 0); results(); glide($('tab').closest('.band')); };
    $('undo').onclick = () => { [S.rows, undo] = [undo, null]; save(); results(); draw(S.last ? 1 : 0); };
    $('copy').onclick = () => copy($('copy'), [lab.cols.map(c => c[1]).join(','), ...here().map(r => lab.cols.map(([k, , dp]) => typeof r[k] === 'number' ? r[k].toFixed(dp || 0) : `"${r[k]}"`).join(','))]);
    if (num) $('check').onclick = () => {
      const rows = here(), f = lab.x ? line(lab, rows) : null, v = parseFloat($('an').value), say = t => { $('res').textContent = t; };
      if (lab.x ? !f : rows.length < (lab.need ?? 1)) return say('Take more readings first. "Take a full set for me" can do it.');
      if (!Number.isFinite(v)) return say('Enter your value first.');
      const want = num.right(f, S.v, rows), near = (a, tol = num.tol) => Math.abs(v - a) <= Math.max(Math.abs(a) * tol, num.abs || 0) + 1e-9;
      $('work').hidden = false; $('work').innerHTML = num.work(f, S.v, rows);
      if (near(want)) return say(`Correct. ${num.well(want, S.v)}`);
      const slipUp = (num.slips || []).find(([bad]) => near(bad(f, S.v, rows)));
      say(slipUp ? slipUp[1] : 'Not quite. Compare your steps with the working below.');
    };
    else { $('picks').innerHTML = pickOne.options.map((o, i) => `<button data-i="${i}">${o}</button>`).join(''); $('picks').onclick = e => { const i = e.target.dataset.i; if (i === undefined) return; $('res').textContent = here().length < (lab.need || 1) ? 'Collect more evidence first.' : (+i === (typeof pickOne.right === 'function' ? pickOne.right(S.v) : pickOne.right) ? 'Correct. ' : 'Not quite. ') + (typeof pickOne.why === 'function' ? pickOne.why(S.v) : pickOne.why); }; }
    const drawTest = quiz({ title: 'Quick test', intro: `${lab.quiz(v => v[0]).length} original questions for SHS ${lab.year} ${lab.subject} (${lab.code}). Not yet reviewed by a teacher.`, make: lab.quiz, get: () => S.test, set: t => { S.test = t; save(); }, show: o => { if (Object.keys(o).length) change(o); scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); } });
    save = persist('kit-' + lab.id, () => S, o => {
      if (o && o.v && Array.isArray(o.rows) && o.test) S = { ...S, ...o, v: { ...S.v, ...o.v } };
      panel(); draw(S.last ? 1 : 0); drawTest(); if (lab.x) new ResizeObserver(results).observe($('chart').parentElement); results();
    }, num ? ['an'] : []);
  }
  /* Shared drawing pieces for the 600 by 440 scene. */
  const art = {
    bench: '<rect y="416" width="600" height="24" fill="#2b1f15"/><rect y="416" width="600" height="6" fill="#4d3a29"/>',
    text: (x, y, t, size = 17, anchor = 'start', fill = '#fff', weight = 600) => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${fill}">${t}</text>`,
    screen: (x, y, w, t, label = '') => `<rect x="${x}" y="${y}" width="${w}" height="50" rx="6" fill="#15201b"/><text x="${x + w / 2}" y="${y + 35}" text-anchor="middle" font-size="26" font-weight="800" fill="#8dffb0">${t}</text>${label ? `<text x="${x + w / 2}" y="${y + 70}" text-anchor="middle" font-size="15" fill="#fff">${label}</text>` : ''}`,
    /* A ruler along x (or down y) with a number every ten small marks. px: pixels per mark. up: zero is at the bottom. */
    rule: (x, y, n, px, down, unit = 1, size = 14, up = false) => { const L = n * px; let s = down ? `<rect x="${x}" y="${y}" width="40" height="${L}" fill="#f6e6c2"/>` : `<rect x="${x}" y="${y}" width="${L}" height="34" fill="#f6e6c2"/>`; for (let i = 0; i <= n; i++) { const l = i % 10 ? i % 5 ? 6 : 10 : 15, p = (up ? n - i : i) * px; s += `<path d="M${down ? `${x} ${y + p}h${l}` : `${x + p} ${y}v${l}`}" stroke="#4a2d10" stroke-width="1.2"/>`; if (i % 10 === 0 && i && i < n) s += down ? `<text x="${x + 38}" y="${y + p + 5}" text-anchor="end" font-size="${size}" font-weight="600" fill="#4a2d10">${i * unit}</text>` : `<text x="${x + p}" y="${y + 30}" text-anchor="middle" font-size="${size}" font-weight="600" fill="#4a2d10">${i * unit}</text>`; } return s; },
    /* The colour of universal indicator, and a strip of all fourteen with a pointer. */
    ph: pH => ['#c81e2a', '#d92b2b', '#ec5a2c', '#f0892e', '#f2ae33', '#ecd23b', '#c5d23f', '#5fae4a', '#3f9a72', '#2f8696', '#2f6db0', '#3a54b0', '#4a44a8', '#5b399f', '#5f2f92'][Math.max(0, Math.min(14, Math.round(pH)))],
    strip: (x, y, pH) => Array.from({ length: 14 }, (_, i) => `<rect x="${x + i * 14}" y="${y}" width="14" height="24" fill="${art.ph(i + 1)}"/>`).join('') + `<path d="M${x + (Math.max(.6, Math.min(14.4, pH)) - .5) * 14} ${y - 3}l-8-13h16z" fill="#fff"/>` + art.text(x, y + 43, '1', 14) + art.text(x + 196, y + 43, '14', 14, 'end'),
    /* Glassware. x, y: top left. lev: 0 to 1, how full. */
    beaker: (x, y, w, h, lev, fill, op = .85) => `<rect x="${x + 2}" y="${y + h - h * lev}" width="${w - 4}" height="${h * lev}" rx="6" fill="${fill}" fill-opacity="${op}"/><path d="M${x} ${y}v${h - 10}q0 10 10 10h${w - 20}q10 0 10-10V${y}" fill="none" stroke="#fff" stroke-width="5"/>`,
    tube: (x, y, h, lev, fill, w = 34) => `<path d="M${x} ${y + h - h * lev}v${h * lev - w / 2}a${w / 2} ${w / 2} 0 0 0 ${w} 0v${w / 2 - h * lev}z" fill="${fill}"/><path d="M${x} ${y}v${h - w / 2}a${w / 2} ${w / 2} 0 0 0 ${w} 0V${y}M${x - 5} ${y}h${w + 10}" fill="none" stroke="#fff" stroke-width="4"/>`,
    /* A round dial. at: 0 to 1 along a 270 degree scale. */
    dial: (x, y, r, at, t, label) => { const a = (135 + 270 * at) * Math.PI / 180; let s = `<circle cx="${x}" cy="${y}" r="${r}" fill="#fbf8ef" stroke="#c9ced1" stroke-width="5"/>`; for (let i = 0; i <= 10; i++) { const b = (135 + 27 * i) * Math.PI / 180; s += `<path d="M${x + Math.cos(b) * r * .72} ${y + Math.sin(b) * r * .72}L${x + Math.cos(b) * r * .85} ${y + Math.sin(b) * r * .85}" stroke="#222" stroke-width="2"/>`; } return s + `<path d="M${x} ${y}L${x + Math.cos(a) * r * .68} ${y + Math.sin(a) * r * .68}" stroke="#c9301c" stroke-width="3"/><circle cx="${x}" cy="${y}" r="5" fill="#222"/><text x="${x}" y="${y + r * .62}" text-anchor="middle" font-size="17" font-weight="800" fill="#111">${t}</text><text x="${x}" y="${y + r + 22}" text-anchor="middle" font-size="15" fill="#fff">${label}</text>`; }
  };
  const api = { labs, add, start, show, group, line, fit, points, round, slip, art };
  if (node) module.exports = api; else root.Kit = api;
})(this);
