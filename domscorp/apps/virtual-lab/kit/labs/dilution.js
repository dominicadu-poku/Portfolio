(function (Kit) {
const { round, slip, art } = Kit;
const AC = { hcl: ['Hydrochloric acid', 1e6], me: ['Methanoic acid', 1.8e-4], et: ['Ethanoic acid', 1.8e-5] }, ph = (k, c) => { const K = AC[k][1]; return -Math.log10(K > 1 ? c : (-K + Math.sqrt(K * K + 4 * K * c)) / 2); }, share = v => 1000 * 10 ** -ph(v.a, .1);
Kit.add({
  id: 'dilution', name: 'Strong acid or weak acid?', subject: 'Chemistry', year: 3, code: '3.1.2.CS1', from: 'Chemistry learner material, SHS 3, Activity 1.1',
  finds: 'Dilute acids and compare how their pH changes.', wall: ['#5b3a1e', '#382310'],
  aim: 'Dilute an acid ten times. Its pH goes up, but by how much? The answer tells you if the acid is strong or weak.',
  steps: ['Choose an acid.', 'Dilute it step by step and read the pH.', 'Work out how much of the acid is ionised.'],
  words: [[/\bph\b/, 5], [/strong (and|or|vs|versus).*weak|weak acid|strong acid/, 9], [/degree of (ioni[sz]ation|dissociation)|percentage ioni[sz]/, 10], [/dissociation constant|\bpka\b|\bka\b/, 8], [/dilut.*(acid|ph)|(acid|ph).*dilut/, 9]],
  set: { a: { label: 'Acid', of: Object.fromEntries(Object.entries(AC).map(([k, x]) => [k, x[0]])), start: 'et' }, d: { label: 'Concentration', of: { a: '0.10 mol/dm³', b: '0.032 mol/dm³', c: '0.010 mol/dm³', d: '0.0032 mol/dm³', e: '0.0010 mol/dm³' }, start: 'a' } }, hold: ['a'], button: 'Read the pH meter', time: 800,
  tip: 'The graph uses −log(concentration), so each step of 1 is a ten times dilution.',
  model: v => { const x = 1 + 'abcde'.indexOf(v.d) / 2; return { x, pH: ph(v.a, 10 ** -x) }; }, read: (v, m) => ({ a: AC[v.a][0], c: (10 ** -m.x).toPrecision(2), x: m.x, pH: round(m.pH + slip(.015), 2) }), cols: [['a', 'Acid'], ['c', 'Concentration, mol/dm³'], ['x', '−log(concentration)', 1], ['pH', 'pH', 2]],
  x: { k: 'x', label: '−log(concentration)', name: 'concentration', max: 3.5, step: .5, dp: 1 }, y: { k: 'pH', label: 'pH', max: 6, step: 1 }, sweep: () => ['a', 'b', 'c', 'd', 'e'].map(d => ({ d })),
  found: f => `Gradient = <strong>${f.m.toFixed(2)}</strong>. A strong acid gives 1. A weak acid gives about 0.5.`,
  ask: { title: 'How much is ionised?', q: 'Use your pH reading for the <strong>0.10 mol/dm³</strong> acid. What percentage of its molecules have split into ions?', unit: '%', tol: .08, right: (f, v) => share(v), well: w => w > 90 ? 'A strong acid is fully ionised in water.' : 'Most molecules of a weak acid stay whole. That is why its pH is higher.',
    work: (f, v) => `<p>pH = ${ph(v.a, .1).toFixed(2)}, so [H⁺] = 10<sup>−${ph(v.a, .1).toFixed(2)}</sup> = ${(share(v) / 1000).toPrecision(2)} mol/dm³</p><p>Percentage = [H⁺] ÷ 0.10 × 100 = <strong>${+share(v).toPrecision(2)}%</strong></p>`, slips: [[(f, v) => share(v) / 100, 'That is a fraction. Multiply by 100 for a percentage.']] },
  exact: share,
  limits: 'Everything is at 25 °C, and ions are assumed not to disturb each other. In real 0.10 mol/dm³ acid they do a little, so a real pH meter reads slightly differently.',
  scene: (v, m, u, last) => {
    const n = 20, on = Math.round(n * Math.min(1, 10 ** (m.x - m.pH))); let s = art.bench + art.beaker(70, 170, 220, 230, .75, art.ph(m.pH), .9) + '<path d="M180 330V90q0-40 40-40h190v60" fill="none" stroke="#1d2529" stroke-width="6"/><rect x="168" y="150" width="24" height="190" rx="12" fill="#e6eaec"/><circle cx="180" cy="342" r="12" fill="#bfe3ec"/>';
    s += art.screen(350, 90, 150, last ? last.pH.toFixed(2) : u ? '. . .' : '', 'pH meter') + art.text(350, 205, AC[v.a][0], 19) + art.text(350, 232, `${(10 ** -m.x).toPrecision(2)} mol/dm³`, 17) + art.text(350, 278, 'Close up of 20 acid units:', 15);
    for (let i = 0; i < n; i++) { const X = 362 + (i % 10) * 21, Y = 305 + Math.floor(i / 10) * 40; s += i < on ? `<circle cx="${X}" cy="${Y - 4}" r="8" fill="#6ec1ff"/><circle cx="${X + 6}" cy="${Y + 13}" r="4.500" fill="#ff6a55"/>` : `<circle cx="${X}" cy="${Y}" r="8" fill="#cfd6d9"/><circle cx="${X + 7}" cy="${Y + 7}" r="4.500" fill="#ff6a55"/>`; }
    return s + art.text(350, 390, on === n ? 'All split into ions' : on ? `About ${on} in 20 split into ions` : 'Fewer than 1 in 40 split into ions', 15);
  },
  quiz: () => [
    [1, 'What makes an acid strong?', 'It ionises completely in water', ['It is very concentrated', 'It has many hydrogen atoms', 'It is a mineral'], 'Strength and concentration are different things.', { a: 'hcl' }],
    [2, 'What is the pH of 0.010 mol/dm³ HCl?', '2', ['1', '0.01', '12'], '−log(0.010) = 2', { a: 'hcl', d: 'c' }],
    [2, 'A strong acid is diluted ten times. What happens to its pH?', 'It goes up by 1', ['It goes down by 1', 'It goes up by 10', 'It stays the same'], '[H⁺] becomes ten times smaller.', { a: 'hcl' }],
    [3, 'What happens to the percentage of a weak acid that is ionised when it is diluted?', 'It increases', ['It decreases', 'It stays the same', 'It becomes zero'], 'Extra water shifts the equilibrium towards the ions.', { a: 'et', d: 'e' }],
    [4, 'A 0.10 mol/dm³ acid has [H⁺] = 1.0 × 10⁻³. What is its Ka, roughly?', '1 × 10⁻⁵', ['1 × 10⁻²', '1 × 10⁻³', '1 × 10⁻⁴'], 'Ka ≈ (10⁻³)² ÷ 0.10 = 10⁻⁵', { a: 'et' }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
