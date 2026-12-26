(function (Kit) {
const { round, slip, art } = Kit;
const Rr = v => Math.sqrt(v.P ** 2 + v.Q ** 2 + 2 * v.P * v.Q * Math.cos(v.a * Math.PI / 180));
Kit.add({
  id: 'vectors', name: 'Adding two forces', subject: 'Physics', year: 2, code: '2.1.1.CS3', from: 'Physics learner material, SHS 2, Activity 1.8',
  finds: 'Pull with two forces and find the single force that matches.', wall: ['#3d4a22', '#263014'],
  aim: 'Two strings pull on a ring. How does the angle between them change their total pull?',
  steps: ['Set the two forces.', 'Change the angle between them.', 'Compare the resultant with the parallelogram.'],
  words: [[/\bvectors?\b/, 8], [/resultant/, 8], [/parallelogram|triangle (law|of forces)/, 9], [/resol(ve|ving|ution)|components?\b/, 5], [/force board/, 9], [/two forces|adding forces/, 7]],
  set: { P: { label: 'Force P', of: { 3: '3 N', 5: '5 N', 6: '6 N' }, start: '3' }, Q: { label: 'Force Q', of: { 4: '4 N', 5: '5 N', 8: '8 N' }, start: '4' }, a: { label: 'Angle between them', min: 0, max: 180, step: 10, unit: '°', start: 60 } }, hold: ['P', 'Q'], curve: true, need: 5,
  tip: 'The resultant is the single force that has the same effect as P and Q together. A third string balances it.',
  model: v => ({ R: Rr(v), t: Math.atan2(v.Q * Math.sin(v.a * Math.PI / 180), +v.P + v.Q * Math.cos(v.a * Math.PI / 180)) * 180 / Math.PI }), read: (v, m) => ({ p: +v.P, q: +v.Q, a: v.a, R: Math.max(0, round(m.R + (m.R ? slip(.1) : 0), 1)) }),
  cols: [['p', 'P, N'], ['q', 'Q, N'], ['a', 'Angle, °'], ['R', 'Resultant, N', 1]],
  x: { k: 'a', label: 'Angle between the forces, °', name: 'angle', max: 180, step: 30 }, y: { k: 'R', label: 'Resultant, N', max: 15, step: 3 },
  sweep: () => [0, 30, 60, 90, 120, 150, 180].map(a => ({ a })),
  found: (f, v) => `The resultant is largest at 0° (${+v.P + +v.Q} N) and smallest at 180° (${Math.abs(v.P - v.Q)} N). It can never be outside these two values.`,
  ask: { title: 'Forces at right angles', q: 'A 6 N force and an 8 N force act at <strong>90°</strong> to each other. What is the resultant?', unit: 'N', tol: .01, right: () => 10, well: () => 'Set P to 6 N, Q to 8 N and the angle to 90° to see it.', work: () => '<p>At 90°, use Pythagoras.</p><p>Resultant = √(6² + 8²) = √100 = <strong>10 N</strong></p>', slips: [[() => 14, 'You can add the sizes only when the forces point the same way.'], [() => 2, 'You can subtract the sizes only when the forces are opposite.'], [() => 100, 'Take the square root.']] },
  exact: () => 10,
  limits: 'The ring has no weight and the pulleys have no friction. In a real force board, friction lets the ring rest slightly away from the true balance point.',
  scene: (v, m) => {
    const X = 200, Y = 300, k = Math.min(26, 330 / Math.max(6, m.R)), k2 = 22, a = v.a * Math.PI / 180, P = [X + v.P * k2, Y], q = [X + v.Q * k2 * Math.cos(a), Y - v.Q * k2 * Math.sin(a)], R = [P[0] + q[0] - X, q[1]], arrow = (x, y, c, w) => { const t = Math.atan2(y - Y, x - X) * 180 / Math.PI, l = Math.hypot(x - X, y - Y); return l < 3 ? '' : `<g transform="translate(${X} ${Y}) rotate(${t})"><path d="M0 0H${l - 12}" stroke="${c}" stroke-width="${w}"/><path d="M${l - 16} -10L${l} 0L${l - 16} 10z" fill="${c}"/></g>`; };
    let s = art.bench + '<rect x="14" y="70" width="572" height="330" rx="6" fill="#f4efe0"/>'; for (let i = 1; i < 26; i++) s += `<path d="M${14 + i * 22} 70v330" stroke="#1d2529" stroke-opacity=".08"/>`; for (let i = 1; i < 15; i++) s += `<path d="M14 ${70 + i * 22}h572" stroke="#1d2529" stroke-opacity=".08"/>`;
    s += `<path d="M${P[0]} ${P[1]}L${R[0]} ${R[1]}L${q[0]} ${q[1]}" fill="none" stroke="#59646b" stroke-width="2" stroke-dasharray="6 5"/>` + arrow(R[0], R[1], '#1b7f4d', 9) + arrow(P[0], P[1], '#1f5fbf', 6) + arrow(q[0], q[1], '#c4221d', 6) + `<circle cx="${X}" cy="${Y}" r="8" fill="#fff" stroke="#1d2529" stroke-width="4"/>`;
    s += art.text(P[0] + 4, P[1] + 26, `P ${v.P} N`, 17, 'middle', '#1f5fbf', 800) + art.text(q[0] + (v.a > 90 ? -4 : 0), q[1] - (v.a > 160 ? 18 : 12), `Q ${v.Q} N`, 17, 'middle', '#c4221d', 800);
    return s + art.text(28, 48, `Resultant ${m.R.toFixed(1)} N`, 24) + art.text(330, 48, `Angle ${v.a}°`, 20) + art.text(570, 388, '1 square = 1 N', 14, 'end', '#1d2529');
  },
  quiz: () => [
    [1, 'Which of these is a vector?', 'Velocity', ['Mass', 'Temperature', 'Energy'], 'A vector has both size and direction.', {}],
    [2, 'Forces of 3 N and 4 N act at 90°. What is the resultant?', '5 N', ['7 N', '1 N', '12 N'], '√(9 + 16) = 5 N.', { P: '3', Q: '4', a: 90 }],
    [2, 'What is the vertical part of a 10 N force that acts at 30° above the horizontal?', '5 N', ['8.7 N', '10 N', '3 N'], '10 × sin 30° = 5 N.', {}],
    [3, 'Which of these cannot be the resultant of a 5 N force and an 8 N force?', '2 N', ['3 N', '8 N', '13 N'], 'The resultant must be between 3 N and 13 N.', { P: '5', Q: '8' }],
    [4, 'Two equal 5 N forces have a resultant of 5 N. What is the angle between them?', '120°', ['60°', '90°', '180°'], 'At 120°, the parallelogram is made of two equal-sided triangles.', { P: '5', Q: '5', a: 120 }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
