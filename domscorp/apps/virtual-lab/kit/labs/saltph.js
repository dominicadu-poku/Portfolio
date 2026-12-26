(function (Kit) {
const { round, slip, art } = Kit;
const SA = { NH4Cl: ['Ammonium chloride', 1 / 1.8e-5, 'acid', 'NH₄⁺'], CH3COONa: ['Sodium ethanoate', 1 / 1.74e-5, 'base', 'CH₃COO⁻'], Na2CO3: ['Sodium carbonate', 1 / 4.7e-11, 'base', 'CO₃²⁻'] };
const ion = v => { const K = 1e-14 * SA[v.s][1], c = +v.c; return (-K + Math.sqrt(K * K + 4 * K * c)) / 2; };
Kit.add({
  id: 'saltph', name: 'pH of salt solutions', subject: 'Chemistry', year: 3, code: '3.1.2.CS2', from: 'Chemistry learner material, SHS 3, Activity 2.1',
  finds: 'Dilute a salt solution and follow its pH.', wall: ['#2d4f63', '#182d3a'],
  aim: 'A solution of a salt need not be neutral. How does its pH change when you add water?',
  steps: ['Choose the salt.', 'Change the concentration.', 'Plot the pH against log c.'],
  words: [[/ph of (a |an |the )?(salt|ammonium|sodium)/, 11], [/hydrolysis constant|degree of hydrolysis|\bkh\b/, 11], [/salt solutions?/, 9], [/dilut.*salt|salt.*dilut/, 9]],
  set: { s: { label: 'Salt', of: Object.fromEntries(Object.entries(SA).map(([k, x]) => [k, x[0]])), start: 'NH4Cl' }, c: { label: 'Concentration', of: Object.fromEntries(['0.01', '0.03', '0.10', '0.30', '1.00'].map(c => [c, c + ' mol/dm³'])), start: '0.10' } }, hold: ['s'], button: 'Read the pH',
  tip: 'The pH meter has been checked with two buffers.',
  model: v => { const h = ion(v); return { pH: SA[v.s][2] === 'acid' ? -Math.log10(h) : 14 + Math.log10(h) }; }, read: (v, m) => ({ c: v.c, q: round(Math.log10(+v.c), 2), P: round(m.pH + slip(.03), 2), a: SA[v.s][2] === 'acid' ? 'Acidic' : 'Alkaline' }), cols: [['c', 'c, mol/dm³'], ['q', 'log c', 2], ['P', 'pH', 2], ['a', 'Solution']],
  x: { k: 'q', label: 'log c', name: 'concentration', max: 0, min: -2.5, step: .5, dp: 1 }, y: { k: 'P', label: 'pH', max: 14, min: 0, step: 2 }, sweep: () => ['0.01', '0.03', '0.10', '0.30', '1.00'].map(c => ({ c })),
  found: (f, v) => `The pH changes by about <strong>${Math.abs(f.m).toFixed(2)}</strong> each time the solution is made ten times weaker. It moves towards 7.`,
  ask: { title: 'Find the ion concentration', q: v => `Use your line to find the pH at <strong>0.10 mol/dm³</strong>. What is the ${SA[v.s][2] === 'acid' ? 'H⁺' : 'OH⁻'} concentration, in <strong>10⁻⁶ mol/dm³</strong>?`, unit: '× 10⁻⁶ mol/dm³', tol: .15, right: (f, v) => 1e6 * 10 ** (SA[v.s][2] === 'acid' ? -(f.c - f.m) : f.c - f.m - 14), well: (w, v) => `The ion ${SA[v.s][3]} takes part in a reaction with water. This is hydrolysis.`, work: (f, v) => { const p = f.c - f.m, a = SA[v.s][2] === 'acid', q = a ? -p : p - 14; return `<p>At log c = −1, pH = ${p.toFixed(2)}</p>${a ? '' : `<p>pOH = 14 − ${p.toFixed(2)} = ${(14 - p).toFixed(2)}</p>`}<p>${a ? '[H⁺]' : '[OH⁻]'} = 10^${q.toFixed(2).replace('-', '−')} = <strong>${(1e6 * 10 ** q).toPrecision(3)} × 10⁻⁶ mol/dm³</strong></p>`; } },
  exact: v => 1e6 * ion({ ...v, c: .1 }), close: .3,
  limits: 'Activity effects in strong solutions are left out, so real readings at 1 mol/dm³ differ a little. Only the first step of the carbonate reaction is counted.',
  scene: (v, m, u, last) => { const p = last ? last.P : m.pH; return art.bench + art.beaker(80, 230, 190, 182, .7, '#a9d5e6') + `<path d="M164 120h22v190h-22z" fill="#e6eaec" stroke="#8a9097" stroke-width="2"/><circle cx="175" cy="316" r="13" fill="#cfeaf5" stroke="#8a9097" stroke-width="3"/><path d="M175 120Q175 60 300 70T390 130" fill="none" stroke="#1d2529" stroke-width="5"/><rect x="370" y="110" width="190" height="120" rx="12" fill="#5d6a72" stroke="#fff" stroke-width="2"/>` + art.screen(390, 126, 150, p.toFixed(2), 'pH') + art.text(30, 40, SA[v.s][0], 22) + art.text(30, 68, `${(+v.c).toFixed(2)} mol/dm³`, 17) + art.strip(368, 290, p) + art.text(466, 370, SA[v.s][2] === 'acid' ? 'Acidic' : 'Alkaline', 19, 'middle'); },
  quiz: () => [
    [1, 'What is the pH of a solution of ammonium chloride?', 'Below 7', ['Exactly 7', 'Above 7', 'Exactly 14'], 'It comes from a strong acid and a weak base.', { s: 'NH4Cl' }],
    [2, 'Which ion makes a sodium ethanoate solution alkaline?', 'CH₃COO⁻', ['Na⁺', 'Cl⁻', 'NH₄⁺'], 'It takes H⁺ from water and leaves OH⁻.', { s: 'CH3COONa' }],
    [2, 'Which salt gives a neutral solution?', 'Potassium nitrate', ['Sodium carbonate', 'Ammonium sulfate', 'Aluminium chloride'], 'It comes from a strong acid and a strong base.', {}],
    [3, 'An acidic salt solution is diluted with a lot of water. What happens to its pH?', 'It rises towards 7', ['It falls towards 0', 'It rises above 7', 'It does not change'], 'The H⁺ ions become fewer in each dm³.', { s: 'NH4Cl', c: '0.01' }],
    [4, 'Why can sodium carbonate solution remove grease?', 'Its OH⁻ ions break fats into soap', ['Its Na⁺ ions are sticky', 'It is acidic', 'It gives off oxygen'], 'This is why washing soda works.', { s: 'Na2CO3', c: '1.00' }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
