(function (Kit) {
const { round, slip, art } = Kit;
const SU = { wood: ['Wood on wood', .4], rub: ['Rubber on concrete', .8], ice: ['Steel on ice', .06], paper: ['Cardboard on wood', .3] };
Kit.add({
  id: 'slope', name: 'Slide down a slope', subject: 'Physics', year: 2, code: '2.1.4.CS1', from: 'Physics learner material, SHS 2, friction (the slope activity is our own)',
  finds: 'Tilt a plank and measure how fast a block speeds up.', wall: ['#5b4524', '#392a14'],
  aim: 'Tilt a plank until the block slides. How does the acceleration depend on the slope and the surfaces?',
  steps: ['Choose the surfaces.', 'Tilt the plank more and more.', 'Use the graph to find the friction.'],
  words: [[/inclined plane|\bslopes?\b|\bramp\b/, 5], [/block|plank|rough/, 5], [/slid(e|es|ing) down/, 9], [/kinetic friction|dynamic friction/, 7], [/angle of (repose|friction)/, 9]],
  set: { s: { label: 'Surfaces', of: Object.fromEntries(Object.entries(SU).map(([k, x]) => [k, x[0]])), start: 'wood' }, a: { label: 'Slope', min: 0, max: 60, step: 5, unit: '°', start: 35 } }, hold: ['s'], button: 'Let go', time: 1100,
  tip: 'The graph uses acceleration ÷ cos θ against tan θ, which gives a straight line.',
  model: v => { const r = v.a * Math.PI / 180; return { A: Math.max(0, 9.8 * (Math.sin(r) - SU[v.s][1] * Math.cos(r))) }; }, read: (v, m) => { const A = Math.max(0, round(m.A + (m.A ? slip(.08) : 0), 2)), r = v.a * Math.PI / 180; return { a: v.a, t: round(Math.tan(r), 3), A, q: round(A / Math.cos(r), 2), skip: !A }; }, cols: [['a', 'Slope, °'], ['t', 'tan θ', 3], ['A', 'Acceleration, m/s²', 2], ['q', 'a ÷ cos θ', 2]],
  x: { k: 't', label: 'tan θ', name: 'slope', max: 1.8, step: .2, dp: 1 }, y: { k: 'q', label: 'a ÷ cos θ, m/s²', max: 18, step: 3 }, sweep: () => [10, 25, 40, 45, 50, 55, 60].map(a => ({ a })),
  found: f => `The line meets the axis at tan θ = <strong>${(-f.c / f.m).toFixed(2)}</strong>. Below this slope the block does not speed up.`,
  ask: { title: 'Find the coefficient of friction', q: 'a ÷ cos θ = g tan θ − μg. What is <strong>μ</strong> for your surfaces?', unit: '', tol: .06, abs: .03, right: f => -f.c / f.m, well: () => 'The mass cancels out, so a heavy block and a light block slide alike.', work: f => `<p>When a = 0, tan θ = μ.</p><p>The line crosses there at μ = ${(-f.c).toFixed(2)} ÷ ${f.m.toFixed(2)} = <strong>${(-f.c / f.m).toFixed(2)}</strong></p>` },
  exact: v => SU[v.s][1],
  limits: 'The friction is the same when the block is still and when it slides. Real blocks need a slightly steeper slope to start moving. The coefficients are typical values.',
  scene: (v, m, u, last) => { const t = last ? 1 : u, r = v.a * Math.PI / 180, L = 400, X = 70, Y = 396, s = m.A ? 330 - 270 * t * t : 330; return art.bench + `<path d="M${X} ${Y}h${L}" stroke="#fff" stroke-opacity=".4" stroke-width="2"/><g transform="translate(${X} ${Y}) rotate(${-v.a})"><path d="M0-14h${L}v14H0z" fill="#c98a4a"/><path d="M${s}-62h64v48h-64z" fill="#7de8ff" stroke="#fff" stroke-width="2"/></g>` + art.text(X + 80, Y - 10, v.a ? `${v.a}°` : '', 18) + art.screen(420, 40, 150, last ? last.A.toFixed(2) : t ? '. . .' : '?', 'Acceleration, m/s²') + art.text(30, 40, SU[v.s][0], 20) + (last && !m.A ? art.text(420, 150, 'It does not slide', 18) : ''); },
  quiz: () => [
    [1, 'What force pulls a block down a slope?', 'A part of its weight', ['Friction', 'The normal force', 'Air pressure'], 'This part is mg sin θ.', {}],
    [2, 'A plank gets steeper. What happens to the normal force on a block?', 'It gets smaller', ['It gets larger', 'It stays the same', 'It reverses'], 'N = mg cos θ', { a: 60 }],
    [2, 'What is the acceleration on a smooth 30° slope? (g = 10 m/s²)', '5 m/s²', ['10 m/s²', '8.7 m/s²', '3 m/s²'], 'g sin 30°', { s: 'ice', a: 30 }],
    [3, 'A 2 kg block slides down a 30° slope with a friction of 4 N. What is its acceleration? (g = 10 m/s²)', '3 m/s²', ['5 m/s²', '1 m/s²', '7 m/s²'], '(10 − 4) ÷ 2', { a: 30 }],
    [4, 'A block just stays at rest on a slope. What happens if its mass is doubled?', 'It still just stays at rest', ['It slides down', 'It slides up', 'The slope must be halved'], 'The pull down the slope and the friction both double.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
