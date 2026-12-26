(function (Kit) {
const { round, slip, art } = Kit;
const K = { air: ['Air', 1, ''], paper: ['Paper', 3.5, '#f4efe0'], glass: ['Glass', 6, '#a9e0da'], plastic: ['Polythene', 2.3, '#e8b7d0'] };
Kit.add({
  id: 'plates', name: 'Parallel plate capacitor', subject: 'Physics', year: 2, code: '2.3.1.CS2', from: 'Physics learner material, SHS 2, Activity 3.14',
  finds: 'Change the plates and see what raises the capacitance.', wall: ['#1f6b62', '#12433d'],
  aim: 'Change the size, the gap and the filling of a capacitor. What makes it store more charge?',
  steps: ['Choose the filling and the gap.', 'Change the area of the plates.', 'Use the graph to find the dielectric constant.'],
  words: [[/capacitance/, 7], [/parallel plate/, 9], [/dielectric|permittivity/, 9], [/capacitor/, 5]],
  set: { k: { label: 'Between the plates', of: Object.fromEntries(Object.entries(K).map(([k, x]) => [k, x[0]])), start: 'air' }, d: { label: 'Gap', of: { 1: '1 mm', 2: '2 mm', 4: '4 mm' }, start: '2' }, A: { label: 'Area of each plate', min: 50, max: 400, step: 25, unit: ' cm²', start: 200 } }, hold: ['k', 'd'],
  tip: 'The meter gives the capacitance in picofarads (pF).',
  model: v => ({ C: .885 * K[v.k][1] * v.A / v.d }), read: (v, m) => ({ A: v.A, d: +v.d, C: round(m.C * (1 + slip(.02)), 0) }), cols: [['A', 'Area, cm²'], ['d', 'Gap, mm'], ['C', 'Capacitance, pF']],
  x: { k: 'A', label: 'Area, cm²', name: 'area', max: 400, step: 100 }, y: { k: 'C', label: 'Capacitance, pF', least: 100 },
  sweep: () => [50, 100, 150, 200, 250, 300, 350, 400].map(A => ({ A })),
  found: f => `Gradient = <strong>${f.m.toFixed(3)} pF/cm²</strong>. Capacitance is proportional to the area of the plates.`,
  ask: { title: 'Find the dielectric constant', q: v => `With air and this gap of ${v.d} mm, the gradient would be ${(.885 / v.d).toFixed(3)} pF/cm². How many times larger is yours? This is the dielectric constant of the filling.`, unit: 'times', tol: .04, right: (f, v) => f.m / (.885 / v.d), well: (w, v) => `The value set for ${K[v.k][0].toLowerCase()} is ${K[v.k][1]}.`, work: (f, v) => `<p>${f.m.toFixed(3)} ÷ ${(.885 / v.d).toFixed(3)} = <strong>${(f.m / (.885 / v.d)).toFixed(2)}</strong></p>` },
  exact: v => K[v.k][1],
  limits: 'The model leaves out the field that bulges at the edges, which matters when the gap is wide. The drawing shows the gap much larger than it is.',
  scene: (v, m) => {
    const w = 90 + v.A * .7, X = 220, y = 190, h = 16 + v.d * 20; let s = art.bench + `<path d="M${X} ${y - 10}V80H470V120M${X} ${y + h + 10}V340H586V145H570" fill="none" stroke="#1d2529" stroke-width="5"/>`;
    if (K[v.k][2]) s += `<rect x="${X - w / 2 + 4}" y="${y}" width="${w - 8}" height="${h}" fill="${K[v.k][2]}"/>`; s += `<rect x="${X - w / 2}" y="${y - 12}" width="${w}" height="12" fill="#d5dade"/><rect x="${X - w / 2}" y="${y + h}" width="${w}" height="12" fill="#d5dade"/>`;
    const n = Math.max(2, Math.min(13, Math.round(Math.sqrt(m.C) / 3))); for (let i = 0; i < n; i++) { const x = X - w / 2 + (i + .5) * w / n; s += art.text(x, y - 18, '+', 20, 'middle', '#ffb0a0') + art.text(x, y + h + 30, '−', 20, 'middle', '#a9d8ff'); }
    return s + art.text(X, y + h / 2 + 6, K[v.k][0], 16, 'middle', K[v.k][2] ? '#1d2529' : '#fff', 800) + art.screen(410, 120, 160, m.C.toFixed(0) + ' pF', 'Capacitance meter') + art.text(40, 50, `Area ${v.A} cm², gap ${v.d} mm`, 18);
  },
  quiz: () => [
    [1, 'What does a capacitor store?', 'Charge and energy', ['Current', 'Heat', 'Sound'], 'It keeps charge on two plates.', {}],
    [2, 'The gap between the plates is halved. What happens to the capacitance?', 'It doubles', ['It halves', 'It stays the same', 'It becomes a quarter'], 'Capacitance is proportional to 1/gap.', { d: '1' }],
    [2, 'What charge is stored by a 100 µF capacitor at 12 V?', '1.2 mC', ['8.3 mC', '1200 C', '0.12 mC'], 'Q = CV = 100 × 10⁻⁶ × 12.', {}],
    [3, 'Two 6 µF capacitors are joined in series. What is the total capacitance?', '3 µF', ['12 µF', '6 µF', '36 µF'], '1/C = 1/6 + 1/6. In parallel it would be 12 µF.', {}],
    [4, 'A charged capacitor is cut off from its battery, and glass is pushed between the plates. What happens to the voltage?', 'It falls', ['It rises', 'It stays the same', 'It reverses'], 'The charge stays the same but the capacitance rises, and V = Q ÷ C.', { k: 'glass' }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
