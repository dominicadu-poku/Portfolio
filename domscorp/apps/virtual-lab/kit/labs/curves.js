(function (Kit) {
const { round, slip, art } = Kit;
const AA = { s: ['Hydrochloric acid (strong)', 1e6], w: ['Ethanoic acid (weak)', 1.8e-5] }, BB = { s: ['Sodium hydroxide (strong)', 1e6], w: ['Ammonia (weak)', 1.8e-5] };
/* 25 cm3 of 0.10 acid, base 0.10. The charges must balance. */
const at = (a, b, V) => { const T = 25 + V, ca = 2.5 / T, cb = .1 * V / T, Ka = AA[a][1], Kb = BB[b][1]; let lo = 0, hi = 14; for (let i = 0; i < 40; i++) { const p = (lo + hi) / 2, H = 10 ** -p, O = 1e-14 / H; (H - O + cb * Kb / (Kb + O) - ca * Ka / (Ka + H) > 0 ? lo = p : hi = p); } return lo; };
Kit.add({
  id: 'curves', name: 'Titration curves', subject: 'Chemistry', year: 3, code: '3.1.2.CS3', from: 'Chemistry learner material, SHS 3, indicators and titration curves; SHS 2, Activity 4.15',
  finds: 'Follow the pH through a titration and choose an indicator.', wall: ['#5e2f45', '#3a1a29'],
  aim: 'Add alkali to acid and watch the pH. Where does it jump, and which indicator changes colour there?',
  steps: ['Choose an acid and a base.', 'Add the base in steps, with small steps near 25 cm³.', 'Choose an indicator that changes on the steep part.'],
  words: [[/titration curves?/, 20], [/(choose|choice|which|right|suitable).*indicator/, 9], [/equivalence point|end ?point/, 8], [/phenolphthalein|methyl orange/, 5], [/\bph\b.*titration|titration.*\bph\b/, 9]],
  set: { a: { label: 'Acid in the flask', of: Object.fromEntries(Object.entries(AA).map(([k, x]) => [k, x[0]])), start: 's' }, b: { label: 'Base in the burette', of: Object.fromEntries(Object.entries(BB).map(([k, x]) => [k, x[0]])), start: 's' }, V: { label: 'Base added', min: 0, max: 50, step: .5, unit: ' cm³', dp: 1, start: 10 } }, hold: ['a', 'b'], curve: true, need: 8, button: 'Read the pH meter', time: 800,
  tip: 'The flask starts with 25.0 cm³ of 0.10 mol/dm³ acid. The base is also 0.10 mol/dm³.',
  model: v => ({ pH: at(v.a, v.b, v.V) }), read: (v, m) => ({ V: v.V, pH: round(m.pH + slip(.03), 2) }), cols: [['V', 'Base added, cm³', 1], ['pH', 'pH', 2]],
  x: { k: 'V', label: 'Base added, cm³', name: 'volume', max: 52, step: 10 }, y: { k: 'pH', label: 'pH', max: 14, step: 2 }, sweep: () => [0, 5, 10, 15, 20, 22, 24, 24.5, 25, 25.5, 26, 28, 30, 40, 50].map(V => ({ V })),
  found: (f, v) => `The acid is just used up at 25.0 cm³, where the pH is about <strong>${at(v.a, v.b, 25).toFixed(1)}</strong>.`,
  decide: { title: 'Choose the indicator', q: v => `Methyl orange changes between pH 3.1 and 4.4. Phenolphthalein changes between pH 8.2 and 10. Which will work for this titration: ${v.a === 's' ? 'strong' : 'weak'} acid with ${v.b === 's' ? 'strong' : 'weak'} base?`, options: ['Methyl orange only', 'Phenolphthalein only', 'Either one', 'Neither one'], right: v => ({ ss: 2, ws: 1, sw: 0, ww: 3 })[v.a + v.b], why: v => ({ ss: 'The steep part runs from about pH 3 to pH 11, so both change colour within a drop or so of 25.0 cm³.', ws: 'The steep part runs from about pH 7 to pH 11. Methyl orange would change much too early.', sw: 'The steep part runs from about pH 3 to pH 7. Phenolphthalein would change much too late.', ww: 'There is no steep part, so no indicator gives a sharp change. Use a pH meter.' })[v.a + v.b] },
  limits: 'Everything is at 25 °C and mixes at once. The coloured bands show where each indicator changes. Real eyes see the change a little before or after.',
  scene: (v, m, u, last) => {
    const t = last ? 1 : u, X = V => 330 + V * 4.6, Y = p => 330 - p * 19; let s = art.bench + '<path d="M70 416V30M40 412h150" stroke="#8a9097" stroke-width="10"/><path d="M70 70h76" stroke="#8a9097" stroke-width="7"/>' + `<rect x="138" y="24" width="22" height="200" fill="#fff" fill-opacity=".25" stroke="#fff" stroke-width="3"/><rect x="140" y="${26 + v.V * 3.7}" width="18" height="${196 - v.V * 3.7}" fill="#dcecf2"/><path d="M149 224v24M137 234h24" stroke="#fff" stroke-width="5"/>`;
    if (t > 0 && t < 1) s += `<circle cx="149" cy="${256 + (t * 400) % 50}" r="4" fill="#dcecf2"/>`; s += `<path d="M108 384l24-74h34l24 74q2 20-14 20h-54q-16 0-14-20z" fill="${m.pH > 8.2 ? '#f08fbd' : '#e6f1f4'}" fill-opacity=".9"/><path d="M131 262v42l-34 90q-2 16 12 16h80q14 0 12-16l-34-90v-42M124 262h50" fill="none" stroke="#fff" stroke-width="4"/>`;
    s += `<rect x="330" y="${Y(14)}" width="230" height="266" fill="#fbf8ef"/><rect x="330" y="${Y(4.4)}" width="230" height="${1.3 * 19}" fill="#f29a3c" fill-opacity=".6"/><rect x="330" y="${Y(10)}" width="230" height="${1.8 * 19}" fill="#f08fbd" fill-opacity=".6"/>` + art.text(556, Y(3.45), 'Methyl orange', 14, 'end', '#1d2529') + art.text(336, Y(8.85), 'Phenolphthalein', 14, 'start', '#1d2529');
    let d = ''; for (let V = 0; V <= v.V; V += .5) d += `${d ? 'L' : 'M'}${X(V)} ${Y(at(v.a, v.b, V)).toFixed(1)}`; s += `<path d="${d}" fill="none" stroke="#1d2529" stroke-width="3"/><circle cx="${X(v.V)}" cy="${Y(m.pH)}" r="6" fill="#d8322a"/>` + [0, 7, 14].map(p => art.text(322, Y(p) + 5, p, 14, 'end')).join('') + art.text(330, 350, '0', 14) + art.text(560, 350, '50 cm³', 14, 'end') + art.text(322, Y(10.4), 'pH', 15, 'end');
    return s + art.text(330, 390, `${v.V.toFixed(1)} cm³ added, pH ${last ? last.pH.toFixed(2) : t ? '. . .' : '?'}`, 18) + art.text(196, 300, 'Flask with', 14) + art.text(196, 318, 'phenolphthalein', 14);
  },
  quiz: () => [
    [1, 'What is the pH of a strong acid and strong base titration when both are just used up?', '7', ['1', '5', '14'], 'Only a neutral salt and water are left.', { a: 's', b: 's', V: 25 }],
    [2, 'Which indicator suits ethanoic acid with sodium hydroxide?', 'Phenolphthalein', ['Methyl orange', 'Either one', 'Neither one'], 'The jump is on the alkaline side.', { a: 'w', b: 's', V: 25 }],
    [2, 'What does the steep part of the curve show?', 'One drop changes the pH a lot', ['The acid is getting stronger', 'The base has run out', 'The solution is boiling'], 'Almost no acid is left to react with the drop.', { V: 24.5 }],
    [3, 'Why is the pH above 7 when ethanoic acid has just been neutralised by NaOH?', 'Ethanoate ions react with water and make OH⁻', ['Too much NaOH was added', 'Some acid is left', 'The water is impure'], 'This is salt hydrolysis.', { a: 'w', b: 's', V: 25 }],
    [4, 'In a weak acid titration, what is the pH half way to the equivalence point?', 'Equal to the pKa of the acid', ['7', 'Half of the final pH', 'Equal to the volume'], 'Half the acid has become its salt, so [HA] = [A⁻].', { a: 'w', b: 's', V: 12.5 }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
