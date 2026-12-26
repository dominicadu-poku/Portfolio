(function (Kit) {
const { round, slip, art } = Kit;
/* Fe3+ + SCN- = FeSCN2+. K = 200 at 25 C, heat of reaction -15 kJ/mol (published values vary). */
const CH = { none: ['Nothing (compare)', 1, 1, 25], fe: ['Add iron(III) ions', 3, 1, 25], scn: ['Add thiocyanate ions', 1, 3, 25], f: ['Add sodium fluoride', .25, 1, 25], hot: ['Heat to 60 °C', 1, 1, 60], cold: ['Cool to 5 °C', 1, 1, 5] };
const red = ([, a, b, C]) => { const K = 200 * Math.exp(15000 / 8.314 * (1 / (C + 273) - 1 / 298)) / 1000, s = a + b + 1 / K; return (s - Math.sqrt(s * s - 4 * a * b)) / 2; }, base = red(CH.none);
Kit.add({
  id: 'shift', name: 'Push an equilibrium', subject: 'Chemistry', year: 2, code: '2.1.2.CS1', from: 'Chemistry learner material, SHS 2, Activity 3.7',
  finds: 'Disturb a red equilibrium and see which way it moves.', wall: ['#5a2f2c', '#381b19'],
  aim: 'Pale yellow iron(III) ions and colourless thiocyanate ions make a blood-red ion. What happens when you disturb the balance?',
  steps: ['Look at the starting colour.', 'Make one change at a time.', 'Decide which way the equilibrium moved.'],
  words: [[/le ?chatelier/, 10], [/thiocyanate|\bscn\b/, 10], [/equilibrium (shift|position|mov)|shift.*equilibrium/, 10], [/concentration.*equilibrium|equilibrium.*concentration/, 9], [/temperature.*equilibrium|equilibrium.*temperature/, 9]],
  set: { c: { label: 'Change', of: Object.fromEntries(Object.entries(CH).map(([k, x]) => [k, x[0]])), start: 'fe' } }, button: 'Make the change', time: 1300, need: 4,
  tip: 'Fe³⁺ + SCN⁻ ⇌ FeSCN²⁺. Only the product is red, so a darker red means more product.',
  model: v => ({ A: 4.7 * red(CH[v.c]) }), read: (v, m) => ({ c: CH[v.c][0], A: round(m.A + slip(.01), 2), w: v.c === 'none' ? 'No change' : m.A > 4.7 * base ? 'Darker red' : 'Paler', d: v.c === 'none' ? 'Balanced' : m.A > 4.7 * base ? 'To the right' : 'To the left' }), said: r => `${r.c}: ${r.w.toLowerCase()}.`, cols: [['c', 'Change'], ['A', 'Colorimeter reading', 2], ['w', 'Colour'], ['d', 'Equilibrium moved']], sweep: () => Object.keys(CH).map(c => ({ c })),
  decide: { title: 'What does heating tell you?', q: 'Compare the hot tube and the cold tube with the starting tube. What is true of the forward reaction, which makes the red ion?', options: ['It gives out heat', 'It takes in heat', 'It is not reversible', 'It needs a catalyst'], right: 0, why: 'Heating made less of the red ion. The equilibrium moved in the direction that takes in heat, which is backwards, so the forward reaction gives out heat.' },
  limits: 'The equilibrium constant is a typical value for dilute solutions. Published values differ, and so does the size of the heat change. Fluoride works by locking up iron(III) ions.',
  scene: (v, m, u, last) => {
    const t = last ? 1 : u, x = base + (red(CH[v.c]) - base) * t, col = q => { const k = Math.min(1, q / .5); return `rgb(${Math.round(240 - 95 * k)},${Math.round(196 - 180 * k)},${Math.round(130 - 105 * k)})`; }; let s = art.bench + '<path d="M90 300h330v16H90z" fill="#a5672f"/><path d="M96 300v116h14V300zM400 300v116h14V300z" fill="#8a5426"/>';
    s += art.tube(140, 110, 270, .62, col(base), 64) + art.tube(300, 110, 270, .62, col(x), 64) + art.text(172, 88, 'Start', 18, 'middle') + art.text(332, 88, 'After the change', 18, 'middle');
    if (v.c === 'hot' && u) s += '<path d="M332 412q-18-10 0-28 18 18 0 28z" fill="#ff8a3c"/>'; if (v.c === 'cold' && u) s += '<rect x="284" y="330" width="96" height="70" rx="8" fill="#bfe6f5" fill-opacity=".45"/>'; if (/^(fe|scn|f)$/.test(v.c) && !last && u > 0 && u < .5) s += `<circle cx="332" cy="${110 + u * 210}" r="7" fill="${v.c === 'fe' ? '#e8b94a' : '#fff'}"/>`;
    return s + art.screen(440, 120, 130, (4.7 * x).toFixed(2), 'Colorimeter') + (last ? art.text(505, 250, last.w, 20, 'middle') + art.text(505, 278, last.d === 'Balanced' ? 'Balanced' : 'Moved to ' + last.d.slice(3), 17, 'middle') : '');
  },
  quiz: () => [
    [1, "What does Le Chatelier's principle say?", 'A system at equilibrium shifts to oppose a change', ['Reactions always go forwards', 'Pressure has no effect', 'All reactions end up complete'], 'It predicts the direction of the shift.', {}],
    [2, 'You add more of a reactant. Which way does the equilibrium move?', 'Towards the products', ['Towards the reactants', 'It does not move', 'It stops'], 'This uses up some of what was added.', { c: 'fe' }],
    [2, 'At equilibrium, what is true of the two reactions?', 'They go at the same rate', ['They have both stopped', 'The forward one is faster', 'The reverse one is faster'], 'The amounts stay constant, but particles keep reacting.', { c: 'none' }],
    [3, 'Why does sodium fluoride make the red colour fade?', 'Fluoride removes free Fe³⁺ ions', ['Fluoride is a bleach', 'It adds more Fe³⁺ ions', 'It warms the solution'], 'With less Fe³⁺, the red ion breaks up to replace it.', { c: 'f' }],
    [4, 'Which change also alters the equilibrium constant?', 'Heating', ['Adding Fe³⁺', 'Adding SCN⁻', 'Adding a catalyst'], 'The constant depends only on temperature.', { c: 'hot' }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
