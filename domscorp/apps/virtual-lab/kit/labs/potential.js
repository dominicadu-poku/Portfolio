(function (Kit) {
const { round, slip, art } = Kit;
Kit.add({
  id: 'potential', name: 'Field between two plates', subject: 'Physics', year: 2, code: '2.3.1.CS1', from: 'Physics learner material, SHS 2, Activity 3.11',
  finds: 'Move a probe between charged plates and map the voltage.', wall: ['#3b2f6b', '#231b45'],
  aim: 'Put a voltage across two plates in salt water and move a probe between them. How does the voltage change on the way?',
  steps: ['Set the supply.', 'Move the probe from the negative plate.', 'Use the gradient to find the field.'],
  words: [[/potential (difference|gradient)|equipotential/, 9], [/electric field.*plates?|plates?.*electric field|uniform field/, 13], [/field strength/, 7], [/electric potential/, 9]],
  set: { V: { label: 'Supply', of: { 6: '6 V', 12: '12 V', 24: '24 V' }, start: '12' }, x: { label: 'Probe distance from the negative plate', min: 0, max: 20, step: 1, unit: ' cm', start: 8 } }, hold: ['V'], button: 'Read the voltmeter',
  tip: 'The plates are 20 cm apart.',
  model: v => ({ U: v.V * v.x / 20 }), read: (v, m) => ({ x: v.x, U: Math.max(0, round(m.U + (v.x % 20 ? slip(.012 * v.V) : 0), 2)) }), cols: [['x', 'Distance, cm'], ['U', 'Voltage, V', 2]],
  x: { k: 'x', label: 'Distance, cm', name: 'distance', max: 22, step: 4 }, y: { k: 'U', label: 'Voltage, V', least: 6 }, sweep: () => [0, 4, 8, 12, 16, 20].map(x => ({ x })),
  found: f => `Gradient = <strong>${f.m.toFixed(2)} V/cm</strong>. The voltage rises evenly, so the field is the same everywhere between the plates.`,
  ask: { title: 'Find the field strength', q: 'The field strength is the gradient, in volts per <strong>metre</strong>. What is it here?', unit: 'V/m', tol: .04, right: f => 100 * f.m, well: () => '1 V/m is the same as 1 N/C, so this is also the force on each coulomb.', work: f => `<p>${f.m.toFixed(3)} V/cm × 100 = <strong>${(100 * f.m).toFixed(1)} V/m</strong></p>`, slips: [[f => f.m, 'That is in volts per centimetre. There are 100 cm in a metre.']] },
  exact: v => 5 * v.V,
  limits: 'The field is taken as uniform right up to the edges. Near the ends of real plates the field lines bulge outwards.',
  scene: (v, m) => { const X = x => 100 + x * 20; let s = art.bench + '<rect x="70" y="110" width="460" height="230" rx="10" fill="#2f6f8a" stroke="#fff" stroke-width="4"/>'; for (let i = 1; i < 5; i++) s += `<path d="M${X(i * 4)} 122v206" stroke="#ffe27a" stroke-width="2" stroke-dasharray="6 6"/>` + art.text(X(i * 4), 360, (v.V * i / 5).toFixed(1) + ' V', 14, 'middle', '#ffe27a'); for (let i = 0; i < 4; i++) s += `<path d="M490 ${150 + i * 52}H124" stroke="#fff" stroke-opacity=".55" stroke-width="2"/><path d="M290 ${150 + i * 52}l14-8v16z" fill="#fff"/>`; return s + `<path d="M88 122h14v206H88z" fill="#2b2b30"/><path d="M498 122h14v206h-14z" fill="#c4221d"/>` + art.text(95, 100, '−', 28, 'middle') + art.text(505, 100, '+', 28, 'middle') + `<path d="M${X(v.x)} 226V66" stroke="#c3ccd2" stroke-width="6"/><circle cx="${X(v.x)}" cy="230" r="9" fill="#ff8fb8" stroke="#fff" stroke-width="2"/>` + art.screen(220, 10, 160, m.U.toFixed(2) + ' V', '') + art.text(300, 392, 'White: field lines. Yellow: lines of equal voltage.', 16, 'middle'); },
  quiz: () => [
    [1, 'What does an equipotential line join?', 'Points at the same voltage', ['Points of equal force', 'Two charges', 'The two plates'], 'No work is done when a charge moves along it.', {}],
    [2, 'How do field lines meet equipotential lines?', 'At right angles', ['In parallel', 'At 45°', 'They never meet'], 'The field points straight down the voltage slope.', {}],
    [2, 'What is the field between plates 2 cm apart with 100 V across them?', '5000 V/m', ['50 V/m', '200 V/m', '2 V/m'], '100 ÷ 0.02', {}],
    [3, 'A charge of 3 μC sits in a field of 2000 V/m. What force acts on it?', '6 × 10⁻³ N', ['6 × 10³ N', '1.5 × 10⁻⁹ N', '6 × 10⁻⁶ N'], 'F = qE', {}],
    [4, 'The plates are moved closer with the same supply. What happens to the field?', 'It gets stronger', ['It gets weaker', 'It stays the same', 'It reverses'], 'E = V ÷ d, so a smaller distance gives a larger field.', { V: '24' }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
