(function (Kit) {
const { round, slip, art } = Kit;
Kit.add({
  id: 'resolve', name: 'Pull at an angle', subject: 'Physics', year: 2, code: '2.1.1.CS3', from: 'Physics learner material, SHS 2, Activity 1.7',
  finds: 'Split a slanting pull into two parts.', wall: ['#2f4a7a', '#1b2d4d'],
  aim: 'Pull a sledge with a rope. Only part of your pull moves it forward. Which angle wastes the least?',
  steps: ['Set the pull and the angle.', 'Read the forward and upward parts.', 'Plot the forward part against cos θ.'],
  words: [[/resolv(e|ing)|resolution of/, 10], [/components?( of)?/, 7], [/horizontal (part|component)|vertical (part|component)/, 9], [/pull.*angle|force.*angle/, 7]],
  set: { F: { label: 'Pull', of: { 50: '50 N', 100: '100 N', 150: '150 N' }, start: '100' }, a: { label: 'Angle of the rope', min: 0, max: 90, step: 5, unit: '°', start: 30 } }, hold: ['F'], button: 'Read both meters',
  tip: 'One meter reads the forward part and the other the upward part.',
  model: v => ({ x: v.F * Math.cos(v.a * Math.PI / 180), y: v.F * Math.sin(v.a * Math.PI / 180) }), read: (v, m) => ({ a: v.a, c: round(Math.cos(v.a * Math.PI / 180), 3), x: Math.max(0, round(m.x + slip(.7), 1)), y: Math.max(0, round(m.y + slip(.7), 1)) }), cols: [['a', 'Angle, °'], ['c', 'cos θ', 3], ['x', 'Forward, N', 1], ['y', 'Upward, N', 1]],
  x: { k: 'c', label: 'cos θ', name: 'angle', max: 1.1, step: .2, dp: 1 }, y: { k: 'x', label: 'Forward part, N', least: 50 }, sweep: () => [0, 20, 35, 45, 60, 70, 80, 90].map(a => ({ a })),
  found: f => `Gradient = <strong>${f.m.toFixed(0)} N</strong>, the size of the pull. So the forward part is F cos θ.`,
  ask: { title: 'Work out a component', q: v => `The rope is held at <strong>40°</strong>. What is the forward part of a ${v.F} N pull?`, unit: 'N', tol: .03, right: (f, v) => v.F * Math.cos(40 * Math.PI / 180), well: () => 'The upward part is F sin θ. It lifts the sledge a little and so reduces friction.', work: (f, v) => `<p>Forward part = ${v.F} × cos 40° = ${v.F} × 0.766 = <strong>${(v.F * .766).toFixed(1)} N</strong></p>`, slips: [[(f, v) => v.F * Math.sin(40 * Math.PI / 180), 'That is the upward part. Use the cosine for the side next to the angle.'], [(f, v) => v.F * Math.abs(Math.cos(40)), 'Set your calculator to degrees.']] },
  exact: v => v.F * Math.cos(40 * Math.PI / 180),
  limits: 'The rope has no weight and the sledge does not move while you read the meters.',
  scene: (v, m) => { const k = 1.4, X = 250, Y = 300, px = X + m.x * k, py = Y - m.y * k, ar = (x, y, x2, y2, c, w = 7) => { const a = Math.atan2(y2 - y, x2 - x), L = Math.hypot(x2 - x, y2 - y); return L < 8 ? '' : `<path d="M${x} ${y}L${x2 - 12 * Math.cos(a)} ${y2 - 12 * Math.sin(a)}" stroke="${c}" stroke-width="${w}"/><path d="M${x2} ${y2}L${x2 - 20 * Math.cos(a - .45)} ${y2 - 20 * Math.sin(a - .45)}L${x2 - 20 * Math.cos(a + .45)} ${y2 - 20 * Math.sin(a + .45)}z" fill="${c}"/>`; }; return art.bench + `<path d="M60 330h200v26H60z" fill="#b98a4a"/><path d="M40 392q0-16 20-16h210q26 0 34-24" fill="none" stroke="#e6eaec" stroke-width="9"/><path d="M90 356v20M230 356v20" stroke="#e6eaec" stroke-width="8"/><path d="M90 270h110v60H90z" fill="#8a5426"/><path d="M${px} ${Y}V${py}H${X}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-dasharray="6 5"/>` + ar(X, Y, px, Y, '#7fe0a8') + ar(X, Y, X, py, '#7de8ff') + ar(X, Y, px, py, '#ffd34d', 9) + art.text(X + 62, Y - 10, `${v.a}°`, 17) + art.text(30, 50, `Pull ${v.F} N`, 22, 'start', '#ffd34d') + art.text(30, 82, `Forward ${m.x.toFixed(1)} N`, 19, 'start', '#7fe0a8') + art.text(30, 110, `Upward ${m.y.toFixed(1)} N`, 19, 'start', '#7de8ff'); },
  quiz: () => [
    [1, 'What are the components of a vector?', 'Two parts at right angles that add up to it', ['Its size and unit', 'Its start and end points', 'Two equal halves'], 'They have the same effect as the vector.', {}],
    [2, 'What is the upward part of an 80 N pull at 30° to the ground?', '40 N', ['69 N', '80 N', '30 N'], '80 sin 30°', { a: 30 }],
    [2, 'At which angle is the whole pull used to move forward?', '0°', ['45°', '60°', '90°'], 'cos 0° = 1', { a: 0 }],
    [3, 'A vector has parts of 6 N east and 8 N north. What angle does it make with east?', '53°', ['37°', '45°', '8°'], 'tan θ = 8 ÷ 6', {}],
    [4, 'Why is it easier to pull a heavy roller than to push it with a slanting handle?', 'The pull has an upward part that reduces friction', ['Pulling is always stronger', 'Pushing makes the roller lighter', 'The handle is longer'], 'A slanting push has a downward part that adds to the load on the ground.', { a: 35 }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
