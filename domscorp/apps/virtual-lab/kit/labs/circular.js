(function (Kit) {
const { round, slip, art } = Kit;
const f0 = v => Math.sqrt(v.M / 1000 * 9.8 / (4 * Math.PI ** 2 * .02 * v.r / 100));
Kit.add({
  id: 'circular', name: 'Whirling bung', subject: 'Physics', year: 2, code: '2.1.3.CS2', from: 'Physics learner material, SHS 2, Activity 5.13',
  finds: 'Whirl a rubber bung and measure the inward force.', wall: ['#6b2b5e', '#42193a'],
  aim: 'Whirl a bung in a circle. How does the inward force depend on how fast it goes round?',
  steps: ['Choose the length of the string.', 'Set the hanging mass and time 20 turns.', 'Plot force against (turns per second)².'],
  words: [[/centripetal|centrifugal/, 10], [/circular (motion|path)|moves? in a circle/, 9], [/whirl|bung/, 8], [/round a (bend|corner|curve)|roundabout/, 6], [/angular (speed|velocity)/, 7]],
  set: { r: { label: 'Radius of the circle', of: { 40: '40 cm', 60: '60 cm', 80: '80 cm' }, start: '60' }, M: { label: 'Hanging mass', min: 50, max: 300, step: 25, unit: ' g', start: 150 } }, hold: ['r'], button: 'Time 20 turns', time: 2000,
  tip: 'The weight of the hanging mass pulls the string. When the mass stays level, this pull is the inward force on the bung.',
  model: v => ({ f: f0(v), F: v.M * .0098 }), read: (v, m) => { const t = round(20 / m.f + slip(.12), 1); return { F: round(m.F, 2), t, f: round(20 / t, 2), f2: round((20 / t) ** 2, 2) }; },
  cols: [['F', 'Force, N', 2], ['t', '20 turns, s', 1], ['f', 'Turns per second', 2], ['f2', '(Turns per second)²', 2]],
  x: { k: 'f2', label: '(Turns per second)², s⁻²', name: 'hanging mass', least: 4 }, y: { k: 'F', label: 'Force, N', max: 3.2, step: .4, dp: 1 },
  sweep: () => [50, 100, 150, 200, 250, 300].map(M => ({ M })),
  found: f => `Gradient = <strong>${f.m.toFixed(3)} N s²</strong>. The inward force is proportional to the square of the speed of turning.`,
  ask: { title: 'Find the mass of the bung', q: v => `Force = 4π² × mass × radius × (turns per second)². The radius is ${v.r / 100} m. What is the mass of the bung, in <strong>grams</strong>?`, unit: 'g', tol: .03, right: (f, v) => f.m / (4 * Math.PI ** 2 * v.r / 100) * 1000, well: () => 'The balance says 20 g.',
    work: (f, v) => { const d = 4 * Math.PI ** 2 * v.r / 100; return `<p>Gradient = 4π² × mass × radius</p><p>Mass = ${f.m.toFixed(3)} ÷ (39.48 × ${v.r / 100}) = ${(f.m / d).toFixed(4)} kg = <strong>${(f.m / d * 1000).toFixed(1)} g</strong></p>`; }, slips: [[(f, v) => f.m / (4 * Math.PI ** 2 * v.r / 100), 'That is in kilograms. Change it to grams.']] },
  exact: () => 20,
  limits: 'The string is treated as level and the tube as free of friction. In a real test the string dips a little. Whirl the bung outdoors, away from people.',
  scene: (v, m, u, last) => {
    const X = 250, Y = 150, R = +v.r * 2.4, a = (last ? 0 : u) * 14 * m.f + .5, x = X + R * Math.cos(a), y = Y + R * .22 * Math.sin(a); let s = art.bench + `<ellipse cx="${X}" cy="${Y}" rx="${R}" ry="${R * .22}" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="2" stroke-dasharray="6 6"/>`;
    s += `<path d="M${X - 8} ${Y}h16v110h-16z" fill="#c9ced1"/><path d="M${X - 26} ${Y + 58}q26-16 52 0v36q-26 16-52 0z" fill="#8d5a3a"/><path d="M${X} ${Y}L${x} ${y}M${X} ${Y + 110}v54" stroke="#fff" stroke-width="2.500"/><circle cx="${x}" cy="${y}" r="13" fill="#e8893c" stroke="#1d2529" stroke-width="2"/>`;
    const n = Math.round(v.M / 25); for (let i = 0; i < n; i++) s += `<rect x="${X - 24}" y="${Y + 164 + i * 7}" width="48" height="6" rx="1" fill="#e0b14a"/>`;
    return s + art.screen(430, 250, 150, last ? last.t.toFixed(1) + ' s' : '–', '20 turns') + art.text(40, 300, `Radius ${v.r} cm`, 18) + art.text(40, 326, `Inward force ${m.F.toFixed(2)} N`, 18);
  },
  quiz: pick => { const v = pick([10, 20, 30]); return [
    [1, 'In which direction does the centripetal force act?', 'Towards the centre of the circle', ['Away from the centre', 'Along the path', 'Upwards'], 'It keeps changing the direction of the velocity.', {}],
    [2, `A 1000 kg car goes round a bend of radius 50 m at ${v} m/s. What inward force is needed?`, `${20 * v * v} N`, [`${20 * v} N`, `${1000 * v} N`, `${50 * v * v * 1000} N`], 'F = mv²/r.', {}],
    [2, 'The string breaks. Which way does the bung go?', 'Along a straight line at a tangent to the circle', ['Straight away from the centre', 'Towards the centre', 'It keeps going in a circle'], 'With no inward force, it keeps the velocity it had.', {}],
    [3, 'The speed of a car on a bend doubles. How does the inward force change?', 'It becomes 4 times larger', ['It doubles', 'It halves', 'It stays the same'], 'The force is proportional to speed².', {}],
    [4, 'Why are bends on a highway banked?', 'Part of the road\'s push then points to the centre of the bend', ['To make cars lighter', 'To remove gravity', 'To make cars go slower'], 'The car then needs less friction to turn.', {}]
  ]; }
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
