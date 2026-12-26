(function (Kit) {
const { round, slip, art } = Kit;
const rd = v => v.a * Math.PI / 180, tq = v => { const t = 10 * v.I * Math.cos(rd(v)); return v.c === 'split' ? Math.abs(t) : t; };
Kit.add({
  id: 'motor', name: 'Inside a d.c. motor', subject: 'Physics', year: 2, code: '2.3.2.CS2', from: 'Physics learner material, SHS 2, Activity 6.8',
  finds: 'Turn a coil by hand and see why it keeps spinning.', wall: ['#2f4a6b', '#1c2e44'],
  aim: 'Turn a coil step by step between two magnets. When is the turning effect largest?',
  steps: ['Choose split ring or plain rings.', 'Turn the coil and read the torque.', 'Decide what the split ring does.'],
  words: [[/\bmotors?\b/, 8], [/torque.*coil|coil.*torque/, 9], [/commutator|split.?ring/, 10], [/galvanometer/, 5], [/torque/, 4]],
  set: { c: { label: 'Contacts', of: { split: 'Split ring', plain: 'Two plain rings' }, start: 'split' }, I: { label: 'Current', of: { 1: '1 A', 2: '2 A', 3: '3 A' }, start: '2' }, a: { label: 'Angle of the coil', min: 0, max: 360, step: 15, unit: '°', start: 30 } }, hold: ['c', 'I'], curve: true, need: 8,
  tip: 'At 0° the coil lies flat, along the field. You are looking along its axle. A dot means current towards you, and a cross means current away.',
  model: v => ({ T: tq(v) }), read: (v, m) => ({ a: v.a, T: round(m.T, 1), w: Math.abs(m.T) < .05 ? 'None' : m.T > 0 ? 'Clockwise' : 'Anticlockwise' }), cols: [['a', 'Angle, °'], ['T', 'Torque, mN m', 1], ['w', 'Turns']],
  x: { k: 'a', label: 'Angle, °', name: 'angle', max: 360, step: 90 }, y: { k: 'T', label: 'Torque, mN m', min: -30, max: 30, step: 10 },
  sweep: () => Array.from({ length: 13 }, (_, i) => ({ a: i * 30 })),
  found: (f, v) => v.c === 'split' ? 'The torque is never negative, so the coil always turns the same way. It is zero only for a moment at 90° and 270°, and the coil swings past.' : 'The torque changes direction after 90°, so the coil would only swing to and fro.',
  decide: { title: 'What does the split ring do?', q: 'Compare the two graphs.', options: ['It reverses the current in the coil every half turn', 'It makes the magnets stronger', 'It keeps the coil from getting hot', 'It stops the coil at 90°'], right: 0, why: 'The current changes direction just as the coil passes the upright position. The force on each side then keeps pushing the coil the same way round.' },
  limits: 'The field is taken as even and straight. Many real motors use curved magnets and several coils so that the torque hardly changes.',
  scene: (v, m) => {
    const X = 300, Y = 210, R = 96, a = rd(v), x = R * Math.cos(a), y = R * Math.sin(a), flip = v.c === 'split' && Math.cos(a) < -1e-9 ? -1 : 1, F = 26 * v.I; let s = art.bench + `<path d="M30 120h120v180H30z" fill="#c4221d"/><path d="M450 120h120v180H450z" fill="#3f74c9"/>` + art.text(90, 222, 'N', 40, 'middle') + art.text(510, 222, 'S', 40, 'middle');
    for (let i = 0; i < 5; i++) s += `<path d="M156 ${140 + i * 35}H444" stroke="#fff" stroke-opacity=".28" stroke-width="2"/>`; s += `<path d="M${X - x} ${Y - y}L${X + x} ${Y + y}" stroke="#e08a3c" stroke-width="10"/><circle cx="${X}" cy="${Y}" r="13" fill="#d5dade" stroke="#1d2529" stroke-width="3"/>`;
    for (const d of [-1, 1]) { const px = X + d * x, py = Y + d * y, out = d * flip < 0, f = d * flip; s += `<circle cx="${px}" cy="${py}" r="16" fill="#f0b070" stroke="#1d2529" stroke-width="3"/>` + (out ? `<circle cx="${px}" cy="${py}" r="5" fill="#1d2529"/>` : `<path d="M${px - 7} ${py - 7}l14 14M${px + 7} ${py - 7}l-14 14" stroke="#1d2529" stroke-width="3"/>`) + `<path d="M${px} ${py + f * 20}v${f * F}" stroke="#7fe0a8" stroke-width="7"/><path d="M${px - 11} ${py + f * (18 + F)}h22l-11 ${f * 16}z" fill="#7fe0a8"/>`; }
    return s + art.screen(215, 20, 170, m.T.toFixed(1).replace('-', '−') + ' mN m', '') + art.text(300, 398, `${v.a}°, ${Math.abs(m.T) < .05 ? 'no turning effect' : m.T > 0 ? 'turns clockwise' : 'turns anticlockwise'}`, 18, 'middle');
  },
  quiz: () => [
    [1, 'What energy change happens in a motor?', 'Electrical to kinetic', ['Kinetic to electrical', 'Chemical to light', 'Heat to sound'], 'A generator does the opposite.', {}],
    [2, 'Which change makes the torque larger?', 'More turns on the coil', ['Less current', 'Weaker magnets', 'A smaller coil'], 'Torque = B × A × N × I at its largest.', { I: '3' }],
    [2, 'In which position is the torque zero?', 'When the coil is at right angles to the field', ['When the coil lies along the field', 'In every position', 'At 45° to the field'], 'The forces then pull the two sides straight apart.', { a: 90 }],
    [3, 'What is the largest torque on a coil of 100 turns and area 0.01 m² that carries 2 A in a 0.5 T field?', '1 N m', ['2 N m', '0.01 N m', '100 N m'], 'BANI = 0.5 × 0.01 × 100 × 2.', { a: 0 }],
    [4, 'Why does a moving-coil galvanometer have a spring?', 'The spring balances the torque, so the turn is proportional to the current', ['The spring makes the current', 'The spring keeps the coil spinning', 'The spring reverses the current'], 'The needle stops where the two turning effects are equal.', { c: 'plain' }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
