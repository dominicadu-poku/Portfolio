(function (Kit) {
const { round, slip, art } = Kit;
Kit.add({
  id: 'convert', name: 'Turn a galvanometer into a meter', subject: 'Physics', year: 3, code: '3.3.1.CS3', from: 'Physics learner material, SHS 3, Activity 3.16',
  finds: 'Add one resistor to make a voltmeter with any range.', wall: ['#3a3f5c', '#22263a'],
  aim: 'A galvanometer needs only 1 mA for a full scale. How can it measure 10 V?',
  steps: ['Choose the galvanometer.', 'Change the series resistor.', 'Find the voltage that gives a full scale.'],
  words: [[/galvanometer/, 9], [/multiplier|\bshunt\b/, 11], [/(convert|make|into).*(voltmeter|ammeter)/, 11], [/full.?scale/, 9], [/range of (a|an|the) (voltmeter|ammeter|meter)/, 9]],
  set: { G: { label: 'Galvanometer resistance', of: { 50: '50 Ω', 100: '100 Ω', 500: '500 Ω' }, start: '100' }, R: { label: 'Series resistor', min: 0, max: 20, step: 1, unit: ' kΩ', start: 5 } }, hold: ['G'], button: 'Raise the voltage to full scale', time: 1100,
  tip: 'The needle is at full scale when 1.00 mA flows.',
  model: v => ({ V: .001 * (v.R * 1000 + +v.G) }), read: (v, m) => ({ R: v.R, V: round(m.V * (1 + slip(.01)), 2) }), cols: [['R', 'Series resistor, kΩ'], ['V', 'Full scale voltage, V', 2]],
  x: { k: 'R', label: 'Series resistor, kΩ', name: 'resistor', max: 22, step: 4 }, y: { k: 'V', label: 'Full scale voltage, V', max: 24, step: 4 }, sweep: () => [0, 4, 8, 12, 16, 20].map(R => ({ R })),
  found: f => `Gradient = <strong>${f.m.toFixed(2)} mA</strong>, the full scale current. V = I(R + G).`,
  ask: { title: 'Make an ammeter instead', q: v => `For an ammeter, a small resistor (a shunt) goes <strong>beside</strong> the galvanometer. The galvanometer has ${v.G} Ω and takes 1 mA. What shunt gives a full scale of <strong>1 A</strong>?`, unit: 'Ω', tol: .02, right: (f, v) => v.G * .001 / .999, well: () => 'Almost all the current goes through the shunt, and the galvanometer takes only a thousandth.', work: (f, v) => `<p>Voltage across both = 0.001 × ${v.G} = ${(v.G * .001).toFixed(3)} V</p><p>Shunt current = 1 − 0.001 = 0.999 A</p><p>S = ${(v.G * .001).toFixed(3)} ÷ 0.999 = <strong>${(v.G * .001 / .999).toFixed(4)} Ω</strong></p>`, slips: [[(f, v) => 1000 - v.G, 'That is a series resistor. An ammeter needs a small resistor in parallel.']] },
  exact: v => v.G * .001 / .999,
  limits: 'The needle moves in exact proportion to the current. A real one is checked against a good meter at several points.',
  scene: (v, m, u, last) => { const t = last ? 1 : u; const a = (-60 + 120 * t - 90) * Math.PI / 180; let k = ''; for (let i = 0; i <= 10; i++) { const b = (-150 + 12 * i) * Math.PI / 180; k += `<path d="M${200 + 118 * Math.cos(b)} ${230 + 118 * Math.sin(b)}L${200 + (i % 5 ? 108 : 100) * Math.cos(b)} ${230 + (i % 5 ? 108 : 100) * Math.sin(b)}" stroke="#222" stroke-width="2.5"/>`; if (!(i % 5)) k += art.text(200 + 84 * Math.cos(b), 236 + 84 * Math.sin(b), (i / 10).toFixed(1), 14, 'middle', '#222'); } return art.bench + '<rect x="60" y="80" width="280" height="190" rx="16" fill="#fbf8ef" stroke="#8a9097" stroke-width="8"/>' + k + art.text(200, 200, 'mA', 20, 'middle', '#222') + `<path d="M200 230L${200 + 112 * Math.cos(a)} ${230 + 112 * Math.sin(a)}" stroke="#c9301c" stroke-width="4"/><circle cx="200" cy="230" r="9" fill="#222"/><path d="M110 274V360H180M290 274V340H420" fill="none" stroke="#c98a4a" stroke-width="6"/>` + (v.R ? `<rect x="180" y="342" width="110" height="36" rx="10" fill="#e3c08d" stroke="#1d2529" stroke-width="2"/>` + art.text(235, 367, `${v.R} kΩ`, 19, 'middle', '#1d2529') : '<path d="M180 360h110" stroke="#c98a4a" stroke-width="6"/>') + `<path d="M290 360H500V300M420 342V300" fill="none" stroke="#c98a4a" stroke-width="6"/><rect x="390" y="200" width="170" height="100" rx="10" fill="#5d6a72" stroke="#fff" stroke-width="2"/>` + art.screen(405, 215, 140, (last ? last.V : m.V * t).toFixed(2) + ' V', 'Supply') + art.text(60, 50, `Galvanometer ${v.G} Ω, full scale 1 mA`, 20); },
  quiz: () => [
    [1, 'How is a resistor joined to a galvanometer to make a voltmeter?', 'In series', ['In parallel', 'It is not needed', 'On its scale'], 'It must limit the current.', {}],
    [2, 'A 100 Ω galvanometer needs 1 mA for full scale. What series resistor gives 10 V?', '9900 Ω', ['10 000 Ω', '100 Ω', '990 Ω'], '10 ÷ 0.001 = 10 000 Ω in all.', { G: '100', R: 10 }],
    [2, 'Why must a shunt have a small resistance?', 'So that most of the current goes through it', ['So that it gets hot', 'So that no current passes it', 'So that the needle moves back'], 'The galvanometer can take only a tiny current.', {}],
    [3, 'What voltage gives full scale on a 500 Ω, 1 mA galvanometer with no resistor?', '0.5 V', ['5 V', '500 V', '0.05 V'], '0.001 × 500', { G: '500', R: 0 }],
    [4, 'Why is a voltmeter with a very high resistance a better meter?', 'It takes little current, so it hardly changes the circuit', ['It is cheaper', 'Its needle is longer', 'It makes the voltage larger'], 'A perfect voltmeter would take no current at all.', { R: 20 }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
