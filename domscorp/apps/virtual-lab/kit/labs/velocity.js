(function (Kit) {
const { round, slip, art } = Kit;
Kit.add({
  id: 'velocity', name: 'Velocity selector', subject: 'Physics', year: 2, code: '2.3.2.CS3', from: 'Physics learner material, SHS 2, charged particles (the activity is our own)',
  finds: 'Balance two fields so that a beam goes straight.', wall: ['#1d3a5c', '#102238'],
  aim: 'An electric field bends a beam up and a magnetic field bends it down. Find the voltage that keeps the beam straight.',
  steps: ['Choose the magnetic field.', 'Set the speed and balance the beam.', 'Plot the balancing electric field against the speed.'],
  words: [[/velocity (selector|filter)/, 10], [/crossed fields|electric and magnetic field/, 9], [/(electron|charged|particle).*(straight|undeflected)/, 9], [/\be ?\/ ?b\b|qe ?= ?qvb/, 9]],
  set: { B: { label: 'Magnetic field', of: { 2: '2 mT', 4: '4 mT', 6: '6 mT' }, start: '4' }, s: { label: 'Speed', min: 1, max: 10, step: 1, unit: ' × 10⁶ m/s', start: 5 } }, hold: ['B'], button: 'Balance the beam', time: 1100,
  tip: 'The electric field is turned up slowly until the spot is back at the centre.',
  model: v => ({ E: v.B * v.s }), read: (v, m) => ({ s: v.s, E: round(m.E * (1 + slip(.015)), 1) }), cols: [['s', 'Speed, 10⁶ m/s'], ['E', 'Electric field, kV/m', 1]],
  x: { k: 's', label: 'Speed, 10⁶ m/s', name: 'speed', max: 11, step: 2 }, y: { k: 'E', label: 'Electric field, kV/m', least: 20 }, sweep: () => [1, 3, 5, 7, 9, 10].map(s => ({ s })),
  found: f => `Gradient = <strong>${f.m.toFixed(2)}</strong>, the strength of the magnetic field in mT. At balance, E = Bv.`,
  ask: { title: 'Measure an unknown speed', q: 'An unknown beam goes straight when the electric field is <strong>24 kV/m</strong> with the same magnetic field. How fast is it?', unit: '× 10⁶ m/s', tol: .04, right: f => 24 / f.m, well: () => 'The charge and the mass of the particle do not matter, only its speed.', work: f => `<p>v = E ÷ B = 24 ÷ ${f.m.toFixed(2)} = <strong>${(24 / f.m).toFixed(1)} × 10⁶ m/s</strong></p>`, slips: [[f => 24 * f.m, 'E = Bv, so divide to find the speed.']] },
  exact: v => 24 / v.B,
  limits: 'Both fields fill exactly the same space and stop sharply at the edges.',
  scene: (v, m, u, last) => { const t = last ? 1 : u, bend = 70 * (1 - t), y = 220; let s = '<rect width="600" height="440" fill="#000" fill-opacity=".25"/><path d="M170 130h260v14H170z" fill="#c4221d"/><path d="M170 296h260v14H170z" fill="#2456d6"/>' + art.text(300, 122, '+ plate', 16, 'middle') + art.text(300, 330, '− plate', 16, 'middle'); for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) { const x = 195 + i * 42, q = 172 + j * 48; s += `<path d="M${x - 5} ${q - 5}l10 10m0-10l-10 10" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>`; } return s + `<path d="M20 195h60v50H20z" fill="#8a9097"/>` + art.text(50, 268, 'Gun', 15, 'middle') + `<path d="M80 ${y}H170Q300 ${y} 430 ${y + bend * .8}L520 ${y + bend * 1.3}" fill="none" stroke="#7dffb0" stroke-width="5"/><path d="M520 90v260" stroke="#e8f3f7" stroke-width="10"/><circle cx="520" cy="${y + bend * 1.3}" r="10" fill="#7dffb0"/>` + art.text(300, 40, last ? 'Balanced: the beam goes straight' : 'Not balanced yet', 20, 'middle') + art.text(300, 68, 'Crosses show the magnetic field, into the page.', 15, 'middle') + art.screen(225, 350, 150, ((last ? last.E : m.E * t)).toFixed(1), 'Electric field, kV/m'); },
  quiz: () => [
    [1, 'What does a magnetic field do to a charge that moves across it?', 'It pushes it sideways', ['It speeds it up', 'It slows it down', 'It does nothing'], 'The force is always at right angles to the motion.', {}],
    [2, 'What is true when the beam goes straight through both fields?', 'The electric and magnetic forces are equal and opposite', ['Both forces are zero', 'The magnetic force is larger', 'Only gravity acts'], 'qE = qvB', {}],
    [2, 'E = 30 kV/m and B = 6 mT. Which speed goes straight?', '5 × 10⁶ m/s', ['1.8 × 10⁵ m/s', '5 × 10³ m/s', '2 × 10⁶ m/s'], '30 000 ÷ 0.006', { B: '6', s: 5 }],
    [3, 'A faster particle enters a selector set for a slower one. Which force wins?', 'The magnetic force', ['The electric force', 'Neither, it goes straight', 'Gravity'], 'The magnetic force grows with speed and the electric force does not.', {}],
    [4, 'A selector is set for electrons. Protons with the same speed enter it. What do they do?', 'They also go straight', ['They bend towards the + plate', 'They bend towards the − plate', 'They stop'], 'Both forces reverse, and the speed for balance is still E ÷ B.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
