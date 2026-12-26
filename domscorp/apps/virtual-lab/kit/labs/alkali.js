(function (Kit) {
const { round, slip, art } = Kit;
const AK = { Li: ['Lithium', 6.94, 180, 'It fizzes gently and floats.', .25, '#d8dde0'], Na: ['Sodium', 22.99, 98, 'It melts into a ball and rushes about.', .5, '#e6e2c8'], K: ['Potassium', 39.1, 63, 'It catches fire with a lilac flame.', .8, '#cdd6e8'] };
Kit.add({
  id: 'alkali', name: 'Alkali metals in water', subject: 'Chemistry', year: 1, code: '1.2.1.CS1', from: 'Chemistry learner material, SHS 1, periodicity (the activity is our own)',
  finds: 'Drop three metals in water and compare them safely.', wall: ['#29505a', '#152f36'],
  aim: 'Lithium, sodium and potassium are in the same group. How do they change as you go down?',
  steps: ['Choose the metal.', 'Change its mass and collect the hydrogen.', 'Compare how fast each one reacts.'],
  words: [[/alkali metals?|group (1|one|i)\b/, 12], [/(lithium|sodium|potassium).*water|water.*(lithium|sodium|potassium)/, 11], [/down (a|the) group|group trend/, 10], [/reactivity of metals with water/, 9]],
  set: { m: { label: 'Metal', of: Object.fromEntries(Object.entries(AK).map(([k, x]) => [k, x[0]])), start: 'Na' }, w: { label: 'Mass', min: .05, max: .5, step: .05, unit: ' g', dp: 2, start: .2 } }, hold: ['m'], button: 'Drop it in', time: 1500,
  tip: 'Your teacher does this behind a screen with a tiny piece. Here you can try more. 1 mole of gas is 24 000 cm³.',
  model: v => ({ V: v.w / AK[v.m][1] / 2 * 24000, t: 90 * v.w ** .5 * { Li: 1, Na: .3, K: .1 }[v.m] }), read: (v, m) => ({ w: v.w, V: round(m.V * (1 + slip(.015)), 0), t: Math.max(1, Math.round(m.t + slip(.5))) }), cols: [['w', 'Mass, g', 2], ['V', 'Hydrogen, cm³', 0], ['t', 'Time, s']],
  x: { k: 'w', label: 'Mass, g', name: 'mass', max: .55, step: .1, dp: 1 }, y: { k: 'V', label: 'Hydrogen, cm³', least: 120 }, sweep: () => [.05, .15, .25, .35, .45, .5].map(w => ({ w })),
  found: (f, v) => `Gradient = <strong>${f.m.toFixed(0)} cm³ from each gram</strong>. ${AK[v.m][3]}`,
  ask: { title: 'Find the relative atomic mass', q: '2 moles of the metal give 1 mole of hydrogen, 24 000 cm³. Use your gradient to find the <strong>relative atomic mass</strong>.', unit: '', tol: .05, right: f => 12000 / f.m, well: (w, v) => `The accepted value for ${AK[v.m][0].toLowerCase()} is ${AK[v.m][1]}.`, work: f => `<p>1 mole of metal gives 12 000 cm³.</p><p>Molar mass = 12 000 ÷ ${f.m.toFixed(0)} = <strong>${(12000 / f.m).toFixed(1)}</strong></p>`, slips: [[f => 24000 / f.m, 'Two atoms of the metal make one molecule of H₂, so use 12 000.']] },
  exact: v => AK[v.m][1],
  limits: 'The times are only rough guides. All the hydrogen is caught here, but a real piece of potassium burns some of it. Never try this at home.',
  scene: (v, m, u, last) => { const t = last ? 1 : u, x = 150 + (t && !last ? 60 * Math.sin(t * 20 * AK[v.m][4]) : 0), r = (6 + 20 * v.w ** .33) * (last ? 0 : 1 - t * .8), run = t > 0 && t < 1, pink = t; let b = ''; if (run) for (let i = 0; i < 6 + 14 * AK[v.m][4]; i++) b += `<circle cx="${x - 26 + (i * 17) % 52}" cy="${262 + (i * 11 + t * 60) % 26}" r="3" fill="#fff" fill-opacity=".8"/>`; return art.bench + `<path d="M42 262h256v134q0 12-12 12H54q-12 0-12-12z" fill="rgb(${Math.round(150 + 70 * pink)},${Math.round(205 - 115 * pink)},${Math.round(225 - 55 * pink)})" fill-opacity=".85"/><path d="M40 190v208q0 14 14 14h232q14 0 14-14V190" fill="none" stroke="#fff" stroke-width="5"/>` + b + (r > 1 ? `<ellipse cx="${x}" cy="${260 - r * .3}" rx="${r}" ry="${v.m === 'Li' ? r * .7 : r}" fill="${AK[v.m][5]}" stroke="#fff"/>` : '') + (run && v.m === 'K' ? `<path d="M${x} ${180 - 10 * Math.sin(t * 60)}q26 42 0 72q-26-30 0-72z" fill="#c08cff"/>` : '') + '<path d="M390 70h110v26H390zM404 96v190M486 96v190M404 286h82" fill="none" stroke="#fff" stroke-width="4"/>' + `<path d="M406 98h78v${180 * Math.min(1, m.V * t / 900)}h-78z" fill="#ffd34d" fill-opacity=".45"/>` + art.screen(380, 306, 130, last ? last.V + ' cm³' : t ? '. . .' : '?', 'Hydrogen') + art.text(40, 50, `${AK[v.m][0]}, ${v.w.toFixed(2)} g`, 22) + art.text(40, 80, last ? AK[v.m][3] : 'Water with phenolphthalein', 17) + art.text(40, 106, last ? `All gone in ${last.t} s. Pink shows an alkali.` : '', 16); },
  quiz: () => [
    [1, 'Which gas do alkali metals make in water?', 'Hydrogen', ['Oxygen', 'Carbon dioxide', 'Chlorine'], 'It burns with a squeaky pop.', {}],
    [2, 'Why does the water turn pink with phenolphthalein?', 'A metal hydroxide forms', ['An acid forms', 'The metal is pink', 'The water gets hot'], '2Na + 2H₂O → 2NaOH + H₂', { m: 'Na' }],
    [2, 'Which of these reacts fastest with water?', 'Potassium', ['Lithium', 'Sodium', 'All the same'], 'Reactivity rises down group 1.', { m: 'K' }],
    [3, 'What volume of hydrogen does 0.46 g of sodium give? (Na = 23, 24 000 cm³ per mole)', '240 cm³', ['480 cm³', '120 cm³', '24 cm³'], '0.020 mol of Na gives 0.010 mol of H₂.', { m: 'Na', w: .45 }],
    [4, 'Why is potassium more reactive than lithium?', 'Its outer electron is further from the nucleus and easier to lose', ['It has fewer electrons', 'It is harder', 'Its nucleus has fewer protons'], 'The inner shells also shield the outer electron.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
