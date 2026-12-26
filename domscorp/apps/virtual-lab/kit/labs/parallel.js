(function (Kit) {
const { round, slip, art } = Kit;
Kit.add({
  id: 'parallel', name: 'Two parallel wires', subject: 'Physics', year: 2, code: '2.3.2.CS2', from: 'Physics learner material, SHS 2, parallel conductors (the activity is our own)',
  finds: 'Send currents through two wires and see them attract or repel.', wall: ['#274d3a', '#152e22'],
  aim: 'Two wires hang side by side. What happens when a current flows in both?',
  steps: ['Choose the directions.', 'Change the distance.', 'Plot the force against 1/distance.'],
  words: [[/parallel (wires|conductors|currents)/, 10], [/two wires|wires.*(attract|repel)/, 9], [/definition of the ampere|define.*ampere/, 9]],
  set: { w: { label: 'Currents', of: { same: 'Same direction', opp: 'Opposite directions' }, start: 'same' }, d: { label: 'Distance apart', min: 5, max: 50, step: 5, unit: ' mm', start: 20 } }, hold: ['w'], button: 'Switch on', time: 800,
  tip: 'Each wire carries 20 A. The part that is measured is 1.0 m long.',
  model: v => ({ F: 2e-7 * 400 / (v.d / 1000) * 1000 }), read: (v, m) => ({ d: v.d, q: round(1000 / v.d, 1), F: round(m.F + slip(.025 * m.F + .03), 2), w: v.w === 'same' ? 'Attract' : 'Repel' }), cols: [['d', 'Distance, mm'], ['q', '1/distance, 1/m', 1], ['F', 'Force, mN', 2], ['w', 'Wires']],
  x: { k: 'q', label: '1/distance, 1/m', name: 'distance', max: 220, step: 40 }, y: { k: 'F', label: 'Force, mN', max: 18, step: 3 }, sweep: () => [5, 10, 15, 20, 30, 50].map(d => ({ d })),
  found: f => `Gradient = <strong>${f.m.toFixed(4)} mN m</strong>. The force is proportional to 1/distance.`,
  ask: { title: 'Predict a force', q: 'What force would act on the wires at a distance of <strong>8 mm</strong>?', unit: 'mN', tol: .05, right: f => 125 * f.m, well: () => 'Thick busbars in power stations need strong supports, because their currents are thousands of amperes.', work: f => `<p>1/distance = 1 ÷ 0.008 = 125 per metre</p><p>Force = ${f.m.toFixed(4)} × 125 = <strong>${(125 * f.m).toFixed(1)} mN</strong></p>` },
  exact: () => 10,
  limits: 'The wires are long, straight and thin, and other magnetic fields nearby are left out.',
  scene: (v, m, u, last) => { const t = last ? 1 : u, g = 24 + v.d * 2.4, b = Math.min(g * .36, 6 + m.F * 2.2) * t * (v.w === 'same' ? 1 : -1), L = 250 - g / 2, R = 250 + g / 2, arrow = (x, up) => `<path d="M${x - 11} ${up ? 236 : 204}l11 ${up ? -26 : 26} 11 ${up ? 26 : -26}z" fill="#ffd34d"/>`; return art.bench + `<path d="M90 50h320v14H90zM90 380h320v14H90z" fill="#a5672f"/><path d="M${L} 64Q${L + 2 * b} 222 ${L} 380M${R} 64Q${R - 2 * b} 222 ${R} 380" fill="none" stroke="#d98b4e" stroke-width="8"/>` + (t ? arrow(L + b, true) + arrow(R - b, v.w === 'same') : '') + art.screen(440, 80, 140, (last ? last.F : m.F * t).toFixed(2) + ' mN', 'Force') + art.text(440, 200, last ? last.w : '', 24) + art.text(440, 240, `${v.d} mm apart`, 17) + art.text(440, 266, '20 A in each', 17); },
  quiz: () => [
    [1, 'Two parallel wires carry currents in opposite directions. What do they do?', 'Repel', ['Attract', 'Nothing', 'Spin'], 'Same direction attracts and opposite repels.', { w: 'opp' }],
    [2, 'The distance between two wires is halved. What happens to the force?', 'It doubles', ['It halves', 'It becomes four times larger', 'It stays the same'], 'The force is proportional to 1/distance.', { d: 10 }],
    [2, 'What shape is the magnetic field round a straight wire?', 'Circles round the wire', ['Straight lines along the wire', 'A single loop at one end', 'There is no field'], 'The right-hand grip rule gives the direction.', {}],
    [3, 'Both currents are doubled. What happens to the force between the wires?', 'It becomes four times larger', ['It doubles', 'It stays the same', 'It halves'], 'F is proportional to I₁ × I₂.', {}],
    [4, 'Wire A carries 10 A and wire B carries 2 A. How do the forces on them compare?', 'They are equal and opposite', ['The force on A is 5 times larger', 'The force on B is 5 times larger', 'Only B feels a force'], "This is Newton's third law.", {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
