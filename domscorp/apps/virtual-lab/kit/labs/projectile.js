(function (Kit) {
const { round, slip, art } = Kit;
const U = { 1: 5, 2: 6, 3: 7 }, rad = v => v.a * Math.PI / 180;
Kit.add({
  id: 'projectile', name: 'Projectile launcher', subject: 'Physics', year: 2, code: '2.1.3.CS1', from: 'Physics learner material, SHS 2, Activities 5.3 and 5.4',
  finds: 'Launch a ball and find the angle for the longest range.', wall: ['#2d6a8f', '#1a4159'],
  aim: 'Launch a ball at different angles. Which angle sends it furthest?',
  steps: ['Choose the spring setting.', 'Set the angle and launch.', 'Plot range against sin 2θ and find the launch speed.'],
  words: [[/projectile/, 10], [/launch|cannon|catapult/, 7], [/trajectory/, 8], [/\brange\b/, 4], [/throw|thrown|kick|long jump|javelin/, 5], [/angle.*(far|furthest)|(far|furthest).*angle/, 6]],
  set: { u: { label: 'Spring setting', of: { 1: '1', 2: '2', 3: '3' }, start: '2' }, a: { label: 'Launch angle', min: 10, max: 80, step: 5, unit: '°', start: 45 } }, hold: ['u'], button: 'Launch the ball', time: 1300,
  tip: 'The ball lands at the same height as it was launched.',
  model: v => ({ R: U[v.u] ** 2 * Math.sin(2 * rad(v)) / 9.8, H: (U[v.u] * Math.sin(rad(v))) ** 2 / 19.6, T: 2 * U[v.u] * Math.sin(rad(v)) / 9.8 }), read: (v, m) => ({ a: v.a, q: round(Math.sin(2 * rad(v)), 3), R: round(m.R * (1 + slip(.02)), 2), T: round(m.T, 2) }),
  cols: [['a', 'Angle, °'], ['q', 'sin 2θ', 3], ['R', 'Range, m', 2], ['T', 'Time, s', 2]],
  x: { k: 'q', label: 'sin 2θ', name: 'angle', max: 1.1, step: .2, dp: 1 }, y: { k: 'R', label: 'Range, m', max: 6, step: 1 },
  sweep: () => [10, 15, 20, 30, 45, 60, 75].map(a => ({ a })),
  found: f => `Gradient = <strong>${f.m.toFixed(2)} m</strong>, which is the longest range. It is reached at 45°. Angles such as 30° and 60° give the same range.`,
  ask: { title: 'Find the launch speed', q: 'Range = u² × sin 2θ ÷ g, so the gradient is u² ÷ g. Take g = 9.8 m/s². What is the launch speed u?', unit: 'm/s', tol: .02, right: f => Math.sqrt(f.m * 9.8), well: (w, v) => `The spring gives ${U[v.u]} m/s at this setting.`, work: f => `<p>u² = ${f.m.toFixed(2)} × 9.8 = ${(f.m * 9.8).toFixed(1)}</p><p>u = <strong>${Math.sqrt(f.m * 9.8).toFixed(2)} m/s</strong></p>`, slips: [[f => f.m * 9.8, 'That is u². Take the square root.']] },
  exact: v => U[v.u],
  limits: 'The model leaves out air resistance. For a fast ball in real air, the best angle is a little less than 45°.',
  scene: (v, m, u, last) => {
    const k = 92, X = 60, Y = 380, vx = U[v.u] * Math.cos(rad(v)), vy = U[v.u] * Math.sin(rad(v)), at = t => [X + vx * t * k, Y - (vy * t - 4.9 * t * t) * k], f = last ? 1 : u, [bx, by] = at(m.T * f); let s = art.bench + `<path d="M0 392h600v24H0z" fill="#5a8a4a"/>`;
    for (let i = 0; i <= 5; i++) s += `<path d="M${X + i * k} 392v10" stroke="#fff" stroke-width="3"/>` + art.text(X + i * k, 434, i + ' m', 14, 'middle');
    for (let i = 1; i <= 24; i++) { const p = i / 24; if (p <= f && f > 0) { const [x, y] = at(m.T * p); s += `<circle cx="${x}" cy="${y}" r="3" fill="#fff" fill-opacity=".7"/>`; } }
    s += `<g transform="rotate(${-v.a} ${X} ${Y})"><rect x="${X - 34}" y="${Y - 12}" width="62" height="24" rx="5" fill="#c4221d"/></g><circle cx="${X}" cy="${Y}" r="9" fill="#1d2529"/><circle cx="${bx}" cy="${by}" r="9" fill="#ffd34d" stroke="#1d2529" stroke-width="2"/>`;
    return s + art.text(24, 40, `${v.a}°, setting ${v.u}`, 20) + (last ? art.text(576, 40, `Range ${last.R.toFixed(2)} m`, 20, 'end') + art.text(576, 66, `Highest point ${m.H.toFixed(2)} m`, 16, 'end') : '');
  },
  quiz: () => [
    [1, 'Which launch angle gives the longest range on level ground without air?', '45°', ['30°', '60°', '90°'], 'sin 2θ is largest when θ is 45°.', { a: 45 }],
    [2, 'A ball is launched at 30°. Which other angle gives the same range?', '60°', ['45°', '15°', '75°'], 'The two angles add up to 90°.', { a: 30 }],
    [2, 'What is the horizontal acceleration of a projectile without air?', 'Zero', ['9.8 m/s²', 'It changes with height', '4.9 m/s²'], 'Gravity acts only downwards.', {}],
    [3, 'A ball is thrown level from a cliff while another is dropped from the same height. Which lands first?', 'They land together', ['The dropped ball', 'The thrown ball', 'It depends on their speed'], 'Both have the same downward motion.', {}],
    [4, 'A ball leaves at 20 m/s and 30° above the ground. How long is it in the air? (g = 10 m/s²)', '2 s', ['1 s', '4 s', '3.5 s'], 'Time = 2 × 20 × sin 30° ÷ 10 = 2 s.', { a: 30 }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
