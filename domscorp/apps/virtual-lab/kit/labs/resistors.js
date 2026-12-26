(function (Kit) {
const { round, slip, art } = Kit;
const Rt = v => v.k === 'series' ? 10 + +v.R : 10 * v.R / (10 + +v.R);
Kit.add({
  id: 'resistors', name: 'Series and parallel', subject: 'Physics', year: 3, code: '3.3.1.CS2', from: 'Physics learner material, SHS 3, Activity 3.9',
  finds: 'Join two resistors both ways and compare the total.', wall: ['#254a45', '#162e2b'],
  aim: 'Join two resistors in series and then in parallel. What single resistor would do the same job?',
  steps: ['Choose how to join them.', 'Change the voltage and read the current.', 'Find the total resistance from the graph.'],
  words: [[/(series|parallel).*(resist|circuit|bulb|lamp)|(resist|circuit|bulb|lamp).*(series|parallel)/, 9], [/total resistance|combined resistance|equivalent resistance/, 9], [/resistors/, 6], [/colou?r code/, 6]],
  set: { k: { label: 'Joined in', of: { series: 'Series', parallel: 'Parallel' }, start: 'series' }, R: { label: 'Second resistor', of: { 10: '10 Ω', 20: '20 Ω', 40: '40 Ω' }, start: '20' }, V: { label: 'Voltage', min: 1, max: 12, step: 1, unit: ' V', start: 6 } }, hold: ['k', 'R'],
  tip: 'The first resistor is 10 Ω.',
  model: v => ({ I: v.V / Rt(v) }), read: (v, m) => ({ k: v.k === 'series' ? 'Series' : 'Parallel', V: v.V, I: round(m.I * (1 + slip(.015)), 3) }), cols: [['k', 'Joined in'], ['V', 'Voltage, V'], ['I', 'Current, A', 3]],
  x: { k: 'I', label: 'Current, A', name: 'voltage', least: .2 }, y: { k: 'V', label: 'Voltage, V', max: 14, step: 2 },
  sweep: () => [1, 3, 5, 7, 9, 12].map(V => ({ V })),
  found: (f, v) => `Gradient = <strong>${f.m.toFixed(1)} Ω</strong>, the total resistance. It is ${v.k === 'series' ? 'larger than either resistor' : 'smaller than either resistor'}.`,
  ask: { title: 'Work it out without measuring', q: v => `Calculate the total resistance of 10 Ω and ${v.R} Ω in ${v.k}. It should match your gradient.`, unit: 'Ω', tol: .03, right: f => f.m, well: (w, v) => `The rule gives ${Rt(v).toFixed(2)} Ω.`, work: (f, v) => v.k === 'series' ? `<p>Total = 10 + ${v.R} = <strong>${Rt(v)} Ω</strong></p>` : `<p>Total = (10 × ${v.R}) ÷ (10 + ${v.R}) = <strong>${Rt(v).toFixed(2)} Ω</strong></p>`, slips: [[(f, v) => v.k === 'series' ? 10 * v.R / (10 + +v.R) : 10 + +v.R, 'That is the rule for the other way of joining them.']] },
  exact: v => Rt(v),
  limits: 'The wires and the ammeter have no resistance, and the resistors do not warm up. Real resistors can be 5% above or below their marked value.',
  scene: (v, m) => {
    const w = '#1d2529', box = (x, y, t) => `<rect x="${x}" y="${y}" width="100" height="34" rx="6" fill="#d9b98a" stroke="${w}" stroke-width="2"/>` + art.text(x + 50, y + 24, t, 18, 'middle', w, 800), dots = (x1, x2, y, n) => { let s = ''; for (let i = 0; i < n; i++) s += `<circle cx="${x1 + (i + .5) * (x2 - x1) / n}" cy="${y}" r="4" fill="#ffe27a"/>`; return s; }; let s = art.bench;
    if (v.k === 'series') s += `<path d="M90 110H510V330H90z" fill="none" stroke="${w}" stroke-width="5"/>` + dots(90, 170, 110, 2) + dots(450, 510, 110, 2) + box(170, 93, '10 Ω') + box(340, 93, v.R + ' Ω'); else s += `<path d="M90 110H510V330H90zM170 110V190H430V110" fill="none" stroke="${w}" stroke-width="5"/>` + dots(180, 245, 110, 3) + dots(180, 245, 190, Math.max(1, Math.round(30 / v.R))) + box(250, 93, '10 Ω') + box(250, 173, v.R + ' Ω');
    s += `<rect x="230" y="304" width="140" height="52" rx="6" fill="#e0b14a"/>` + art.text(300, 338, v.V + ' V', 22, 'middle', w, 800); return s + art.screen(420, 205, 160, m.I.toFixed(2) + ' A', 'Ammeter') + art.text(40, 50, v.k === 'series' ? 'Same current through both' : 'Same voltage across both', 18);
  },
  quiz: () => [
    [1, 'What is the total of 4 Ω and 6 Ω in series?', '10 Ω', ['2.4 Ω', '24 Ω', '2 Ω'], 'Add them.', { k: 'series' }],
    [2, 'What is the total of 6 Ω and 3 Ω in parallel?', '2 Ω', ['9 Ω', '4.5 Ω', '18 Ω'], '6 × 3 ÷ 9 = 2 Ω.', { k: 'parallel' }],
    [2, 'Why are the lamps in a house joined in parallel?', 'Each gets the full voltage and can be switched alone', ['They use less wire', 'The total resistance is larger', 'They share the voltage'], 'If one fails, the others stay on.', { k: 'parallel' }],
    [3, 'A resistor has bands brown, black, red. What is its value?', '1000 Ω', ['102 Ω', '100 Ω', '10 000 Ω'], 'Brown 1, black 0, then two zeros.', {}],
    [4, 'How can you get 15 Ω from three 10 Ω resistors?', 'Two in parallel, then one in series', ['All in series', 'All in parallel', 'Two in series, then one in parallel'], '10 and 10 in parallel make 5 Ω. Add 10 Ω.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
