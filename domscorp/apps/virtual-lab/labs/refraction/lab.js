/* Shared parts of every virtual lab page: saving, results table, graph and practice test. No science lives here. */
{
const $ = id => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const glide = (el, block = 'start') => el.scrollIntoView({ block, behavior: calm ? 'auto' : 'smooth' });
const newTest = () => ({ seed: Math.floor(Math.random() * 1e9), i: 0, ans: [] });
const LEVEL = ['', 'Recall', 'Conceptual understanding', 'Strategic reasoning', 'Extended critical thinking'];

function random(seed) {
  let a = seed;
  return () => { a = (a + 0x6D2B79F5) | 0; let x = Math.imul(a ^ (a >>> 15), 1 | a); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
}

/* Restores saved work, then calls load(saved or null). fields: ids of inputs worth keeping through a live update. */
function persist(key, get, load, fields = []) {
  const start = d => {
    let o = d && d.test ? d : null;
    try { o = o || JSON.parse(localStorage.getItem(key)); } catch (e) {}
    load(o);
    if (d?.f) for (const k in d.f) $(k).value = d.f[k];
  };
  const hot = window.claude?.hot;
  hot?.snapshot?.(() => ({ ...get(), f: Object.fromEntries(fields.map(k => [k, $(k).value])) }));
  if (hot?.ready) hot.ready(start); else start(hot?.data ?? {});
  return () => { try { localStorage.setItem(key, JSON.stringify(get())); } catch (e) {} };
}

/* cols: [[heading, row => text], ...]. rows need {i, use}. on.use(i) and on.del(i) are optional. */
function table(el, cols, rows, empty, on) {
  el.innerHTML = `<thead><tr>${on.use ? '<th>Use</th>' : ''}${cols.map(c => `<th>${c[0]}</th>`).join('')}<th><span class="note">Delete</span></th></tr></thead><tbody>` +
    (rows.map((r, n) => `<tr>${on.use ? `<td><input type="checkbox" data-u="${r.i}" ${r.use ? 'checked' : ''} aria-label="Use reading ${n + 1}"></td>` : ''}${cols.map(c => `<td>${c[1](r)}</td>`).join('')}<td><button data-d="${r.i}" aria-label="Delete reading ${n + 1}">✕</button></td></tr>`).join('') || `<tr><td colspan="${cols.length + 2}">${empty}</td></tr>`) + '</tbody>';
  el.onclick = e => {
    const u = e.target.dataset.u, d = e.target.closest('button')?.dataset.d;
    if (u !== undefined) on.use(+u); else if (d !== undefined) on.del(+d);
  };
}

async function copy(button, lines) {
  const label = button.dataset.label || (button.dataset.label = button.textContent);
  try { await navigator.clipboard.writeText(lines.join('\n')); button.textContent = 'Copied'; } catch (e) { button.textContent = 'Could not copy'; }
  setTimeout(() => { button.textContent = label; }, 2000);
}

/* x and y: {max, step, label, dp, min}. draw(X, Y) returns extra SVG placed on top of the grid. */
function chart(svg, x, y, draw) {
  const w = svg.clientWidth || 340, h = 360, l = 48, b = 46, r = 14, t = 26, x0 = x.min || 0, y0 = y.min || 0;
  const X = v => l + (v - x0) / (x.max - x0) * (w - l - r), Y = v => h - b - (v - y0) / (y.max - y0) * (h - b - t);
  let o = '';
  for (let k = 0; y0 + k * y.step <= y.max * 1.0001; k++) { const v = y0 + k * y.step; o += `<path d="M${l} ${Y(v)}H${w - r}" stroke="var(--line)"/><text x="${l - 7}" y="${Y(v) + 5}" text-anchor="end">${v.toFixed(y.dp || 0)}</text>`; }
  for (let k = 0; x0 + k * x.step <= x.max * 1.0001; k++) { const v = x0 + k * x.step; o += `<text x="${X(v)}" y="${h - b + 20}" text-anchor="middle">${v.toFixed(x.dp || 0)}</text>`; }
  svg.innerHTML = `<g font-size="14" fill="var(--ink)">${o}${draw(X, Y)}<text x="${w - r}" y="${h - 6}" text-anchor="end" font-weight="600">${x.label}</text><text x="4" y="14" font-weight="600">${y.label}</text></g>`;
}
const dots = (pts, X, Y) => pts.map(p => `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="5" fill="${p.use === false ? 'var(--bg)' : 'var(--act)'}" stroke="var(--act)" stroke-width="2"/>`).join('');
/* A tidy axis top and step for a largest value. */
function nice(max) { const p = 10 ** Math.floor(Math.log10(max)), m = [1, 2, 2.5, 5, 10].find(k => k * p * 5 >= max * 1.0001 && k * p * 5 <= max * 3) ?? 1; let step = m * p; for (const k of [.2, .5, 1, 2, 5]) if (k * p * 5 >= max) { step = k * p; break; } return { max: step * Math.ceil(max / step), step, dp: Math.max(0, -Math.floor(Math.log10(step) + 1e-9)) }; }

/* Straight line of best fit, y = m x + c. */
function fit(pts) {
  const n = pts.length, mx = pts.reduce((s, p) => s + p.x, 0) / n, my = pts.reduce((s, p) => s + p.y, 0) / n;
  const sxx = pts.reduce((s, p) => s + (p.x - mx) ** 2, 0); if (n < 2 || !sxx) return null;
  const m = pts.reduce((s, p) => s + (p.x - mx) * (p.y - my), 0) / sxx; return { m, c: my - m * mx };
}

/* When this lab sits inside the Virtual science lab app, the app sends the theme and the settings for the student's question. */
function fromApp(apply) {
  if (parent === window) return;
  for (const a of document.querySelectorAll('a[href^="https:"]')) { a.target = '_blank'; a.rel = 'noopener'; }
  addEventListener('message', e => {
    if (e.source !== parent || e.data?.app !== 'virtual-lab') return;
    if (e.data.theme) document.documentElement.dataset.theme = e.data.theme; else delete document.documentElement.dataset.theme;
    if (e.data.set) apply(e.data.set);
  });
}

/* make(pick) returns questions: [level, question, right answer, three wrong answers, explanation, lab settings]. Leave out the settings and there is no lab button.
   again: the label for a new attempt. finish(score, total) runs when the score is shown. */
function quiz({ title, intro, make, get, set, show, again = 'Take it again with new numbers', finish = () => {} }) {
  $('quiz').innerHTML = `<div class="in test"><h2>${title}</h2><p class="note" style="margin-top:8px">${intro}</p><div id="bar"><i></i></div><p class="note" id="lev"></p><p id="q"></p><div id="opts"></div><p id="fb" role="status"></p><div class="row"><button id="next" class="main">Next question</button><button id="lablink">Show me in the lab</button></div></div>`;
  const questions = seed => {
    const rnd = random(seed), pick = v => v[Math.floor(rnd() * v.length)];
    return make(pick).map(([level, q, right, wrong, exp, lab]) => { const o = [right, ...wrong]; for (let i = 3; i; i--) { const j = Math.floor(rnd() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return { level, q, o, right: o.indexOf(right), exp, lab }; });
  };
  const draw = () => {
    const { seed, i, ans } = get(), Q = questions(seed), done = i >= Q.length;
    $('bar').firstElementChild.style.width = `${(done ? 1 : (i + (ans[i] != null)) / Q.length) * 100}%`;
    $('lablink').hidden = done || Q[i].lab === null;
    if (done) {
      const miss = Q.filter((q, k) => q.right !== ans[k]); finish(Q.length - miss.length, Q.length);
      $('lev').textContent = ''; $('q').textContent = `You scored ${Q.length - miss.length} out of ${Q.length}.`; $('opts').innerHTML = '';
      $('fb').innerHTML = miss.length ? 'Look at these again:<br>' + miss.map(x => `<br><strong>${x.q}</strong><br>${x.o[x.right]}. ${x.exp}<br>`).join('') : 'Every answer was right.';
      $('next').disabled = false; $('next').textContent = again; return;
    }
    const q = Q[i], a = ans[i], did = a != null;
    $('lev').textContent = `Level ${q.level}: ${LEVEL[q.level]}`; $('q').innerHTML = `${i + 1}. ${q.q}`;
    $('opts').innerHTML = q.o.map((o, k) => `<button data-k="${k}" ${did ? 'disabled style="opacity:1"' : ''} class="${did && k === q.right ? 'right' : did && k === a ? 'wrong' : ''}">${'ABCD'[k]}. ${o}${did && k === q.right ? ' (correct)' : did && k === a ? ' (your answer)' : ''}</button>`).join('');
    $('fb').innerHTML = did ? (a === q.right ? 'Correct. ' : 'Not quite. ') + q.exp : '';
    $('next').disabled = !did; $('next').textContent = i === Q.length - 1 ? 'See my score' : 'Next question'; $('lablink').disabled = !did;
  };
  const put = t => { set(t); draw(); };
  $('opts').onclick = e => { const b = e.target.closest('button'), t = get(); if (b && t.ans[t.i] == null) { const ans = [...t.ans]; ans[t.i] = +b.dataset.k; put({ ...t, ans }); } };
  $('next').onclick = () => { const t = get(); put(t.i >= questions(t.seed).length ? newTest() : { ...t, i: t.i + 1 }); };
  $('lablink').onclick = () => { const t = get(); show(questions(t.seed)[t.i].lab); };
  fromApp(set => show(set, true));
  return draw;
}

window.Lab = { $, calm, glide, newTest, persist, table, copy, chart, dots, nice, fit, quiz };
}
