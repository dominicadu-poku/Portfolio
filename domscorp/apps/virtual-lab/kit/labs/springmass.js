(function (Kit) {
const { round, slip, art } = Kit;
const K = { soft: 20, medium: 30, stiff: 45 }, T = v => 2 * Math.PI * Math.sqrt(v.m / 1000 / K[v.s]);
Kit.add({
  id: 'springmass', name: 'Mass on a spring', subject: 'Physics', year: 3, code: '3.1.2.CS1', from: 'Physics learner material, SHS 3, Activity 9.4',
  finds: 'Time the bounces and find the spring constant.', wall: ['#5a2f7a', '#38194f'],
  aim: 'Pull the mass down and let go. What decides how fast it bounces?',
  steps: ['Hang a mass and pull it down a little.', 'Time 10 full bounces.', 'Change the mass and time it again.'],
  words: [[/mass on a spring|spring.*(oscillat|bounc|vibrat|period)|(oscillat|bounc|vibrat|period).*spring/, 9], [/simple harmonic|\bshm\b/, 5], [/oscillat|bounc|vibrat/, 3]],
  set: { m: { label: 'Mass', min: 100, max: 600, step: 50, unit: ' g', start: 300 }, A: { label: 'Pull down by', min: 1, max: 4, step: 1, unit: ' cm', start: 3 }, s: { label: 'Spring', of: { soft: 'Soft', medium: 'Medium', stiff: 'Stiff' }, start: 'medium' } }, hold: ['s'], button: 'Time 10 bounces', time: 4200,
  tip: 'One bounce is down, up and back to the start. Timing 10 bounces makes the timing error 10 times smaller. The timer runs faster than real time.',
  model: v => ({ T: T(v) }), read: (v, m) => { const t = round(10 * m.T + slip(.15), 2), P = t / 10; return { m: v.m / 1000, A: v.A, t, T: round(P, 3), T2: round(P * P, 3) }; },
  cols: [['m', 'Mass, kg', 2], ['A', 'Pull, cm'], ['t', '10 bounces, s', 2], ['T', 'Period, s', 3], ['T2', 'Period², s²', 3]],
  x: { k: 'm', label: 'Mass, kg', name: 'mass', max: .7, step: .1, dp: 1 }, y: { k: 'T2', label: 'Period², s²', least: .5 },
  sweep: () => [100, 200, 300, 400, 500, 600].map(m => ({ m })),
  found: f => `Gradient = <strong>${f.m.toFixed(3)} s²/kg</strong>. Period² is proportional to the mass. Try a different pull: the period does not change.`,
  ask: { title: 'Find the spring constant', q: 'For a mass on a spring, period² = (4π² ÷ k) × mass. Use the gradient to find the spring constant, k.', unit: 'N/m', tol: .03,
    right: f => 4 * Math.PI ** 2 / f.m, well: w => `The spring needs ${w.toFixed(0)} N to stretch it by one metre.`,
    work: f => `<p>Gradient = 4π² ÷ k</p><p>k = 39.5 ÷ ${f.m.toFixed(3)} = <strong>${(4 * Math.PI ** 2 / f.m).toFixed(1)} N/m</strong></p>`,
    slips: [[f => 1 / f.m, 'Include 4π², which is about 39.5.'], [f => f.m * 4 * Math.PI ** 2, 'You multiplied. Divide 4π² by the gradient.']] },
  exact: v => K[v.s],
  limits: 'The model ignores the mass of the spring and air resistance, so the bouncing never dies away.',
  scene: (v, m, u, last) => {
    const rest = 170 + v.m * .16 * 30 / K[v.s], sec = u * 10 * m.T, y = u >= 1 || !u ? (last ? rest : rest + v.A * 12) : rest + v.A * 12 * Math.cos(2 * Math.PI * u * 10), h = 24 + v.m * .07, n = 9, step = (y - 60) / n; let s = art.bench;
    s += '<path d="M90 404h180v12H90zM110 60h12v350h-12z" fill="#8a9097"/><path d="M104 44h180v16H104z" fill="#b98a55"/>' + `<path d="M240 60${Array.from({ length: n }, (_, i) => `q${i % 2 ? -34 : 34} ${step / 2} 0 ${step}`).join('')}" fill="none" stroke="#e6e9ee" stroke-width="5"/>`;
    s += `<rect x="${240 - h * .7}" y="${y}" width="${h * 1.4}" height="${h}" rx="4" fill="#e7b23e"/>` + art.text(240, y + h / 2 + 6, `${v.m} g`, 15, 'middle', '#2b1d00', 800) + `<path d="M300 ${rest}h60" stroke="#fff" stroke-dasharray="5 4" stroke-width="2"/>` + art.text(368, rest + 5, 'Rest position', 15);
    return s + art.screen(400, 60, 160, `${(last ? last.t : u < 1 ? sec : 0).toFixed(2)} s`, last ? '10 bounces' : `${Math.floor(u * 10)} bounces`);
  },
  quiz: pick => { const k = pick([20, 45, 80]), [f, r] = pick([[4, 2], [9, 3]]); return [
    [1, 'What is the period of an oscillation?', 'The time for one full oscillation', ['The number of oscillations in one second', 'The largest distance from the rest position', 'The time to reach the lowest point'], 'Period is measured in seconds. The number each second is the frequency.', {}],
    [2, `The mass on a spring is made ${f} times bigger. What happens to the period?`, `It becomes ${r} times bigger`, [`It becomes ${f} times bigger`, 'It stays the same', `It becomes ${f} times smaller`], 'The period is proportional to the square root of the mass.', { m: 400 }],
    [2, 'The mass is pulled down twice as far before it is let go. What happens to the period?', 'It stays the same', ['It doubles', 'It halves', 'It becomes four times bigger'], 'The mass travels further, but it also moves faster. The period does not depend on the amplitude.', { A: 4 }],
    [3, `A 0.20 kg mass hangs on a spring with k = ${k} N/m. What is the period?`, `${(2 * Math.PI * Math.sqrt(.2 / k)).toFixed(2)} s`, [`${(2 * Math.PI * Math.sqrt(k / .2)).toFixed(1)} s`, `${(2 * Math.PI * .2 / k).toFixed(3)} s`, `${(Math.sqrt(.2 / k)).toFixed(3)} s`], 'T = 2π√(m ÷ k).', { m: 200 }],
    [4, 'This experiment is done on the Moon with the same mass and spring. How does the period compare?', 'It is the same as on Earth', ['It is longer', 'It is shorter', 'The mass does not oscillate'], 'The period depends on mass and spring constant, not on g. A pendulum would swing more slowly.', {}]
  ]; }
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
