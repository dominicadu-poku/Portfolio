(function (Kit) {
const { round, slip, art } = Kit;
const Z = 5.1, R = 100, go = v => { const L = +v.L, U = v.V * L / (R + L); return U > Z ? { U: Z, on: true, I: ((v.V - Z) / R - Z / L) * 1000 } : { U, on: false, I: 0 }; };
Kit.add({
  id: 'regulator', name: 'Keep the voltage steady', subject: 'Physics', year: 1, code: '1.3.3.CS1', from: 'Physics learner material, SHS 1, Activity 7.9',
  finds: 'Use a Zener diode to hold 5.1 V while the supply changes.', wall: ['#5a4632', '#38291b'],
  aim: 'A phone needs a steady voltage, but the supply goes up and down. Can one Zener diode hold it steady?',
  steps: ['Choose a load.', 'Change the supply voltage.', 'Find the lowest supply that still gives 5.1 V.'],
  words: [[/voltage regulat|regulated|stabili[sz]/, 10], [/zener/, 9], [/steady voltage|constant voltage/, 8]],
  set: { L: { label: 'Load', of: { 100: '100 Ω', 200: '200 Ω', 500: '500 Ω' }, start: '200' }, V: { label: 'Supply', min: 0, max: 15, step: .5, unit: ' V', dp: 1, start: 9 } }, hold: ['L'], curve: true, need: 7, button: 'Read the voltmeter',
  tip: 'The Zener diode is connected backwards, across the load. The series resistor is 100 Ω.',
  model: go, read: (v, m) => ({ V: v.V, U: Math.max(0, round(m.U + (m.on ? slip(.02) : 0), 2)), I: round(m.I, 1), w: m.on ? 'Steady' : 'Too low' }), cols: [['V', 'Supply, V', 1], ['U', 'Load, V', 2], ['I', 'Zener current, mA', 1], ['w', 'Output']],
  x: { k: 'V', label: 'Supply, V', name: 'supply voltage', max: 16, step: 2 }, y: { k: 'U', label: 'Load voltage, V', max: 6, step: 1 }, sweep: () => [0, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 15].map(V => ({ V })),
  found: () => 'Above a certain supply voltage the output stays at <strong>5.1 V</strong>. The series resistor takes the rest.',
  ask: { title: 'The lowest supply', q: v => `What is the lowest supply voltage that gives 5.1 V across the <strong>${v.L} Ω</strong> load?`, unit: 'V', tol: .02, right: (f, v) => Z * (1 + R / v.L), well: () => 'A designer keeps the supply safely above this.', work: (f, v) => `<p>Load current = 5.1 ÷ ${v.L} = ${(5100 / v.L).toFixed(1)} mA. All of it passes through the 100 Ω resistor.</p><p>Supply = 5.1 + ${(5.1 / v.L).toFixed(4)} × 100 = <strong>${(Z * (1 + R / v.L)).toFixed(2)} V</strong></p>`, slips: [[() => 5.1, 'Some voltage is also lost across the 100 Ω resistor.']] },
  exact: v => Z * (1 + R / v.L),
  limits: 'The Zener diode holds exactly 5.1 V here. A real one rises a little as its current grows, and it burns out if it gets too hot.',
  scene: (v, m, u, last) => art.bench + `<path d="M80 320V90H500V320z" fill="none" stroke="#1d2529" stroke-width="6"/><path d="M330 90v230" stroke="#1d2529" stroke-width="6"/><rect x="40" y="170" width="80" height="70" rx="8" fill="#e0b14a"/>` + art.text(80, 212, v.V.toFixed(1) + ' V', 20, 'middle', '#1d2529', 800) + '<rect x="160" y="74" width="100" height="32" rx="8" fill="#d9b98a"/>' + art.text(210, 62, '100 Ω', 16, 'middle') + `<path d="M302 230h56l-28-46z" fill="${m.on ? '#ff9a3c' : '#6f7a80'}" stroke="#fff" stroke-width="3"/><path d="M296 176l8 8h52l8 8" stroke="#fff" stroke-width="6" fill="none"/><rect x="480" y="160" width="40" height="96" rx="6" fill="#d9b98a"/>` + art.text(530, 212, v.L + ' Ω', 16) + art.text(290, 262, 'Zener', 16, 'end') + art.screen(368, 170, 106, (last ? last.U : m.U).toFixed(2) + ' V', 'Load voltage') + art.text(300, 40, m.on ? `Zener carries ${m.I.toFixed(1)} mA` : 'Zener is off: the supply is too low', 18, 'middle') + (m.on ? '<path d="M322 130h16l-8 14z" fill="#7fe0a8"/>' : '') + '<path d="M286 82l16 8-16 8zM420 82l16 8-16 8z" fill="#7fe0a8"/>',
  quiz: () => [
    [1, 'Which way is a Zener diode connected in a regulator?', 'In reverse bias', ['In forward bias', 'Either way', 'In series with the load only'], 'It then holds its breakdown voltage.', {}],
    [2, 'What is the job of the series resistor?', 'It takes the extra voltage and limits the current', ['It stores charge', 'It makes the current alternate', 'It heats the load'], 'Without it the Zener diode burns out.', { V: 15 }],
    [2, 'The supply rises from 9 V to 12 V. What happens to the load voltage?', 'It stays at 5.1 V', ['It rises to 8.1 V', 'It rises to 12 V', 'It falls to 0 V'], 'More current goes through the Zener diode instead.', { V: 12 }],
    [3, 'A 12 V supply feeds a 5 V Zener diode through 100 Ω with no load. What current flows?', '70 mA', ['120 mA', '50 mA', '7 mA'], '(12 − 5) ÷ 100', { V: 12 }],
    [4, 'How much power does a 5 V Zener diode carrying 70 mA turn into heat?', '0.35 W', ['14 W', '0.014 W', '3.5 W'], 'P = VI = 5 × 0.070', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
