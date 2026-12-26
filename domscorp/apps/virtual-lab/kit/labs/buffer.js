(function (Kit) {
const { round, slip, art } = Kit;
const SO = { water: ['Pure water', 0], big: ['Buffer, 0.10 mol/dm³ each', .1], small: ['Buffer, 0.020 mol/dm³ each', .02] };
/* 50 cm3 of solution; the drops are 0.10 mol/dm3. Solved from the balance of charges. */
const after = v => { const V = 50 + v.n, na = SO[v.s][1] * 50 / V, x = (v.t === 'b' ? 1 : -1) * .1 * v.n / V, K = 1.8e-5; let lo = 0, hi = 14; for (let i = 0; i < 60; i++) { const p = (lo + hi) / 2, H = 10 ** -p; (na + x + H - 1e-14 / H - 2 * na * K / (K + H) > 0 ? lo = p : hi = p); } return lo; };
Kit.add({
  id: 'buffer', name: 'How a buffer works', subject: 'Chemistry', year: 3, code: '3.1.2.CS1', from: 'Chemistry learner material, SHS 3, Activity 1.6',
  finds: 'Add acid or alkali to a buffer and to water.', wall: ['#1f5560', '#11343c'],
  aim: 'A few drops of acid change the pH of water a lot. A buffer hardly changes. How long can it hold out?',
  steps: ['Choose a solution.', 'Add acid or alkali a little at a time.', 'Compare the graphs for water and the buffer.'],
  words: [[/\bbuffers?\b/, 10], [/resist.*ph|ph.*(constant|steady)/, 9], [/henderson/, 9], [/\bph of (the )?blood\b/, 8]],
  set: { s: { label: 'Solution (50 cm³)', of: Object.fromEntries(Object.entries(SO).map(([k, x]) => [k, x[0]])), start: 'big' }, t: { label: 'Add', of: { a: '0.10 mol/dm³ HCl', b: '0.10 mol/dm³ NaOH' }, start: 'a' }, n: { label: 'Volume added', min: 0, max: 20, step: .5, unit: ' cm³', dp: 1, start: 2 } }, hold: ['s', 't'], curve: true, need: 6, button: 'Read the pH meter', time: 900,
  tip: 'The buffer holds equal amounts of ethanoic acid and sodium ethanoate.',
  model: v => ({ pH: after(v) }), read: (v, m) => ({ s: SO[v.s][0].split(',')[0], n: v.n, pH: round(m.pH + slip(.02), 2) }), cols: [['s', 'Solution'], ['n', 'Added, cm³', 1], ['pH', 'pH', 2]],
  x: { k: 'n', label: 'Volume added, cm³', name: 'volume', max: 22, step: 4 }, y: { k: 'pH', label: 'pH', max: 14, step: 2 }, sweep: () => [0, .5, 1, 2, 4, 6, 8, 10, 12, 16, 20].map(n => ({ n })),
  found: (f, v) => v.s === 'water' ? 'Water has nothing to mop up the extra ions, so its pH <strong>jumps</strong> at once.' : v.s === 'big' ? 'The pH moves by <strong>less than half a unit</strong>, even after 20 cm³.' : 'This weaker buffer holds at first, then <strong>gives way</strong> near 10 cm³.',
  decide: { title: 'What soaks up the acid?', q: 'A buffer contains ethanoic acid and ethanoate ions. When HCl is added, what happens to the extra H⁺ ions?', options: ['They join ethanoate ions to make ethanoic acid', 'They turn into hydrogen gas', 'They join sodium ions', 'They sink to the bottom'], right: 0, why: 'CH₃COO⁻ + H⁺ → CH₃COOH. When alkali is added, ethanoic acid gives up H⁺ to remove the OH⁻. A buffer fails when one of the two runs out.' },
  limits: 'Everything is at 25 °C and mixes at once. Real pure water also takes in carbon dioxide from the air and usually reads below 7.',
  scene: (v, m, u, last) => {
    const t = last ? 1 : u, d = v.n * t, p = after({ ...v, n: d }); let s = art.bench + '<path d="M110 416V30M70 412h140" stroke="#8a9097" stroke-width="10"/><path d="M110 70h96" stroke="#8a9097" stroke-width="7"/>' + `<rect x="196" y="24" width="22" height="150" fill="#fff" fill-opacity=".25" stroke="#fff" stroke-width="3"/><rect x="198" y="${26 + d * 6}" width="18" height="${146 - d * 6}" fill="#dcecf2"/><path d="M207 174v24M195 184h24" stroke="#fff" stroke-width="5"/>` + art.beaker(140, 230, 200, 176, .5 + .0075 * d, art.ph(p), .9);
    if (t > 0 && t < 1) s += `<circle cx="207" cy="${206 + (t * 500) % 90}" r="4" fill="#dcecf2"/>`; s += '<path d="M300 360V84h110" fill="none" stroke="#1d2529" stroke-width="6"/><rect x="289" y="190" width="22" height="170" rx="11" fill="#e6eaec"/><circle cx="300" cy="360" r="11" fill="#bfe3ec"/>';
    return s + art.screen(410, 60, 150, (last ? last.pH : p).toFixed(2), 'pH meter') + art.text(380, 190, SO[v.s][0].split(',')[0], 20) + (v.s === 'water' ? '' : art.text(380, 216, SO[v.s][0].split(', ')[1], 16)) + art.text(380, 256, `+ ${d.toFixed(1)} cm³ of ${v.t === 'a' ? 'acid' : 'alkali'}`, 17) + art.strip(380, 320, p);
  },
  quiz: () => [
    [1, 'What does a buffer do?', 'It keeps the pH nearly constant', ['It makes a solution neutral', 'It speeds up a reaction', 'It removes all ions'], 'It works when small amounts of acid or alkali are added.', {}],
    [2, 'Which mixture is a buffer?', 'Ethanoic acid and sodium ethanoate', ['HCl and NaCl', 'NaOH and NaCl', 'HCl and NaOH'], 'A buffer needs a weak acid and its salt, or a weak base and its salt.', { s: 'big' }],
    [2, 'What happens to the pH of water when a little HCl is added?', 'It drops sharply', ['It stays at 7', 'It rises sharply', 'It becomes 14'], 'Water has nothing to remove the extra H⁺.', { s: 'water', t: 'a' }],
    [3, 'A buffer has equal amounts of a weak acid and its salt. What is its pH?', 'The same as the pKa of the acid', ['7', 'Twice the pKa', '0'], 'pH = pKa + log(1) = pKa', { n: 0 }],
    [4, 'Which buffer can take the most acid before it fails?', 'One with a high concentration of both parts', ['One with little salt', 'One with little acid', 'A very dilute one'], 'More ethanoate ions can remove more H⁺.', { s: 'small', n: 12 }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
