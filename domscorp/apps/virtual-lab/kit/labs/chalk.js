(function (Kit) {
const { round, slip, art } = Kit;
const SA = { a: ['Chalk A', .92], b: ['Chalk B', .76], egg: ['Eggshell', .95], shell: ['Snail shell', .88] };
Kit.add({
  id: 'chalk', name: 'How pure is the chalk?', subject: 'Chemistry', year: 2, code: '2.1.2.CS2', from: 'Chemistry learner material, SHS 2, Activity 4.14',
  finds: 'Find the purity of chalk by back titration.', wall: ['#2d4d6b', '#1a2f43'],
  aim: 'Chalk does not dissolve in water, so you cannot titrate it directly. Dissolve it in extra acid, then titrate the acid that is left.',
  steps: ['Add a weighed sample to 50.0 cm³ of acid.', 'Titrate the acid that is left.', 'Repeat with other masses and find the purity.'],
  words: [[/back[- ]?titrat/, 10], [/chalk|eggshell|egg shell|snail/, 8], [/calcium carbonate/, 6], [/\bpurity\b|percentage pur|how pure/, 7]],
  set: { s: { label: 'Sample', of: Object.fromEntries(Object.entries(SA).map(([k, x]) => [k, x[0]])), start: 'a' }, m: { label: 'Mass of sample', min: .2, max: 1.2, step: .1, unit: ' g', dp: 2, start: .6 } }, hold: ['s'], button: 'Dissolve and titrate', time: 1600,
  tip: 'The acid is 50.0 cm³ of 0.500 mol/dm³ HCl. The burette holds 0.500 mol/dm³ NaOH.',
  model: v => ({ V: 50 - 40 * SA[v.s][1] * v.m }), read: (v, m) => { const V = round((m.V + slip(.12)) * 20, 0) / 20; return { s: SA[v.s][0], m: v.m, V, u: 50 - V }; }, cols: [['s', 'Sample'], ['m', 'Sample, g', 2], ['V', 'NaOH used, cm³', 2], ['u', 'Acid used by chalk, cm³', 2]],
  x: { k: 'm', label: 'Mass of sample, g', name: 'mass', max: 1.4, step: .2, dp: 1 }, y: { k: 'u', label: 'Acid used by the sample, cm³', max: 50, step: 10 }, sweep: () => [.2, .4, .6, .8, 1, 1.2].map(m => ({ m })),
  found: f => `Gradient = <strong>${f.m.toFixed(1)} cm³ of acid for each gram</strong>`,
  ask: { title: 'Find the purity', q: '1.00 g of pure calcium carbonate would use 40.0 cm³ of this acid. What percentage of <strong>your sample</strong> is calcium carbonate?', unit: '%', tol: .03, right: f => 100 * f.m / 40, well: () => 'This method also works for any solid base that will not dissolve in water.', work: f => `<p>CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂, so 1.00 g (0.0100 mol) needs 0.0200 mol of HCl. That is 40.0 cm³.</p><p>Purity = ${f.m.toFixed(1)} ÷ 40.0 × 100 = <strong>${(2.5 * f.m).toFixed(0)}%</strong></p>`, slips: [[f => 5 * f.m, 'One mole of CaCO₃ uses two moles of HCl. Check that step.'], [f => f.m, 'That is the acid used by one gram. Compare it with 40.0 cm³.']] },
  exact: v => 100 * SA[v.s][1],
  limits: 'The rest of each sample is assumed not to react with acid. The purities are made up for this activity. Real samples dissolve slowly and need gentle warming.',
  scene: (v, m, u, last) => {
    const t = last ? 1 : u, a = Math.min(1, t / .4), b = Math.max(0, (t - .4) / .6), V = last ? last.V : m.V * b; let s = art.bench + '<path d="M150 416V30M100 412h170" stroke="#8a9097" stroke-width="10"/><path d="M150 70h84" stroke="#8a9097" stroke-width="7"/>';
    s += `<rect x="226" y="24" width="22" height="210" fill="#e8f3f7" fill-opacity=".35" stroke="#fff" stroke-width="3"/><rect x="228" y="${26 + V * 3.6}" width="18" height="${206 - V * 3.6}" fill="#cfe9f5"/><path d="M237 234v26M225 244h24" stroke="#fff" stroke-width="5"/>`; if (b > 0 && b < 1) s += `<circle cx="237" cy="${270 + (b * 400) % 50}" r="4" fill="#cfe9f5"/>`;
    s += `<path d="M196 384l24-74h34l24 74q2 20-14 20h-54q-16 0-14-20z" fill="${last ? '#f3a9c6' : '#dff0f6'}" fill-opacity=".85"/><path d="M219 268v36l-34 90q-2 16 12 16h80q14 0 12-16l-34-90v-36M212 268h50" fill="none" stroke="#fff" stroke-width="4"/>`;
    if (a < 1 || t === 0) s += `<path d="M${237 - 18 * (1 - a) - 3} 402q${18 * (1 - a) + 3}-${26 * (1 - a) + 5} ${36 * (1 - a) + 6} 0z" fill="#fff"/>`; if (a > 0 && a < 1) for (let i = 0; i < 9; i++) s += `<circle cx="${212 + i * 6}" cy="${390 - (i * 23 + t * 300) % 70}" r="4" fill="#fff" fill-opacity=".8"/>`;
    return s + art.text(320, 70, `${SA[v.s][0]}, ${v.m.toFixed(2)} g`, 20) + art.text(320, 100, 'in 50.0 cm³ of acid', 17) + art.screen(330, 150, 200, V.toFixed(2) + ' cm³', 'NaOH from the burette') + art.text(320, 280, last ? 'Pink: all the acid is used up.' : t === 0 ? 'Ready' : a < 1 ? 'The chalk fizzes and dissolves.' : 'Titrating the acid that is left', 17);
  },
  quiz: () => [
    [1, 'Why is chalk not titrated directly?', 'It does not dissolve in water', ['It is not a base', 'It is too cheap', 'It has no colour'], 'A direct titration needs a solution.', {}],
    [2, 'What is measured in the second step of a back titration?', 'The acid that is left over', ['The chalk that is left over', 'The carbon dioxide', 'The water'], 'Acid used by chalk = acid at the start − acid left.', {}],
    [2, 'How many moles of HCl react with one mole of CaCO₃?', '2', ['1', '3', '4'], 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂', {}],
    [3, 'What must be true of the acid at the start?', 'There must be more than the chalk needs', ['There must be less than the chalk needs', 'It must be concentrated', 'It must be a weak acid'], 'Some acid has to be left to titrate.', { m: 1.2 }],
    [4, '0.80 g of a sample contains 0.60 g of CaCO₃. What is its purity?', '75%', ['48%', '60%', '133%'], '0.60 ÷ 0.80 × 100 = 75%.', { m: .8 }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
