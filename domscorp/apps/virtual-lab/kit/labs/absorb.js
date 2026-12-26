(function (Kit) {
const { round, slip, art } = Kit;
const S0 = { a: 'alpha', b: 'beta', c: 'gamma' }, PASS = { alpha: { none: 1, paper: 0, al: 0, lead: 0 }, beta: { none: 1, paper: .92, al: 0, lead: 0 }, gamma: { none: 1, paper: 1, al: .96, lead: .32 } }, ABS = { none: 'Nothing', paper: 'Paper', al: 'Aluminium, 5 mm', lead: 'Lead, 2 cm' };
Kit.add({
  id: 'absorb', name: 'Alpha, beta or gamma?', subject: 'Physics', year: 1, code: '1.4.2.CS1', from: 'Physics learner material, SHS 1, Activity 8.12',
  finds: 'Block radiation with paper, aluminium and lead.', wall: ['#5c4a10', '#392e08'],
  aim: 'Three sources give out different radiation. Use absorbers to find out which is which.',
  steps: ['Choose a source with no absorber.', 'Add paper, then aluminium, then lead.', 'Decide which radiation the source gives.'],
  words: [[/\b(alpha|beta|gamma)\b/, 6], [/radio.?activ/, 3], [/radiation/, 4], [/penetrat|absor/, 4], [/geiger|\bgm tube\b/, 6], [/background (count|radiation)/, 7]],
  set: { s: { label: 'Source', of: { a: 'Source A', b: 'Source B', c: 'Source C', off: 'No source' }, start: 'a' }, x: { label: 'Absorber', of: ABS, start: 'none' } }, hold: ['s'], button: 'Count for one minute', time: 1200, need: 4,
  tip: 'The counter also picks up background radiation, about 20 counts each minute. Count with no source to check.',
  model: v => ({ n: 20 + (S0[v.s] ? 900 * PASS[S0[v.s]][v.x] : 0) }), read: (v, m) => ({ src: v.s === 'off' ? 'None' : v.s.toUpperCase(), ab: ABS[v.x], n: Math.max(0, Math.round(m.n + slip(1.8) * Math.sqrt(m.n))) }),
  cols: [['src', 'Source'], ['ab', 'Absorber'], ['n', 'Count in one minute']], sweep: () => Object.keys(ABS).map(x => ({ x })),
  decide: { title: 'Which radiation is it?', q: 'Choose what this source gives out.', options: ['Alpha', 'Beta', 'Gamma', 'No radiation'], right: v => ({ a: 0, b: 1, c: 2, off: 3 }[v.s]), why: v => ({ a: 'Paper cut the count to the background level. Alpha particles are heavy and stop easily.', b: 'Paper hardly changed the count, but 5 mm of aluminium cut it to the background level. That is beta.', c: 'Even 2 cm of lead let some through. Only gamma rays do that.', off: 'With no source, the count stays near 20. That is the background.' }[v.s]) },
  limits: 'Each source here gives one kind of radiation only. Many real sources give two. Real sources are used only by a teacher, with tongs, a lead box and short times.',
  scene: (v, m, u, last) => {
    const k = S0[v.s], pass = k ? PASS[k][v.x] : 0, col = { alpha: '#ff7a6a', beta: '#6ac8ff', gamma: '#8dffb0' }[k]; let s = art.bench + `<rect x="50" y="180" width="70" height="90" rx="6" fill="#59646b"/><path d="M120 210h14v30h-14z" fill="#22282c"/>` + art.text(85, 232, v.s === 'off' ? '–' : v.s.toUpperCase(), 30, 'middle', '#ffd34d', 800) + '<path d="M85 270v146M440 260v156" stroke="#8a9097" stroke-width="12"/><rect x="370" y="188" width="190" height="72" rx="10" fill="#c3ccd2"/><path d="M370 192h-12v64h12z" fill="#e0b14a"/>' + art.text(465, 230, 'Counter tube', 17, 'middle', '#1d2529', 800);
    const w = { none: 0, paper: 4, al: 16, lead: 54 }[v.x]; if (w) s += `<rect x="${240 - w / 2}" y="150" width="${w}" height="150" fill="${{ paper: '#fff', al: '#d5dade', lead: '#6a7177' }[v.x]}"/><path d="M200 300h80v14h-80zM234 314h12v102h-12z" fill="#8a9097"/>`;
    s += art.text(240, 138, ABS[v.x], 16, 'middle'); if (k) for (let i = 0; i < 14; i++) { const go = (i + .5) / 14 < pass, p = ((i * .37) % 1 + (last ? 0 : u) * 2) % 1, end = go ? 350 : 238 - w / 2, x = 138 + p * (end - 138), y = 212 + (i * 7) % 28; s += k === 'gamma' ? `<path d="M${x} ${y}q4-9 8 0t8 0" fill="none" stroke="${col}" stroke-width="2.500"/>` : `<circle cx="${x}" cy="${y}" r="${k === 'alpha' ? 5 : 3}" fill="${col}"/>`; }
    return s + art.screen(390, 60, 150, last ? last.n : '–', 'Counts in one minute');
  },
  quiz: () => [
    [1, 'Which radiation is stopped by a sheet of paper?', 'Alpha', ['Beta', 'Gamma', 'All three'], 'Alpha particles are large and lose their energy quickly.', { s: 'a', x: 'paper' }],
    [2, 'What is a beta particle?', 'A fast electron from the nucleus', ['A helium nucleus', 'An electromagnetic wave', 'A proton'], 'A neutron changes into a proton and an electron.', { s: 'b' }],
    [2, 'A count is 320 per minute and the background is 20 per minute. What is the count from the source?', '300 per minute', ['340 per minute', '320 per minute', '16 per minute'], 'Take away the background.', { s: 'off' }],
    [3, 'Which radiation is not bent by a magnetic field?', 'Gamma', ['Alpha', 'Beta', 'All are bent'], 'Gamma rays have no charge.', { s: 'c' }],
    [4, 'Why is an alpha source dangerous if it gets inside the body?', 'It gives all its energy to a small amount of tissue', ['It passes straight through the body', 'It makes the body magnetic', 'It cannot be stopped by skin'], 'Outside the body, the skin stops it. Inside, nothing protects the cells.', { s: 'a' }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
