(function (Kit) {
const { round, slip, art } = Kit;
const PAD = { floor: ['Concrete floor', 2], card: ['Folded cardboard', 10], foam: ['Foam', 40], pillow: ['Soft pillow', 120] };
Kit.add({
  id: 'eggdrop', name: 'Save the egg', subject: 'Physics', year: 3, code: '3.1.3.CS1', from: 'Physics learner material, SHS 3, Activity 9.15',
  finds: 'Drop an egg on soft and hard things and measure the force.', wall: ['#3a4a6b', '#222d44'],
  aim: 'Drop an egg on different landings. Why does a soft landing save it?',
  steps: ['Choose the landing.', 'Drop the egg from different heights.', 'Compare the momentum lost with the force.'],
  words: [[/egg/, 10], [/impulse/, 9], [/(crumple|airbag|helmet|seat ?belt|cushion)/, 9], [/(landing|stopping) (time|force)|force.*(impact|collision|landing)/, 7]],
  set: { s: { label: 'Landing', of: Object.fromEntries(Object.entries(PAD).map(([k, x]) => [k, x[0]])), start: 'foam' }, h: { label: 'Height', min: 10, max: 200, step: 10, unit: ' cm', start: 80 } }, hold: ['s'], button: 'Drop the egg', time: 900,
  tip: 'The egg has a mass of 60 g. Its shell breaks at a force of about 25 N.',
  model: v => { const V = Math.sqrt(19.6 * v.h / 100), p = .06 * V, F = p / (PAD[v.s][1] / 1000) + .588; return { V, p, F, ok: F < 25 }; }, read: (v, m) => ({ h: v.h, p: round(1000 * m.p, 0), F: +(m.F * (1 + slip(.02))).toPrecision(3), s: m.ok ? 'Safe' : 'Broken' }), cols: [['h', 'Height, cm'], ['p', 'Momentum lost, mN s'], ['F', 'Average force, N'], ['s', 'Egg']],
  x: { k: 'p', label: 'Momentum lost, mN s', name: 'height', max: 400, step: 80 }, y: { k: 'F', label: 'Average force, N', least: 5 }, sweep: () => [10, 30, 60, 100, 150, 200].map(h => ({ h })),
  found: f => `Gradient = <strong>${f.m.toPrecision(3)} N per mN s</strong>. For one landing, the force is proportional to the momentum that must be lost.`,
  ask: { title: 'How long did the landing take?', q: 'Force = momentum ÷ time, so time = 1 ÷ gradient. What is the <strong>stopping time</strong>, in milliseconds?', unit: 'ms', tol: .05, right: f => 1 / f.m, well: w => w < 5 ? 'It is over almost at once, so the force is huge.' : 'A longer stopping time means a smaller force for the same momentum.', work: f => `<p>1 ÷ ${f.m.toPrecision(3)} = <strong>${(1 / f.m).toPrecision(3)} ms</strong></p>` },
  exact: v => PAD[v.s][1],
  limits: 'The stopping time is the same from every height, and the force is an average. The strongest moment of a real landing is about twice the average.',
  scene: (v, m, u, last) => { const T = { floor: [398, 14, '#9aa1a6'], card: [376, 36, '#c98a4a'], foam: [352, 60, '#ffd34d'], pillow: [340, 72, '#f1f4f6'] }[v.s], top = 396 - 14 - v.h * 1.55 - (396 - T[0]), t = last ? 1 : u, dip = t >= .98 ? { floor: 0, card: 8, foam: 20, pillow: 30 }[v.s] : 0, y = Math.max(20, top) + (T[0] - 22 - Math.max(20, top)) * t * t + dip; const X = 220; return art.bench + `<path d="M${X - 95} ${T[0]}${dip ? `h60q35 ${dip * 1.6} 70 0h60` : 'h190'}v${412 - T[0]}h-190z" fill="${T[2]}" stroke="#fff" stroke-opacity=".5"/>` + (last && !m.ok ? `<ellipse cx="${X}" cy="${T[0] - 3 + dip}" rx="46" ry="9" fill="#fff" fill-opacity=".85"/><ellipse cx="${X}" cy="${T[0] - 7 + dip}" rx="16" ry="8" fill="#ffb51e"/><path d="M${X - 44} ${T[0] - 6 + dip}l10-16 8 8 8-10 6 18z" fill="#f0d3b0"/>` : `<ellipse cx="${X}" cy="${y}" rx="17" ry="22" fill="#f0d3b0" stroke="#fff"/>`) + `<path d="M90 ${Math.max(20, top)}V${T[0]}M80 ${Math.max(20, top)}h20M80 ${T[0]}h20" stroke="#fff" stroke-width="2"/>` + art.text(74, (Math.max(20, top) + T[0]) / 2, `${v.h} cm`, 16, 'end') + art.screen(400, 60, 160, last ? last.F + ' N' : '?', 'Average force') + art.text(400, 180, last ? m.ok ? 'The egg is safe' : 'The egg broke' : '', 21, 'start', m.ok ? '#a5efc0' : '#ffb3a0') + art.text(400, 220, PAD[v.s][0], 18) + art.text(400, 246, `Lands at ${m.V.toFixed(1)} m/s`, 16); },
  quiz: () => [
    [1, 'How do you work out an impulse?', 'Force × time', ['Force × distance', 'Mass × height', 'Force ÷ time'], 'It equals the change of momentum.', {}],
    [2, 'A 60 g egg lands at 5 m/s and stops. How much momentum does it lose?', '0.30 kg m/s', ['300 kg m/s', '12 kg m/s', '0.012 kg m/s'], '0.060 × 5', {}],
    [2, 'Why do you bend your knees when you land from a jump?', 'To stop in a longer time with a smaller force', ['To lose less momentum', 'To become lighter', 'To land faster'], 'The momentum lost is the same either way.', { s: 'pillow' }],
    [3, 'A 1000 kg car stops from 20 m/s in 0.10 s. What is the average force?', '200 000 N', ['2000 N', '20 000 N', '200 N'], '20 000 ÷ 0.10', {}],
    [4, 'Two eggs land at the same speed. One bounces and the other just stops, in the same time. Which feels the larger force?', 'The one that bounces', ['The one that stops', 'Both the same', 'Neither'], 'Its momentum changes by more, because its direction reverses.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
