(function (Kit) {
const { round, slip, art } = Kit;
const OC = { glucose: ['Glucose', 40, 6.71], ethanol: ['Ethanol', 52.1, 13.1], naph: ['Naphthalene', 93.7, 6.3], urea: ['Urea', 20, 6.71] };
Kit.add({
  id: 'combust', name: 'How much carbon?', subject: 'Chemistry', year: 1, code: '1.3.1.CS1', from: 'Chemistry learner material, SHS 1, Activity 9.5 (the measurement by burning is our own)',
  finds: 'Burn a compound and find its percentage of carbon.', wall: ['#5e3a1a', '#3a2410'],
  aim: 'Burn an organic compound and trap the gases. How much carbon and hydrogen does it hold?',
  steps: ['Choose a compound.', 'Burn a weighed sample.', 'Use the mass of carbon dioxide to find the carbon.'],
  words: [[/elemental analysis|combustion analysis/, 10], [/percentage (of )?(carbon|composition)/, 9], [/empirical formula/, 8], [/organic compound.*(carbon|element)/, 6], [/lassaigne/, 6]],
  set: { c: { label: 'Compound', of: Object.fromEntries(Object.entries(OC).map(([k, x]) => [k, x[0]])), start: 'glucose' }, w: { label: 'Mass burned', min: .1, max: 1, step: .1, unit: ' g', dp: 1, start: .5 } }, hold: ['c'], button: 'Burn the sample', time: 1400,
  tip: 'The first tube traps water. The second traps carbon dioxide. Weigh each before and after.',
  model: v => ({ h: v.w * OC[v.c][2] / 100 * 9, o: v.w * OC[v.c][1] / 100 * 44 / 12 }), read: (v, m) => ({ c: OC[v.c][0], w: v.w, h: round(m.h * (1 + slip(.015)), 3), o: round(m.o * (1 + slip(.015)), 3) }), cols: [['c', 'Compound'], ['w', 'Burned, g', 1], ['h', 'Water, g', 3], ['o', 'Carbon dioxide, g', 3]],
  x: { k: 'w', label: 'Mass burned, g', name: 'mass', max: 1.1, step: .2, dp: 1 }, y: { k: 'o', label: 'Carbon dioxide, g', least: .5 }, sweep: () => [.1, .3, .5, .7, .9, 1].map(w => ({ w })),
  found: f => `Gradient = <strong>${f.m.toFixed(3)} g</strong> of carbon dioxide from each gram burned.`,
  ask: { title: 'Find the percentage of carbon', q: 'In 44 g of carbon dioxide there are 12 g of carbon. Use your gradient to find the percentage of carbon in the compound.', unit: '%', tol: .02, right: f => f.m * 12 / 44 * 100, well: (w, v) => `The formula gives ${OC[v.c][1]}%.`, work: f => `<p>Carbon from 1 g = ${f.m.toFixed(3)} × 12 ÷ 44 = ${(f.m * 12 / 44).toFixed(3)} g</p><p>Percentage = <strong>${(f.m * 1200 / 44).toFixed(1)}%</strong></p>`, slips: [[f => f.m * 100, 'That is the percentage as carbon dioxide. Multiply by 12 ÷ 44.'], [f => f.m * 12 / 44, 'Multiply by 100 for a percentage.']] },
  exact: v => OC[v.c][1],
  limits: 'All the compound burns in plenty of oxygen, and the tubes trap every bit of gas. Urea also gives nitrogen, which passes through.',
  scene: (v, m, u, last) => {
    const t = last ? 1 : u; let s = art.bench + '<rect x="40" y="180" width="190" height="56" rx="28" fill="#fff" fill-opacity=".2" stroke="#fff" stroke-width="4"/><path d="M230 208H280M370 208H410M500 208H580M10 208h30" stroke="#fff" stroke-width="7"/><path d="M120 236v60M150 236v60" stroke="none"/><path d="M106 226h60l-8 8h-44z" fill="#d5dade"/>'; if (t < 1) s += `<path d="M112 226q24 ${-26 * (1 - t)} 48 0z" fill="#fff"/>`;
    s += '<path d="M136 330q-26-26 0-66 0 20 12 26 10-14 5-30 32 36 7 70z" fill="#ff8a3c"/><path d="M116 330h50v86h-50z" fill="#59646b"/>'; for (const [x, c, n, q] of [[280, '#9fd3ff', 'Water trap', m.h], [410, '#c9b7f0', 'CO₂ trap', m.o]]) s += `<rect x="${x}" y="176" width="90" height="64" rx="8" fill="${c}" fill-opacity=".85" stroke="#fff" stroke-width="3"/>` + art.text(x + 45, 166, n, 15, 'middle') + art.screen(x - 12, 280, 114, `+${(q * t).toFixed(2)} g`);
    if (u > 0 && !last) for (let i = 0; i < 9; i++) s += `<circle cx="${170 + ((i * 47 + u * 500) % 330)}" cy="${204 + i % 3 * 5}" r="4" fill="#ffe27a"/>`; return s + art.text(12, 196, 'O₂', 15) + art.text(40, 70, OC[v.c][0], 22) + art.text(40, 98, `${v.w.toFixed(1)} g burned`, 17);
  },
  quiz: () => [
    [1, 'Which gas shows that a compound contains carbon when it burns?', 'Carbon dioxide', ['Oxygen', 'Hydrogen', 'Nitrogen'], 'It turns limewater milky.', {}],
    [2, 'How much hydrogen is in 18 g of water?', '2 g', ['1 g', '16 g', '9 g'], 'Two hydrogen atoms in each molecule: 2 ÷ 18.', {}],
    [2, 'A compound is 40% carbon, 6.7% hydrogen and 53.3% oxygen. What is its empirical formula?', 'CH₂O', ['CHO', 'C₂H₂O', 'CH₄O'], '3.33 : 6.7 : 3.33 is 1 : 2 : 1.', { c: 'glucose' }],
    [3, 'The empirical formula is CH₂O and the molar mass is 180 g/mol. What is the molecular formula?', 'C₆H₁₂O₆', ['CH₂O', 'C₃H₆O₃', 'C₆H₆O₆'], '180 ÷ 30 = 6.', { c: 'glucose' }],
    [4, 'Some carbon dioxide leaks out before the trap. What happens to the result for carbon?', 'It is too low', ['It is too high', 'It does not change', 'It becomes 100%'], 'Less gas is weighed than was made.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
