(function (Kit) {
const { round, slip, art } = Kit;
const sol = v => { const V = (v.E / 100 + v.F / 100) / .025; return { a: (v.E - V) * 10, b: (v.F - V) * 10, c: V * 5, V }; };
Kit.add({
  id: 'kirchhoff', name: "Kirchhoff's laws", subject: 'Physics', year: 3, code: '3.3.1.CS3', from: 'Physics learner material, SHS 3, Activity 3.13',
  finds: 'Follow three currents through a two-battery circuit.', wall: ['#3b2f63', '#241d3e'],
  aim: 'Two batteries feed one resistor. How do the three currents add up at the junction?',
  steps: ['Choose battery 2.', 'Change battery 1 and read all three ammeters.', 'Compare I₁ + I₂ with I₃.'],
  words: [[/kirchhoff/, 10], [/junction (rule|law)|loop (rule|law)/, 9], [/two batteries|two.loop/, 7], [/currents?.*junction/, 8]],
  set: { F: { label: 'Battery 2', of: { 3: '3 V', 6: '6 V' }, start: '6' }, E: { label: 'Battery 1', min: 2, max: 12, step: 1, unit: ' V', start: 9 } }, hold: ['F'],
  tip: 'A negative current means that it flows backwards, into the battery.',
  model: sol, read: (v, m) => { const n = () => slip(.4), a = round(m.a + n(), 1), b = round(m.b + n(), 1); return { E: v.E, a, b, s: round(a + b, 1), c: round(m.c + n(), 1) }; }, cols: [['E', 'Battery 1, V'], ['a', 'I₁, mA', 1], ['b', 'I₂, mA', 1], ['s', 'I₁ + I₂, mA', 1], ['c', 'I₃, mA', 1]],
  x: { k: 's', label: 'I₁ + I₂, mA', name: 'battery 1', max: 40, step: 10 }, y: { k: 'c', label: 'I₃, mA', max: 40, step: 10 },
  sweep: () => [2, 4, 6, 8, 10, 12].map(E => ({ E })),
  found: f => `Gradient = <strong>${f.m.toFixed(2)}</strong>, which is about 1. The current into the junction equals the current out.`,
  ask: { title: 'Use the junction rule', q: 'In another circuit, 45 mA flows into a junction and 18 mA flows out along one branch. What flows out along the other branch?', unit: 'mA', tol: .005, right: () => 27, well: () => 'Charge cannot pile up at the junction.', work: () => '<p>In = out, so 45 = 18 + I</p><p>I = <strong>27 mA</strong></p>', slips: [[() => 63, 'The 18 mA leaves the junction, so take it away.']] },
  exact: () => 27,
  limits: 'The batteries have no internal resistance. Ordinary batteries must not be charged, so in a real circuit keep both currents forward.',
  scene: (v, m) => {
    const w = '#0f0d1c', box = (x, y, t) => `<rect x="${x}" y="${y}" width="90" height="32" rx="6" fill="#d9b98a" stroke="${w}" stroke-width="2"/>` + art.text(x + 45, y + 23, t, 16, 'middle', w, 800), arrow = (x, y, I, dx, dy) => { const d = I < 0 ? -1 : 1; if (Math.abs(I) < .05) return ''; return `<path d="M${x - 11 * dx * d - 9 * dy} ${y - 11 * dy * d - 9 * dx}L${x + 11 * dx * d} ${y + 11 * dy * d}L${x - 11 * dx * d + 9 * dy} ${y - 11 * dy * d + 9 * dx}z" fill="#7fe0a8"/>`; }; let s = art.bench + `<path d="M70 120H530V340H70zM300 120V340" fill="none" stroke="${w}" stroke-width="5"/><circle cx="300" cy="120" r="9" fill="#ffe27a"/>`;
    s += box(115, 104, '100 Ω') + box(395, 104, '100 Ω') + `<rect x="284" y="200" width="32" height="84" rx="6" fill="#d9b98a" stroke="${w}" stroke-width="2"/>` + art.text(328, 304, '200 Ω', 16); for (const [x, e] of [[70, v.E], [530, v.F]]) s += `<rect x="${x - 34}" y="200" width="68" height="60" rx="6" fill="#e0b14a"/>` + art.text(x, 237, e + ' V', 20, 'middle', w, 800);
    s += arrow(250, 120, m.a, 1, 0) + arrow(350, 120, -m.b, 1, 0) + arrow(300, 170, m.c, 0, 1); const f = x => (Math.abs(x) < .05 ? 0 : x).toFixed(1).replace('-', '−') + ' mA'; return s + art.screen(95, 36, 130, f(m.a)) + art.screen(375, 36, 130, f(m.b)) + art.screen(130, 200, 130, f(m.c)) + art.text(80, 68, 'I₁', 18, 'end') + art.text(520, 68, 'I₂', 18) + art.text(195, 276, 'I₃', 18, 'middle');
  },
  quiz: () => [
    [1, "What does Kirchhoff's first law say?", 'Current into a junction equals current out', ['Voltage is the same everywhere', 'Resistance is always constant', 'Current is used up in a resistor'], 'It follows from the conservation of charge.', {}],
    [2, 'What does the second law follow from?', 'Conservation of energy', ['Conservation of charge', 'Conservation of mass', 'Newton\'s first law'], 'Round a loop, the e.m.f.s equal the voltage drops.', {}],
    [2, 'A 12 V battery drives current through 2 Ω, 4 Ω and an unknown resistor in series. The current is 1 A. What is the unknown?', '6 Ω', ['12 Ω', '18 Ω', '2 Ω'], '12 V ÷ 1 A = 12 Ω in all, and 12 − 2 − 4 = 6.', {}],
    [3, 'What does a negative answer for a current mean?', 'It flows opposite to the direction you chose', ['The circuit is broken', 'The battery is flat', 'You must start again'], 'The size is still right.', { E: 2, F: '6' }],
    [4, 'A galvanometer of 100 Ω reads full scale at 1 mA. What makes it a 10 V voltmeter?', '9900 Ω in series', ['9900 Ω in parallel', '100 Ω in series', '0.1 Ω in parallel'], '10 V ÷ 0.001 A = 10 000 Ω in all. Take away 100 Ω.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
