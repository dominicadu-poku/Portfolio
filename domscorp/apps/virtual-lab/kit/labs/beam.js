(function (Kit) {
const { round, slip, art } = Kit;
const rad = v => .3372 * Math.sqrt(v.V) / v.B;
Kit.add({
  id: 'beam', name: 'Electron beam in a magnetic field', subject: 'Physics', year: 2, code: '2.3.2.CS3', from: 'Physics learner material, SHS 2, Activity 6.17',
  finds: 'Bend an electron beam into a circle.', wall: ['#1a2138', '#111628'],
  aim: 'Send electrons across a magnetic field. How does the field bend their path?',
  steps: ['Choose the magnetic field.', 'Set the voltage of the electron gun.', 'Plot radius² against voltage to find e/m.'],
  words: [[/electron beam|cathode ray/, 9], [/charged particle/, 7], [/charge.to.mass|\be\/m\b|specific charge/, 9], [/lorentz/, 8], [/electrons?.*magnet(ic)? field|magnet(ic)? field.*electrons?/, 9], [/mass spectromet|cyclotron|\baurora\b/, 6]],
  set: { B: { label: 'Magnetic field', of: { 0.8: '0.8 mT', 1: '1.0 mT', 1.5: '1.5 mT' }, start: '1' }, V: { label: 'Gun voltage', min: 100, max: 400, step: 25, unit: ' V', start: 200 } }, hold: ['B'],
  tip: 'The tube holds a little gas that glows where the electrons pass. The field points into the picture.',
  model: v => ({ r: rad(v) }), read: (v, m) => { const r = round(m.r + slip(.08), 2); return { V: v.V, r, r2: round(r * r, 2) }; }, cols: [['V', 'Voltage, V'], ['r', 'Radius, cm', 2], ['r2', 'Radius², cm²', 2]],
  x: { k: 'V', label: 'Gun voltage, V', name: 'voltage', max: 400, step: 100 }, y: { k: 'r2', label: 'Radius², cm²', least: 20 },
  sweep: () => [100, 150, 200, 250, 300, 350, 400].map(V => ({ V })),
  found: f => `Gradient = <strong>${f.m.toFixed(4)} cm²/V</strong>. Faster electrons move in larger circles.`,
  ask: { title: 'Find e/m for the electron', q: v => `e/m = 2 ÷ (gradient × B²). With the gradient in cm²/V and B in mT, this works out as e/m = 0.2 ÷ (gradient × ${+v.B}²), in units of 10¹¹ C/kg. What do you get?`, unit: '× 10¹¹ C/kg', tol: .03, right: (f, v) => .2 / (f.m * v.B ** 2), well: () => 'The accepted value is 1.76 × 10¹¹ C/kg.', work: (f, v) => `<p>0.2 ÷ (${f.m.toFixed(4)} × ${(v.B ** 2).toFixed(2)}) = <strong>${(.2 / (f.m * v.B ** 2)).toFixed(2)}</strong> × 10¹¹ C/kg</p>` },
  exact: () => 1.759, close: .12,
  limits: 'The Earth\'s magnetic field and the slowing of the electrons by the gas are left out.',
  scene: (v, m) => {
    const k = 17, X = 260, Y = 212, r = m.r * k, x0 = X, y0 = Y + 130; let s = art.bench + `<circle cx="${X}" cy="${Y}" r="188" fill="#0a0e1c" stroke="#8fa3c0" stroke-width="5"/>`; for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) if (i * i + j * j < 13) { const x = X + i * 46, y = Y + j * 46; s += `<path d="M${x - 5} ${y - 5}l10 10M${x + 5} ${y - 5}l-10 10" stroke="#6f86b5" stroke-opacity=".5" stroke-width="2"/>`; }
    s += `<circle cx="${x0}" cy="${y0 - r}" r="${r}" fill="none" stroke="#7de8ff" stroke-width="7" stroke-opacity=".3"/><circle cx="${x0}" cy="${y0 - r}" r="${r}" fill="none" stroke="#d6fbff" stroke-width="2.500"/><rect x="${x0 - 14}" y="${y0 - 11}" width="56" height="22" rx="4" fill="#8a9097"/><path d="M${x0 - 14} ${y0 - 5}h-9v10h9z" fill="#e0b14a"/>`;
    s += `<path d="M${x0} ${y0 - r}h${r}" stroke="#ffe27a" stroke-width="2.500"/>` + art.text(x0 + r / 2, y0 - r - 8, m.r.toFixed(1) + ' cm', 15, 'middle', '#ffe27a');
    return s + art.screen(460, 60, 125, v.V + ' V', 'Gun') + art.screen(460, 170, 125, (+v.B).toFixed(1) + ' mT', 'Field');
  },
  quiz: () => [
    [1, 'What path does an electron follow when it enters a magnetic field at right angles?', 'A circle', ['A straight line', 'A zigzag', 'A square'], 'The force is always at right angles to its motion.', {}],
    [2, 'The magnetic field is made stronger. What happens to the circle?', 'It gets smaller', ['It gets larger', 'It stays the same', 'It becomes a straight line'], 'The radius is mv ÷ (qB).', { B: '1.5' }],
    [2, 'Does a steady magnetic field change the speed of the electron?', 'No, only its direction', ['Yes, it speeds up', 'Yes, it slows down', 'It stops the electron'], 'The force does no work, because it is at right angles to the motion.', {}],
    [3, 'What is the force on a charge of 2 µC that moves at 500 m/s at right angles to a 0.1 T field?', '1 × 10⁻⁴ N', ['1 × 10⁻² N', '100 N', '4 × 10⁻⁴ N'], 'F = qvB = 2 × 10⁻⁶ × 500 × 0.1.', {}],
    [4, 'A proton and an electron enter the same field at the same speed. How do their paths differ?', 'The proton turns the other way in a much larger circle', ['They follow the same path', 'The proton turns the same way in a smaller circle', 'The proton is not affected'], 'The proton has the opposite charge and about 1836 times the mass.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
