(function (Kit) {
const { round, slip, art } = Kit;
Kit.add({
  id: 'cliff', name: 'Drop a parcel', subject: 'Physics', year: 2, code: '2.1.3.CS1', from: 'Physics learner material, SHS 2, projectiles (the activity is our own)',
  finds: 'Throw an object level from a height and measure where it lands.', wall: ['#2d5a7a', '#1a374c'],
  aim: 'A drone flies level and lets go of a parcel. How far ahead of the target must it let go?',
  steps: ['Choose the height.', 'Change the speed.', 'Use the gradient to find the falling time.'],
  words: [[/cliff|horizontal(ly)? (launch|throw|project)|thrown (level|horizontal)/, 10], [/drone|parcel|aeroplane.*drop/, 10], [/independence|time of (flight|fall)/, 7]],
  set: { h: { label: 'Height', of: { 20: '20 m', 45: '45 m', 80: '80 m' }, start: '45' }, u: { label: 'Speed', min: 2, max: 20, step: 1, unit: ' m/s', start: 10 } }, hold: ['h'], button: 'Let go', time: 1600,
  tip: 'g is 10 m/s² here.',
  model: v => { const t = Math.sqrt(v.h / 5); return { t, x: v.u * t }; }, read: (v, m) => ({ u: v.u, t: round(m.t + slip(.04), 2), x: round(m.x + slip(.02 * m.x + .1), 1) }), cols: [['u', 'Speed, m/s'], ['t', 'Falling time, s', 2], ['x', 'Distance, m', 1]],
  x: { k: 'u', label: 'Speed, m/s', name: 'speed', max: 22, step: 4 }, y: { k: 'x', label: 'Distance, m', max: 90, step: 10 }, sweep: () => [2, 5, 8, 11, 14, 17, 20].map(u => ({ u })),
  found: f => `Gradient = <strong>${f.m.toFixed(2)} s</strong>. This is the falling time, and it does not depend on the speed.`,
  ask: { title: 'Find the height from your graph', q: 'The gradient is the time in the air. Use h = ½gt² to find the <strong>height</strong>.', unit: 'm', tol: .06, right: f => 5 * f.m ** 2, well: () => 'The sideways motion and the fall are independent. A parcel that is simply dropped lands at the same moment.', work: f => `<p>h = ½ × 10 × ${f.m.toFixed(2)}² = <strong>${(5 * f.m ** 2).toFixed(1)} m</strong></p>`, slips: [[f => 10 * f.m ** 2, 'Do not forget the ½.'], [f => 5 * f.m, 'Square the time.']] },
  exact: v => +v.h,
  limits: 'Air resistance is left out. A real parcel lands a little shorter, and a parachute changes everything.',
  scene: (v, m, u, last) => { const t = (last ? 1 : u) * m.t, k = 5.2, Y0 = 60, H = 316, sy = H / 80, y = (h => Y0 + (80 - v.h) * sy + h * sy)(5 * t * t), x = 60 + v.u * t * k, top = Y0 + (80 - v.h) * sy; let p = ''; for (let i = 0; i <= 20; i++) { const q = t * i / 20; p += `${i ? 'L' : 'M'}${60 + v.u * q * k} ${top + 5 * q * q * sy}`; } return art.bench + `<path d="M30 ${top - 22}h60M44 ${top - 22}v10h32v-10" fill="none" stroke="#fff" stroke-width="5"/><path d="M18 ${top - 26}h26M76 ${top - 26}h26" stroke="#cfd6d9" stroke-width="4"/><path d="M22 ${top}V390" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-dasharray="5 5"/>` + art.text(30, 300, v.h + ' m', 17) + `<path d="${p}" fill="none" stroke="#ffd34d" stroke-width="3" stroke-dasharray="7 5"/><path d="M${x - 12} ${y - 12}h24v24h-24z" fill="#c98a4a" stroke="#fff" stroke-width="2"/>` + art.rule(60, 382, 100, k, false, 1, 13) + art.screen(420, 40, 150, t.toFixed(2) + ' s', 'Time') + art.screen(420, 140, 150, (last ? last.x : v.u * t).toFixed(1) + ' m', 'Distance') + art.text(420, 250, `${v.u} m/s sideways`, 17); },
  quiz: () => [
    [1, 'A ball rolls off a table. Which part of its motion does gravity change?', 'The vertical part', ['The horizontal part', 'Both parts equally', 'Neither part'], 'Gravity acts downwards only.', {}],
    [2, 'A parcel is dropped from 20 m. How long does it fall? (g = 10 m/s²)', '2 s', ['4 s', '1 s', '20 s'], 't = √(2h ÷ g) = √4', { h: '20' }],
    [2, 'A drone goes twice as fast at the same height. What happens to the falling time of a parcel?', 'It stays the same', ['It doubles', 'It halves', 'It becomes four times longer'], 'It depends only on the height and g.', { u: 20 }],
    [3, 'A stone thrown level at 8 m/s lands 24 m away. How high was the cliff? (g = 10 m/s²)', '45 m', ['30 m', '90 m', '24 m'], 't = 24 ÷ 8 = 3 s, and h = 5 × 9.', { h: '45', u: 8 }],
    [4, 'The height is made four times larger at the same speed. How does the landing distance change?', 'It doubles', ['It becomes four times larger', 'It stays the same', 'It halves'], 'The time depends on the square root of the height.', { h: '80' }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
