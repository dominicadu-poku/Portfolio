(function (Kit) {
const { round, slip, art } = Kit;
Kit.add({
  id: 'conical', name: 'Conical pendulum', subject: 'Physics', year: 2, code: '2.1.3.CS2', from: 'Physics learner material, SHS 2, Activity 5.24',
  finds: 'Swing a ball in a level circle and see the string rise.', wall: ['#5b3a6e', '#372244'],
  aim: 'Swing a ball on a string so that it moves in a level circle. How is the time for one turn linked to the angle?',
  steps: ['Choose the string.', 'Change the angle.', 'Plot the period squared against cos θ.'],
  words: [[/conical pendulum/, 10], [/swing.*(circle|round)|fairground|swing ride/, 8], [/horizontal circle/, 9]],
  set: { L: { label: 'String', of: { 50: '0.50 m', 100: '1.00 m', 150: '1.50 m' }, start: '100' }, a: { label: 'Angle from the vertical', min: 10, max: 75, step: 5, unit: '°', start: 30 } }, hold: ['L'], button: 'Time one turn', time: 1200,
  tip: 'One turn is found from the time for 20 turns.',
  model: v => ({ T: 2 * Math.PI * Math.sqrt(v.L / 100 * Math.cos(v.a * Math.PI / 180) / 9.8) }), read: (v, m) => { const T = round(m.T + slip(.012), 3); return { a: v.a, c: round(Math.cos(v.a * Math.PI / 180), 3), T, q: round(T * T, 3) }; }, cols: [['a', 'Angle, °'], ['c', 'cos θ', 3], ['T', 'Period, s', 3], ['q', 'Period², s²', 3]],
  x: { k: 'c', label: 'cos θ', name: 'angle', max: 1.1, step: .2, dp: 1 }, y: { k: 'q', label: 'Period², s²', least: 2 }, sweep: () => [10, 25, 35, 45, 55, 65, 75].map(a => ({ a })),
  found: f => `Gradient = <strong>${f.m.toFixed(2)} s²</strong>, which is 4π²L ÷ g.`,
  ask: { title: 'Find g', q: v => `Use gradient = 4π²L ÷ g with L = ${(v.L / 100).toFixed(2)} m. What is <strong>g</strong>?`, unit: 'm/s²', tol: .04, right: (f, v) => 4 * Math.PI ** 2 * v.L / 100 / f.m, well: () => 'The mass of the ball does not matter at all.', work: (f, v) => `<p>g = 4π²L ÷ gradient = 39.5 × ${(v.L / 100).toFixed(2)} ÷ ${f.m.toFixed(2)} = <strong>${(4 * Math.PI ** 2 * v.L / 100 / f.m).toFixed(2)} m/s²</strong></p>` },
  exact: () => 9.8,
  limits: 'The ball keeps a steady circle. A real one slows down in air unless your hand keeps feeding in energy.',
  scene: (v, m, u, last) => { const t = u && !last ? u * 12 : .7, P = 110 + v.L * 1.1, th = v.a * Math.PI / 180, r = P * Math.sin(th), y = 50 + P * Math.cos(th), x = 250 + r * Math.cos(t), yy = y + r * .16 * Math.sin(t); return art.bench + `<path d="M200 38h100v12H200z" fill="#a5672f"/><path d="M250 50V${y}" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-dasharray="6 5"/><ellipse cx="250" cy="${y}" rx="${r}" ry="${r * .16}" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2"/><path d="M250 50L${x} ${yy}" stroke="#ffe27a" stroke-width="4"/><circle cx="${x}" cy="${yy}" r="18" fill="#ff7a59"/>` + art.text(240, 100, `${v.a}°`, 17, 'end') + art.screen(420, 60, 150, last ? last.T.toFixed(3) + ' s' : u ? '. . .' : '?', 'One turn') + art.text(40, 380, 'The sideways part of the pull of the string keeps the ball in its circle.', 15); },
  quiz: () => [
    [1, 'What two forces act on the ball of a conical pendulum?', 'Its weight and the pull of the string', ['Its weight only', 'Friction and weight', 'A push outwards and weight'], 'There is no outward force on the ball.', {}],
    [2, 'What gives the centripetal force on the ball?', 'The horizontal part of the tension', ['The vertical part of the tension', 'The weight', 'Air resistance'], 'The vertical part balances the weight.', {}],
    [2, 'The ball is swung faster. What happens to the string?', 'It rises to a larger angle', ['It drops', 'It stays at the same angle', 'It gets shorter'], 'More inward force is needed.', { a: 70 }],
    [3, 'A ball of weight 3 N hangs from a string at 60° to the vertical. What is the tension?', '6 N', ['3 N', '3.5 N', '1.5 N'], 'T cos 60° = 3', { a: 60 }],
    [4, 'Can the string of a conical pendulum ever be exactly horizontal?', 'No, the tension must have a vertical part to hold the weight', ['Yes, at high speed', 'Yes, with a light ball', 'Only on the Moon'], 'At 90° nothing would balance the weight.', { a: 75 }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
