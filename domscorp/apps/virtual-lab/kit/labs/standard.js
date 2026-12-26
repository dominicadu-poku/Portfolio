(function (Kit) {
const { round, slip, art } = Kit;
const SA = { soda: ['Sodium carbonate', 106, '#e8f4f8'], salt: ['Sodium chloride', 58.5, '#eef4f6'], copper: ['Copper(II) sulfate crystals', 249.7, '#3f9be0'] };
Kit.add({
  id: 'standard', name: 'Make a standard solution', subject: 'Chemistry', year: 1, code: '1.1.1.CS2', from: 'Chemistry learner material, SHS 1, Activity 2.11',
  finds: 'Weigh a solid and make a solution of known strength.', wall: ['#1d5a6e', '#123844'],
  aim: 'Dissolve a weighed solid and make it up to the mark. How is the concentration linked to the mass?',
  steps: ['Choose a solid and a flask.', 'Weigh the solid and make the solution.', 'Use the graph to find the molar mass.'],
  words: [[/standard solution/, 10], [/molar (mass|solution)/, 8], [/concentration of (a|the) solution/, 7], [/\bmoles?\b|mole concept/, 6], [/volumetric flask/, 9], [/mol\/dm/, 6]],
  set: { s: { label: 'Solid', of: Object.fromEntries(Object.entries(SA).map(([k, x]) => [k, x[0]])), start: 'soda' }, V: { label: 'Flask', of: { 250: '250 cm³', 500: '500 cm³' }, start: '250' }, w: { label: 'Mass of solid', min: .5, max: 10, step: .5, unit: ' g', dp: 1, start: 4 } }, hold: ['s', 'V'], button: 'Dissolve and make up to the mark', time: 1200,
  tip: 'Dissolve the solid in a little water first. Then add water until the bottom of the curve sits on the mark.',
  model: v => ({ c: v.w / SA[v.s][1] / (v.V / 1000) }), read: (v, m) => ({ s: SA[v.s][0], w: v.w, c: round(m.c * (1 + slip(.01)), 4) }), cols: [['s', 'Solid'], ['w', 'Mass, g', 1], ['c', 'Concentration, mol/dm³', 4]],
  x: { k: 'w', label: 'Mass, g', name: 'mass', max: 11, step: 2 }, y: { k: 'c', label: 'Concentration, mol/dm³', least: .1 }, sweep: () => [.5, 2, 4, 6, 8, 10].map(w => ({ w })),
  found: f => `Gradient = <strong>${f.m.toFixed(4)} mol/dm³ per gram</strong>. Twice the mass gives twice the concentration.`,
  ask: { title: 'Find the molar mass', q: v => `Concentration = mass ÷ molar mass ÷ volume. The volume is ${v.V / 1000} dm³. What molar mass does your gradient give?`, unit: 'g/mol', tol: .015, right: (f, v) => 1 / (f.m * v.V / 1000), well: (w, v) => `The formula gives ${SA[v.s][1]} g/mol.`, work: (f, v) => `<p>Molar mass = 1 ÷ (gradient × volume)</p><p>= 1 ÷ (${f.m.toFixed(4)} × ${v.V / 1000}) = <strong>${(1 / (f.m * v.V / 1000)).toFixed(1)} g/mol</strong></p>`, slips: [[f => 1 / f.m, 'Include the volume in dm³.']] },
  exact: v => SA[v.s][1],
  limits: 'The solid is pure and dry, and none is lost on the way. In real work, rinse the beaker and funnel into the flask.',
  scene: (v, m, u, last) => {
    const t = last ? 1 : u, deep = Math.min(.9, .2 + m.c * (v.s === 'copper' ? 2.5 : .5)); let s = art.bench + `<path d="M285 60v120q-92 40-92 130 0 86 107 86t107-86q0-90-92-130V60" fill="#fff" fill-opacity=".12" stroke="#fff" stroke-width="5"/>`; const y = 370 - 250 * t;
    s += `<clipPath id="fl"><path d="M287 60v121q-92 42-92 129 0 84 105 84t105-84q0-87-92-129V60z"/></clipPath><g clip-path="url(#fl)"><rect x="180" y="${y}" width="240" height="${400 - y}" fill="${SA[v.s][2]}" fill-opacity="${deep}"/></g><path d="M280 120h40" stroke="#ff8a6a" stroke-width="3"/>` + art.text(330, 126, 'Mark', 15) + art.text(300, 330, v.V + ' cm³', 20, 'middle', '#fff', 800);
    s += `<rect x="24" y="330" width="140" height="70" rx="8" fill="#c3ccd2"/><path d="M44 322h100l-8 10H52z" fill="#8b969d"/>`; const h = u || last ? 0 : 6 + v.w * 2.5; if (h) s += `<path d="M58 322q36 ${-h * 2} 72 0z" fill="${SA[v.s][2]}"/>`; s += art.text(94, 374, v.w.toFixed(1) + ' g', 22, 'middle', '#1d2529', 800);
    return s + art.screen(430, 90, 150, last ? last.c.toFixed(3) : '–', 'mol/dm³') + art.text(24, 44, SA[v.s][0], 19);
  },
  quiz: pick => { const n = pick([.1, .2, .5]); return [
    [1, 'What is one mole of a substance?', 'About 6.02 × 10²³ particles of it', ['1 gram of it', '1 dm³ of it', '100 particles of it'], 'This number is the Avogadro constant.', {}],
    [2, `How many moles are in 500 cm³ of a ${n} mol/dm³ solution?`, `${n / 2} mol`, [`${n * 2} mol`, `${n * 500} mol`, `${n} mol`], 'Moles = concentration × volume in dm³.', {}],
    [2, 'What mass of sodium hydroxide (40 g/mol) makes 250 cm³ of a 1 mol/dm³ solution?', '10 g', ['40 g', '160 g', '4 g'], '0.25 mol × 40 g/mol.', {}],
    [3, 'Water is added above the mark by mistake. What happens to the concentration?', 'It is lower than planned', ['It is higher than planned', 'It does not change', 'It becomes zero'], 'The same moles are now in a larger volume.', {}],
    [4, 'Why is sodium hydroxide not used to make a standard solution by weighing?', 'It takes in water and carbon dioxide from the air', ['It does not dissolve', 'It is coloured', 'Its molar mass is not known'], 'Its mass keeps changing, so it is not a primary standard.', {}]
  ]; }
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
