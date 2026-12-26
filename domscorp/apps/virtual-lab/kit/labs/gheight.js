(function (Kit) {
const { round, slip, art } = Kit;
const PL = { earth: ['Earth', 6.37, 9.8, '#3b7dd8'], mars: ['Mars', 3.39, 3.7, '#c4603a'], jupiter: ['Jupiter', 69.9, 24.8, '#d8a86a'] };
Kit.add({
  id: 'gheight', name: 'Gravity above a planet', subject: 'Physics', year: 3, code: '3.1.1.CS2', from: 'Physics learner material, SHS 3, gravitation (the activity is our own)',
  finds: 'Send a probe up and see how g fades with distance.', wall: ['#141a33', '#090c1a'],
  aim: 'A probe measures g on its way out into space. How quickly does gravity get weaker?',
  steps: ['Choose the planet.', 'Send the probe to different distances from the centre.', 'Plot g against 1/r².'],
  words: [[/\bg\b.*(height|altitude|above|distance)|gravity.*(height|altitude|above|space|distance)/, 11], [/acceleration (due to|of) gravity/, 5], [/gravitational field/, 9], [/weight.*(moon|mars|jupiter|space|altitude)/, 9]],
  set: { p: { label: 'Planet', of: Object.fromEntries(Object.entries(PL).map(([k, x]) => [k, x[0]])), start: 'earth' }, r: { label: 'Distance from the centre, in planet radii', min: 1, max: 5, step: .5, unit: '', dp: 1, start: 2 } }, hold: ['p'], button: 'Drop a test mass', time: 1000,
  tip: 'A distance of 1.0 radius is the surface.',
  model: v => ({ g: PL[v.p][2] / v.r ** 2 }), read: (v, m) => ({ r: v.r, q: round(1 / v.r ** 2, 3), G: round(m.g * (1 + slip(.012)), 3) }), cols: [['r', 'Distance, radii', 1], ['q', '1/distance²', 3], ['G', 'g, m/s²', 2]],
  x: { k: 'q', label: '1/distance², 1/radii²', name: 'distance', max: 1.1, step: .2, dp: 1 }, y: { k: 'G', label: 'g, m/s²', least: 4 }, sweep: () => [1, 1.5, 2, 2.5, 3, 4, 5].map(r => ({ r })),
  found: f => `Gradient = <strong>${f.m.toFixed(2)} m/s²</strong>, the value of g at the surface. g is proportional to 1/r².`,
  ask: { title: 'Weigh yourself in space', q: 'What would a <strong>60 kg</strong> person weigh at a height of <strong>one planet radius above the surface</strong>?', unit: 'N', tol: .05, right: f => 60 * f.m / 4, well: () => 'Astronauts in orbit float because they fall together with their ship, not because gravity is gone.', work: f => `<p>The distance from the centre is 2 radii, so g = ${f.m.toFixed(2)} ÷ 2² = ${(f.m / 4).toFixed(2)} m/s²</p><p>Weight = 60 × ${(f.m / 4).toFixed(2)} = <strong>${(15 * f.m).toFixed(0)} N</strong></p>`, slips: [[f => 60 * f.m, 'That is the weight on the surface. One radius above it is two radii from the centre.'], [f => 30 * f.m, 'Gravity falls with the square of the distance.']] },
  exact: v => 15 * PL[v.p][2],
  limits: 'The planet is a perfect ball and does not spin. On Jupiter the surface means the top of its clouds.',
  scene: (v, m, u, last) => { const R = 44, Y = 230, X = 90, x = X + v.r * R * 2, [n, , , c] = PL[v.p]; let s = '<rect width="600" height="440" fill="#070a16"/>'; for (let i = 0; i < 50; i++) s += `<circle cx="${(i * 137) % 600}" cy="${(i * 83) % 440}" r="${i % 3 ? 1 : 1.8}" fill="#fff" fill-opacity=".6"/>`; for (let i = 2; i <= 5; i++) s += `<path d="M${X + i * R * 2 * Math.cos(.5)} ${Y - i * R * 2 * Math.sin(.5)}A${i * R * 2} ${i * R * 2} 0 0 1 ${X + i * R * 2 * Math.cos(.5)} ${Y + i * R * 2 * Math.sin(.5)}" fill="none" stroke="#fff" stroke-opacity=".25" stroke-dasharray="4 6"/>` + art.text(X + i * R * 2, 425, i, 15, 'middle'); return s + `<circle cx="${X}" cy="${Y}" r="${R * 2}" fill="${c}"/><path d="M${X} ${Y - 88}a88 88 0 0 0 0 176z" fill="#000" fill-opacity=".25"/>` + art.text(X, Y + 7, n, 20, 'middle') + `<path d="M${x - 9} ${Y - 40}h18l8 14v26h-34v-26z" fill="#c3ccd2"/><path d="M${x - 42} ${Y - 24}h22v14h-22zM${x + 20} ${Y - 24}h22v14h-22z" fill="#3f6fd0"/><circle cx="${x - (u && !last ? 6 * u * u : 0)}" cy="${Y + 24}" r="7" fill="#ffd34d"/><path d="M${x} ${Y + 48}h${-10 - 80 * m.g / 24.8 ** .75}" stroke="#7fe0a8" stroke-width="5"/>` + art.screen(420, 24, 156, (last ? last.G : m.g).toFixed(2), 'g, m/s²') + art.text(24, 40, `${v.r.toFixed(1)} radii from the centre`, 20) + art.text(24, 66, `${Math.round((v.r - 1) * PL[v.p][1] * 1000).toLocaleString('en')} km above the surface`, 16); },
  quiz: () => [
    [1, 'What does the gravitational field strength tell you?', 'The force on each kilogram', ['The mass of a planet', 'The force on each metre', 'The speed of a fall'], 'Its unit is N/kg.', {}],
    [2, 'g is 9.8 m/s² on the surface of the Earth. What is it 3 radii from the centre?', '1.1 m/s²', ['3.3 m/s²', '29 m/s²', '0 m/s²'], '9.8 ÷ 9', { r: 3 }],
    [2, 'Which formula gives g at a distance r from the centre of a planet?', 'g = GM ÷ r²', ['g = GM ÷ r', 'g = GMr', 'g = Gr² ÷ M'], 'It comes from Newton’s law of gravitation.', {}],
    [3, 'A planet has twice the mass and twice the radius of the Earth. What is g on its surface?', '4.9 m/s²', ['9.8 m/s²', '19.6 m/s²', '2.45 m/s²'], '9.8 × 2 ÷ 2²', {}],
    [4, 'The space station is 400 km up. About how strong is gravity there?', 'About 90% of its value on the ground', ['Zero', 'About 50%', 'About 10%'], '(6370 ÷ 6770)² = 0.89', { r: 1 }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
