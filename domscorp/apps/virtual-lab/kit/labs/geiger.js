(function (Kit) {
const { round, slip, art } = Kit;
Kit.add({
  id: 'geiger', name: 'Step back from the source', subject: 'Physics', year: 1, code: '1.4.2.CS1', from: 'Physics learner material, SHS 1, radioactivity (the activity is our own)',
  finds: 'Measure how gamma rays weaken with distance.', wall: ['#53501a', '#32300d'],
  aim: 'Move a Geiger counter away from a gamma source. If you double the distance, how much safer are you?',
  steps: ['Measure close to the source.', 'Move the counter away.', 'Plot the count against 1/distance².'],
  words: [[/inverse square/, 10], [/geiger/, 9], [/gamma.*distance|distance.*(source|radiation)/, 9], [/radiation (safety|protect)/, 8], [/background (count|radiation)/, 7]],
  set: { d: { label: 'Distance', min: 10, max: 100, step: 5, unit: ' cm', start: 20 } }, button: 'Count for one minute', time: 1000,
  tip: 'The background, 20 counts per minute, has already been taken away.',
  model: v => ({ n: 360000 / v.d ** 2 }), read: (v, m) => ({ d: v.d, q: round(1e4 / v.d ** 2, 2), n: Math.max(0, Math.round(m.n + slip(2.2 * Math.sqrt(m.n)))) }), cols: [['d', 'Distance, cm'], ['q', '1/distance², 1/m²', 2], ['n', 'Counts per minute']],
  x: { k: 'q', label: '1/distance², 1/m²', name: 'distance', least: 10 }, y: { k: 'n', label: 'Counts per minute', least: 400 }, sweep: () => [10, 12, 15, 20, 25, 30, 40, 60, 100].map(d => ({ d })),
  found: f => `The graph is a straight line through zero with gradient <strong>${f.m.toFixed(1)}</strong>. The count follows an inverse square law.`,
  ask: { title: 'Predict a count', q: 'What count per minute do you expect at <strong>50 cm</strong>?', unit: 'counts per minute', tol: .06, right: f => 4 * f.m, well: () => 'At twice the distance the count is a quarter. Distance is the easiest protection.', work: f => `<p>1/distance² = 1 ÷ 0.50² = 4.0</p><p>Count = ${f.m.toFixed(1)} × 4.0 = <strong>${(4 * f.m).toFixed(0)}</strong> per minute</p>`, slips: [[f => 2 * f.m, 'Square the distance first.']] },
  exact: () => 144,
  limits: 'The source is a point and air absorbs nothing. This works for gamma rays. Alpha and beta particles are stopped by air, so they fall off faster.',
  scene: (v, m, u, last) => {
    const x = 90 + v.d * 4.2, t = last ? 1 : u; let s = art.bench + '<path d="M40 330h540v14H40z" fill="#a5672f"/>' + art.rule(90, 346, 100, 4.2, false, 1, 14) + '<rect x="50" y="250" width="44" height="80" rx="6" fill="#6f7a80"/><circle cx="92" cy="290" r="8" fill="#ffe27a"/>';
    for (let i = 0; i < 9; i++) { const a = (i - 4) * .16, k = ((u * 5 + i * .37) % 1), L = 60 + k * 330; if (t) s += `<path d="M${96 + L * Math.cos(a)} ${290 + L * Math.sin(a)}l${16 * Math.cos(a)} ${16 * Math.sin(a)}" stroke="#ffe27a" stroke-width="3" stroke-opacity="${(1 - k * .7).toFixed(2)}"/>`; }
    return s + `<rect x="${x}" y="270" width="${Math.min(80, 590 - x)}" height="40" rx="8" fill="#c3ccd2"/><path d="M${x} 270v40" stroke="#fff" stroke-width="5"/><path d="M${x + 40} 270Q${x + 40} 190 300 150" fill="none" stroke="#1d2529" stroke-width="5"/>` + art.screen(210, 60, 180, last ? last.n : t ? '. . .' : '0', 'Counts in one minute') + art.text(430, 90, `${v.d} cm`, 24) + art.text(72, 236, 'Source', 16, 'middle');
  },
  quiz: () => [
    [1, 'What does a Geiger counter detect?', 'Ionising radiation', ['Sound', 'Heat only', 'Magnetic fields'], 'The radiation ionises gas in the tube.', {}],
    [2, 'The distance from a gamma source is doubled. What happens to the count?', 'It falls to a quarter', ['It falls to a half', 'It stays the same', 'It falls to an eighth'], 'The rays spread over four times the area.', { d: 40 }],
    [2, 'Why is the background count measured first?', 'To take it away from every reading', ['To warm up the counter', 'To charge the source', 'To make the source safe'], 'Rocks, air and space give some radiation all the time.', {}],
    [3, 'A count is 900 at 10 cm. What is it at 30 cm?', '100', ['300', '30', '450'], 'Three times the distance gives one ninth.', { d: 30 }],
    [4, 'Why do two counts at the same distance differ a little?', 'Decay is random', ['The source moves', 'The counter is broken', 'The half-life changes'], 'A count of N usually varies by about √N.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
