(function (Kit) {
const { round, slip, art } = Kit;
Kit.add({
  id: 'induction', name: 'Magnet and coil', subject: 'Physics', year: 3, code: '3.3.3.CS1', from: 'Physics learner material, SHS 3, Activity 8.3',
  finds: 'Push a magnet into a coil and make a voltage.', wall: ['#1f4a5e', '#122e3b'],
  aim: 'Push a magnet into a coil. What decides the size and direction of the voltage?',
  steps: ['Choose the coil and the movement.', 'Set the speed and move the magnet.', 'Plot the voltage against the speed.'],
  words: [[/electromagnetic induction|induced (e\.?m\.?f|voltage|current)/, 10], [/faraday|lenz/, 9], [/magnet.*(into|through|in) (a |the )?coil/, 9], [/generator|dynamo/, 7], [/eddy current/, 7]],
  set: { N: { label: 'Coil', of: { 200: '200 turns', 400: '400 turns', 600: '600 turns' }, start: '400' }, d: { label: 'Move the north pole', of: { in: 'Into the coil', out: 'Out of the coil', still: 'Hold it still inside' }, start: 'in' }, s: { label: 'Speed', min: .2, max: 2, step: .2, unit: ' m/s', dp: 1, start: 1 } }, hold: ['N', 'd'], button: 'Move the magnet', time: 1200,
  tip: 'The meter shows the largest voltage during the movement. Its zero is in the middle.',
  model: v => ({ V: .1 * v.N * v.s * { in: 1, out: -1, still: 0 }[v.d] }), read: (v, m) => ({ N: +v.N, d: { in: 'In', out: 'Out', still: 'Still' }[v.d], s: v.s, V: m.V ? round(m.V + slip(1), 0) : 0 }), cols: [['N', 'Turns'], ['d', 'Movement'], ['s', 'Speed, m/s', 1], ['V', 'Voltage, mV']],
  x: { k: 's', label: 'Speed, m/s', name: 'speed', max: 2, step: .4, dp: 1 }, y: { k: 'V', label: 'Voltage, mV', min: -140, max: 140, step: 40 },
  sweep: () => [.2, .6, 1, 1.4, 1.8, 2].map(s => ({ s })),
  found: (f, v) => v.d === 'still' ? 'A magnet that does not move gives <strong>no voltage</strong>, however strong it is.' : `Gradient = <strong>${f.m.toFixed(1).replace('-', '−')} mV per m/s</strong>. A faster movement gives a larger voltage.`,
  ask: { title: "Use Faraday's law", q: 'The flux through a coil of 500 turns changes by 0.002 Wb in 0.1 s. What voltage is induced?', unit: 'V', tol: .01, right: () => 10, well: () => 'A generator does this many times each second.', work: () => '<p>Voltage = turns × change of flux ÷ time</p><p>= 500 × 0.002 ÷ 0.1 = <strong>10 V</strong></p>', slips: [[() => .02, 'Multiply by the number of turns.'], [() => .1, 'Divide by the time, 0.1 s.']] },
  exact: () => 10,
  limits: 'The model gives one peak voltage for each movement. In a real test the voltage rises and falls as the magnet passes.',
  scene: (v, m, u, last) => {
    const t = last ? 1 : u, x = v.d === 'in' ? 40 + 150 * t : v.d === 'out' ? 190 - 150 * t : 190, mv = u > 0 && !last, V = last ? m.V : mv ? m.V * Math.sin(Math.PI * u) : 0; let s = art.bench + `<rect x="220" y="150" width="190" height="110" rx="6" fill="#e8d9b8"/><rect x="${x}" y="184" width="70" height="42" fill="#3f74c9"/><rect x="${x + 70}" y="184" width="70" height="42" fill="#c4221d"/>` + art.text(x + 35, 213, 'S', 24, 'middle') + art.text(x + 105, 213, 'N', 24, 'middle');
    const n = v.N / 25; for (let i = 0; i < n; i++) s += `<path d="M${226 + i * 178 / n} 146q8 60 0 118" stroke="#d07a2c" stroke-width="${n > 20 ? 4 : 5}" fill="none"/>`; s += `<path d="M226 264v96h264v-20M404 264v20h30" fill="none" stroke="#d07a2c" stroke-width="4"/>`;
    const a = -Math.PI / 2 + V / 140 * 1.1; s += `<circle cx="490" cy="270" r="74" fill="#fbf8ef" stroke="#c9ced1" stroke-width="5"/>`; for (let i = -4; i <= 4; i++) { const b = -Math.PI / 2 + i * .26; s += `<path d="M${490 + 58 * Math.cos(b)} ${290 + 58 * Math.sin(b)}L${490 + 68 * Math.cos(b)} ${290 + 68 * Math.sin(b)}" stroke="#1d2529" stroke-width="2.500"/>`; } s += `<path d="M490 290L${490 + 60 * Math.cos(a)} ${290 + 60 * Math.sin(a)}" stroke="#d1341f" stroke-width="4"/>` + art.text(490, 326, `${V.toFixed(0).replace('-', '−')} mV`, 17, 'middle', '#1d2529', 800);
    return s + art.text(315, 130, `${v.N} turns`, 18, 'middle') + art.text(30, 60, v.d === 'still' ? 'The magnet is still' : `${v.s.toFixed(1)} m/s ${v.d === 'in' ? 'into' : 'out of'} the coil`, 19);
  },
  quiz: () => [
    [1, 'When is a voltage induced in a coil?', 'When the magnetic flux through it changes', ['When a magnet rests inside it', 'When it is warm', 'Always'], 'There must be a change.', { d: 'still' }],
    [2, 'Which change gives a larger voltage?', 'More turns on the coil', ['A slower magnet', 'A weaker magnet', 'Fewer turns on the coil'], 'The voltage is proportional to the number of turns and the rate of change.', { N: '600' }],
    [2, 'The magnet is pulled out instead of pushed in. What happens to the voltage?', 'It reverses', ['It becomes zero', 'It stays the same', 'It doubles'], 'The flux is now falling.', { d: 'out' }],
    [3, "What does Lenz's law say?", 'The induced current opposes the change that makes it', ['The induced current helps the change', 'The induced current is always zero', 'The voltage equals the current'], 'If it helped, you would get energy from nothing.', {}],
    [4, 'A magnet falls slowly through a copper pipe. Why?', 'Eddy currents in the pipe make a field that opposes its motion', ['Copper is a magnet', 'Air is trapped in the pipe', 'Gravity is weaker in copper'], 'The moving magnet induces currents in the metal.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
