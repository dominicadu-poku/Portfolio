(function (Kit) {
const { round, slip, art } = Kit;
const Z = v => { const w = 2 * Math.PI * v.f, X = w * .1 - 1e6 / (w * v.C); return { X, L: w * .1, C: 1e6 / (w * v.C), I: 5000 / Math.hypot(v.R, X) }; }, f0 = v => 1 / (2 * Math.PI * Math.sqrt(.1 * v.C * 1e-6));
Kit.add({
  id: 'rlc', name: 'Tuning a circuit', subject: 'Physics', year: 3, code: '3.3.2.CS2', from: 'Physics learner material, SHS 3, Activity 6.8',
  finds: 'Change the frequency until the current peaks.', wall: ['#4a2f1a', '#2e1c0f'],
  aim: 'Join a resistor, a coil and a capacitor in series. At what frequency is the current largest?',
  steps: ['Choose the capacitor and the resistor.', 'Change the frequency and read the current.', 'Find the peak of the curve.'],
  words: [[/\br-?l-?c\b|\blcr\b/, 10], [/reactance|impedance/, 9], [/resonan(t|ce) (frequency|circuit)|tuning|tuned circuit|tune a radio/, 8], [/power factor|phase (angle|difference)/, 7]],
  set: { C: { label: 'Capacitor', of: { 5: '5 µF', 10: '10 µF', 20: '20 µF' }, start: '10' }, R: { label: 'Resistor', of: { 50: '50 Ω', 100: '100 Ω' }, start: '50' }, f: { label: 'Frequency', min: 40, max: 400, step: 10, unit: ' Hz', start: 80 } }, hold: ['C', 'R'], curve: true, need: 8,
  tip: 'The supply is 5 V r.m.s. at every frequency. The coil is 0.1 H.',
  model: Z, read: (v, m) => ({ f: v.f, L: round(m.L, 0), Cx: round(m.C, 0), A: round(m.I + slip(.8), 0) }), cols: [['f', 'Frequency, Hz'], ['L', 'Coil reactance, Ω'], ['Cx', 'Capacitor reactance, Ω'], ['A', 'Current, mA']],
  x: { k: 'f', label: 'Frequency, Hz', name: 'frequency', max: 400, step: 100 }, y: { k: 'A', label: 'Current, mA', max: 110, step: 20 },
  sweep: () => [40, 60, 80, 100, 110, 120, 140, 160, 180, 200, 220, 230, 250, 300, 350, 400].map(f => ({ f })),
  found: () => 'The current rises to a peak and falls again. At the peak, the coil and the capacitor have equal reactance and cancel out, so only the resistor limits the current.',
  ask: { title: 'Find the resonant frequency', q: v => `Calculate it from f = 1 ÷ (2π√(LC)), with L = 0.1 H and C = ${v.C} µF. It should match the peak of your curve.`, unit: 'Hz', tol: .03, right: (f, v) => f0(v), well: () => 'A radio is tuned in this way, by changing the capacitor.', work: (f, v) => `<p>LC = 0.1 × ${v.C} × 10⁻⁶, and √(LC) = ${(Math.sqrt(.1 * v.C * 1e-6) * 1000).toFixed(3)} × 10⁻³ s</p><p>f = <strong>${f0(v).toFixed(0)} Hz</strong></p>`, slips: [[(f, v) => f0(v) * 2 * Math.PI, 'Divide by 2π as well.']] },
  exact: v => f0(v),
  limits: 'The coil has no resistance of its own here. In a real circuit it adds to the resistor and makes the peak lower.',
  scene: (v, m) => {
    const w = '#160d06', h = x => Math.min(110, x * .28); let s = art.bench + `<path d="M60 330V110H540V330z" fill="none" stroke="${w}" stroke-width="5"/><rect x="100" y="93" width="100" height="34" rx="6" fill="#d9b98a"/>` + art.text(150, 116, v.R + ' Ω', 18, 'middle', w, 800) + '<path d="M250 110h100" stroke="#4a2f1a" stroke-width="9"/><path d="M250 110' + 'a12.5 16 0 0 1 25 0'.repeat(4) + '" fill="none" stroke="#e08a3c" stroke-width="6"/>' + art.text(300, 80, '0.1 H', 17, 'middle') + '<path d="M424 110h14" stroke="#4a2f1a" stroke-width="9"/><path d="M422 84v52M440 84v52" stroke="#fff" stroke-width="6"/>' + art.text(431, 70, v.C + ' µF', 17, 'middle');
    s += `<circle cx="300" cy="330" r="30" fill="#fff"/><path d="M282 330q9-18 18 0t18 0" fill="none" stroke="${w}" stroke-width="4"/>` + art.text(300, 386, `5 V, ${v.f} Hz`, 18, 'middle'); s += `<path d="M330 280v${-h(m.L)}" stroke="#e08a3c" stroke-width="26"/><path d="M400 280v${-h(m.C)}" stroke="#7fb8ff" stroke-width="26"/>` + art.text(330, 298, 'Coil', 14, 'middle') + art.text(400, 298, 'Capacitor', 14, 'middle');
    return s + art.screen(90, 180, 150, m.I.toFixed(0) + ' mA', 'Current') + art.text(448, 220, Math.abs(m.X) < 12 ? 'Balanced' : m.X > 0 ? 'Coil wins' : 'Capacitor', 16) + (Math.abs(m.X) >= 12 && m.X < 0 ? art.text(448, 240, 'wins', 16) : '');
  },
  quiz: () => [
    [1, 'What happens to the reactance of a coil when the frequency rises?', 'It rises', ['It falls', 'It stays the same', 'It becomes zero'], 'Coil reactance = 2πfL.', { f: 400 }],
    [2, 'What happens to the reactance of a capacitor when the frequency rises?', 'It falls', ['It rises', 'It stays the same', 'It doubles'], 'Capacitor reactance = 1 ÷ (2πfC).', { f: 400 }],
    [2, 'What is the impedance at resonance?', 'Equal to the resistance', ['Zero', 'Equal to the coil reactance', 'As large as possible'], 'The two reactances cancel.', { f: 160 }],
    [3, 'A circuit has R = 30 Ω and a total reactance of 40 Ω. What is its impedance?', '50 Ω', ['70 Ω', '10 Ω', '35 Ω'], '√(30² + 40²) = 50.', {}],
    [4, 'The capacitor is made 4 times larger. What happens to the resonant frequency?', 'It halves', ['It doubles', 'It becomes a quarter', 'It stays the same'], 'The frequency is proportional to 1/√C.', { C: '20' }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
