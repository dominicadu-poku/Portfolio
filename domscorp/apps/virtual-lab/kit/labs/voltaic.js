(function (Kit) {
const { round, slip, art } = Kit;
const ME = { mg: ['Magnesium', -2.37, 'Mg²⁺', '#c9d0d3', '#eef4f6'], zn: ['Zinc', -.76, 'Zn²⁺', '#a9b4ba', '#eef4f6'], fe: ['Iron', -.44, 'Fe²⁺', '#7d8489', '#cfe5c8'], pb: ['Lead', -.13, 'Pb²⁺', '#6b7278', '#eef4f6'], cu: ['Copper', .34, 'Cu²⁺', '#c8743a', '#5db0ea'], ag: ['Silver', .8, 'Ag⁺', '#e6eaec', '#eef4f6'] };
Kit.add({
  id: 'voltaic', name: 'Make a voltaic cell', subject: 'Chemistry', year: 3, code: '3.1.2.CS4', from: 'Chemistry learner material, SHS 3, Activity 4.10',
  finds: 'Pair two metals and measure the voltage.', wall: ['#2a4a3a', '#172c22'],
  aim: 'Put two different metals in solutions of their own ions and join them. Which pair gives the most voltage?',
  steps: ['Choose two metals.', 'Read the voltmeter and see which way electrons flow.', 'Use your results to predict another pair.'],
  words: [[/voltaic|galvanic|daniell/, 10], [/electrochemical (cell|series)/, 9], [/electrode potential|standard electrode/, 10], [/salt bridge/, 9], [/\bcell\b.*(voltage|emf|e\.m\.f)|zinc.*copper.*cell/, 8], [/\bredox\b/, 5], [/reactivity series/, 8]],
  set: { l: { label: 'Left metal', of: Object.fromEntries(Object.entries(ME).map(([k, x]) => [k, x[0]])), start: 'zn' }, r: { label: 'Right metal', of: Object.fromEntries(Object.entries(ME).map(([k, x]) => [k, x[0]])), start: 'cu' } }, button: 'Close the switch', time: 900, need: 3,
  tip: 'All solutions are 1.0 mol/dm³ at 25 °C.',
  model: v => ({ E: ME[v.r][1] - ME[v.l][1] }), read: (v, m) => { const E = v.l === v.r ? 0 : round(m.E + slip(.012), 2); return { a: ME[v.l][0], b: ME[v.r][0], E: Math.abs(E), n: E ? ME[E > 0 ? v.l : v.r][0] : 'None', p: E ? ME[E > 0 ? v.r : v.l][0] : 'None' }; }, said: r => r.E ? `${r.E.toFixed(2)} V. Electrons leave the ${r.n.toLowerCase()}.` : 'The same metal on both sides gives no voltage.', cols: [['a', 'Left'], ['b', 'Right'], ['E', 'Voltage, V', 2], ['n', 'Negative electrode'], ['p', 'Positive electrode']], sweep: () => [['mg', 'cu'], ['zn', 'cu'], ['fe', 'cu'], ['pb', 'cu'], ['cu', 'ag']].map(([l, r]) => ({ l, r })),
  ask: { title: 'Predict before you test', q: 'Measure the zinc and copper cell, then the copper and silver cell. What voltage should a <strong>zinc and silver</strong> cell give? Predict it first, then test it.', unit: 'V', tol: .02, right: () => 1.56, well: () => 'Voltages add up along the electrochemical series.', work: () => '<p>Zinc to copper = 1.10 V. Copper to silver = 0.46 V.</p><p>Zinc to silver = 1.10 + 0.46 = <strong>1.56 V</strong></p><p>From standard potentials: 0.80 − (−0.76) = 1.56 V.</p>', slips: [[() => .64, 'Copper lies between zinc and silver, so add the two voltages.'], [() => .04, 'Zinc has a negative electrode potential. Subtracting a negative number adds it.']] },
  exact: () => 1.56,
  limits: 'The voltages use standard electrode potentials and no current is drawn. Real magnesium gives much less than its standard value because an oxide film covers it.',
  scene: (v, m, u, last) => {
    const L = ME[v.l], R = ME[v.r], t = last ? 1 : u, E = last ? last.E : Math.abs(m.E) * t; let s = art.bench + art.beaker(60, 220, 180, 180, .72, L[4], .9) + art.beaker(360, 220, 180, 180, .72, R[4], .9) + `<rect x="110" y="170" width="34" height="200" fill="${L[3]}"/><rect x="456" y="170" width="34" height="200" fill="${R[3]}"/><path d="M200 340V190q0-16 16-16h168q16 0 16 16v150" fill="none" stroke="#f3e7b8" stroke-width="22" stroke-opacity=".9"/><path d="M127 170V80H230M370 80h103v90" fill="none" stroke="#1d2529" stroke-width="6"/>`;
    s += art.screen(230, 55, 140, E.toFixed(2) + ' V', '') + art.text(300, 180, 'Salt bridge', 14, 'middle', '#4a2d10') + art.text(150, 326, L[2], 17, 'start', '#1d2529') + art.text(450, 326, R[2], 17, 'end', '#1d2529') + art.text(40, 200, L[0], 17) + art.text(594, 200, R[0], 16, 'end');
    if (t && Math.abs(m.E) > .01) { const d = m.E > 0; for (let i = 0; i < 2; i++) { const k = ((last ? .2 : t * 2) + i / 2) % 1; for (const a of [135, 385]) { const X = a + (d ? k : 1 - k) * 80; s += `<circle cx="${X}" cy="80" r="8" fill="#7de8ff"/><path d="M${X - 4} 80h8" stroke="#0e1530" stroke-width="2"/>`; } } s += art.text(300, 34, `Electrons flow ${d ? 'to the right' : 'to the left'}`, 17, 'middle') + art.text(d ? 105 : 495, 120, 'Negative', 15, d ? 'end' : 'start') + art.text(d ? 495 : 105, 120, 'Positive', 15, d ? 'start' : 'end'); }
    return s;
  },
  quiz: () => [
    [1, 'What moves through the wire of a voltaic cell?', 'Electrons', ['Metal ions', 'Water', 'Protons'], 'Ions move through the solutions and the salt bridge.', {}],
    [2, 'In a zinc and copper cell, which electrode is negative?', 'Zinc', ['Copper', 'Both', 'Neither'], 'Zinc gives up electrons more easily.', { l: 'zn', r: 'cu' }],
    [2, 'What is the job of the salt bridge?', 'It lets ions move and keeps the charges balanced', ['It carries electrons', 'It heats the cell', 'It holds the beakers together'], 'Without it the current stops almost at once.', {}],
    [3, 'What happens at the copper electrode of a zinc and copper cell?', 'Cu²⁺ ions gain electrons', ['Copper atoms lose electrons', 'Zinc ions gain electrons', 'Hydrogen is given off'], 'Cu²⁺ + 2e⁻ → Cu. This is reduction.', { l: 'zn', r: 'cu' }],
    [4, 'E° is −0.44 V for Fe²⁺/Fe and +0.80 V for Ag⁺/Ag. What voltage does the cell give?', '1.24 V', ['0.36 V', '−1.24 V', '2.04 V'], '0.80 − (−0.44) = 1.24 V', { l: 'fe', r: 'ag' }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
