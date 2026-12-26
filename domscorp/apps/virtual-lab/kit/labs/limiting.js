(function (Kit) {
const { round, slip, art } = Kit;
Kit.add({
  id: 'limiting', name: 'Limiting reagent', subject: 'Chemistry', year: 1, code: '1.1.1.CS2', from: 'Chemistry learner material, SHS 1, Activity 3.10',
  finds: 'Add more metal until the acid runs out.', wall: ['#5a5a20', '#383812'],
  aim: 'Drop more and more magnesium into the same amount of acid. Why does the gas stop increasing?',
  steps: ['Choose the acid.', 'Set the mass of magnesium and collect the gas.', 'Find where the graph goes flat.'],
  words: [[/limiting (reagent|reactant)/, 10], [/\bexcess\b/, 6], [/magnesium.*acid/, 5], [/stoichiometr|mole ratio/, 8], [/runs? out/, 4]],
  set: { c: { label: 'Acid, 50 cm³', of: { 0.2: '0.2 mol/dm³', 0.3: '0.3 mol/dm³', 0.4: '0.4 mol/dm³' }, start: '0.2' }, w: { label: 'Magnesium', min: .02, max: .4, step: .02, unit: ' g', dp: 2, start: .06 } }, hold: ['c'], curve: true, need: 7, button: 'Add the magnesium', time: 1500,
  tip: 'Mg + 2HCl → MgCl₂ + H₂. One mole of gas fills 24 dm³ here.',
  model: v => { const n = Math.min(v.w / 24.3, v.c * .05 / 2); return { V: n * 24000, left: Math.max(0, v.w - v.c * .05 / 2 * 24.3) }; }, read: (v, m) => ({ w: v.w, V: Math.max(0, round(m.V * (1 + slip(.015)), 0)), l: m.left > .0005 ? 'Magnesium' : 'Acid' }), cols: [['w', 'Magnesium, g', 2], ['V', 'Gas, cm³'], ['l', 'Left over']],
  x: { k: 'w', label: 'Magnesium, g', name: 'mass', max: .4, step: .1, dp: 1 }, y: { k: 'V', label: 'Gas, cm³', max: 280, step: 40 }, sweep: () => [.02, .06, .1, .12, .14, .18, .22, .24, .28, .34, .4].map(w => ({ w })),
  found: () => 'At first, more magnesium gives more gas, because the <strong>magnesium</strong> runs out. On the flat part, the <strong>acid</strong> runs out, so extra magnesium is left over.',
  ask: { title: 'Find the exact amount', q: v => `50 cm³ of ${v.c} mol/dm³ acid holds ${(v.c * .05).toFixed(3)} mol of HCl, and each mole of Mg needs 2 moles of HCl. What mass of Mg (24.3 g/mol) uses up all the acid?`, unit: 'g', tol: .02, right: (f, v) => v.c * .05 / 2 * 24.3, well: () => 'This is where your graph turns flat.', work: (f, v) => `<p>Moles of Mg = ${(v.c * .05).toFixed(3)} ÷ 2 = ${(v.c * .025).toFixed(4)} mol</p><p>Mass = ${(v.c * .025).toFixed(4)} × 24.3 = <strong>${(v.c * .025 * 24.3).toFixed(3)} g</strong></p>`, slips: [[(f, v) => v.c * .05 * 24.3, 'Each mole of Mg needs two moles of HCl. Divide by 2.']] },
  exact: v => v.c * .025 * 24.3,
  limits: 'No gas escapes, and none dissolves. Hydrogen burns with a pop, so keep flames away.',
  scene: (v, m, u, last) => {
    const t = last ? 1 : u, V = m.V * t; let s = art.bench + `<path d="M100 170h50v80l60 146H40l60-146z" fill="#fff" fill-opacity=".15" stroke="#fff" stroke-width="5"/><path d="M76 316h98l32 76H44z" fill="#d5ecd0"/><path d="M125 170V120H290" fill="none" stroke="#fff" stroke-width="8"/>`;
    if (u > 0 || last) for (let i = 0; i < (last ? 0 : 14); i++) s += `<circle cx="${70 + (i * 37) % 110}" cy="${330 + (i * 23 + u * 90) % 56}" r="${3 + i % 3}" fill="#fff"/>`; const r = Math.ceil((last ? m.left : v.w) * 30); for (let i = 0; i < r; i++) s += `<rect x="${64 + (i * 29) % 120}" y="${380 - (i % 3) * 4}" width="18" height="6" rx="2" fill="#c3ccd2" stroke="#59646b"/>`;
    s += `<rect x="290" y="92" width="240" height="56" rx="4" fill="#fff" fill-opacity=".9"/><path d="M${300 + V * .78} 92v56M${300 + V * .78} 120h70" stroke="#59646b" stroke-width="7"/>`; for (let i = 0; i <= 14; i++) s += `<path d="M${298 + i * 15.6} 148v${i % 2 ? -8 : -14}" stroke="#1d2529" stroke-width="1.500"/>`;
    return s + art.text(410, 82, 'Gas syringe', 15, 'middle') + art.screen(330, 210, 150, V.toFixed(0) + ' cm³', 'Hydrogen') + art.text(405, 330, last ? (m.left > .0005 ? 'Some magnesium is left' : 'All the magnesium has gone') : `${v.w.toFixed(2)} g of magnesium`, 18, 'middle');
  },
  quiz: () => [
    [1, 'What is the limiting reagent?', 'The reactant that is used up first', ['The reactant with the most mass', 'The product', 'The catalyst'], 'It decides how much product forms.', {}],
    [2, '2H₂ + O₂ → 2H₂O. 4 mol of H₂ meets 3 mol of O₂. Which is left over?', '1 mol of O₂', ['1 mol of H₂', '2 mol of H₂', 'Nothing'], '4 mol of H₂ needs only 2 mol of O₂.', {}],
    [2, 'What is true on the flat part of the graph?', 'The acid is the limiting reagent', ['The magnesium is the limiting reagent', 'The reaction has not started', 'The gas is escaping'], 'Extra magnesium has no acid to react with.', { w: .3 }],
    [3, 'What volume of hydrogen comes from 0.243 g of magnesium in excess acid? (24 dm³/mol)', '240 cm³', ['24 cm³', '480 cm³', '120 cm³'], '0.01 mol of Mg gives 0.01 mol of H₂.', {}],
    [4, 'A reaction should give 5.0 g but gives 4.0 g. What is the percentage yield?', '80%', ['125%', '20%', '90%'], '4.0 ÷ 5.0 × 100.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
