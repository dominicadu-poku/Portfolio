(function (Kit) {
const { round, slip, art } = Kit;
const wave = v => { const n = 200, src = i => 10 * Math.sin(4 * Math.PI * i / n), out = []; let q = 0; for (let k = 0; k < 2; k++) for (let i = 0; i < n; i++) { const s = src(i), a = v.k === 'none' ? s : v.k === 'half' ? Math.max(0, s - .7) : Math.max(0, Math.abs(s) - 1.4); q = v.k === 'none' ? a : +v.C ? Math.max(a, q * Math.exp(-40 / n / v.C)) : a; if (k) out.push(q); } return out; };
Kit.add({
  id: 'rectifier', name: 'Rectifier', subject: 'Physics', year: 3, code: '3.3.4.CS1', from: 'Physics learner material, SHS 3, Activities 10.1 and 10.2',
  finds: 'Turn a.c. into smooth d.c. with diodes.', wall: ['#1e3f38', '#122723'],
  aim: 'Use diodes and a capacitor to change a.c. into steady d.c. Which circuit is best?',
  steps: ['Choose the circuit.', 'Add a capacitor.', 'Compare the average voltage and the ripple.'],
  words: [[/rectif/, 10], [/(half|full).?wave/, 9], [/bridge.*diode|diode.*bridge/, 9], [/a\.?c\.? (in)?to d\.?c/, 9], [/smoothing|ripple voltage/, 8]],
  set: { k: { label: 'Circuit', of: { none: 'No diode', half: 'Half-wave, 1 diode', full: 'Full-wave, 4 diodes' }, start: 'half' }, C: { label: 'Capacitor', of: { 0: 'None', 100: '100 µF', 1000: '1000 µF' }, start: '0' } }, button: 'Record this circuit', need: 4,
  tip: 'The supply has a peak of 10 V at 50 Hz, and the load is 1 kΩ. The faint line is the supply.',
  model: v => { const w = wave(v), mean = w.reduce((a, b) => a + b, 0) / w.length; return { w, mean: Math.abs(mean) < .01 ? 0 : mean, r: Math.max(...w) - Math.min(...w) }; }, read: (v, m) => ({ k: { none: 'None', half: 'Half-wave', full: 'Full-wave' }[v.k], C: v.k === 'none' ? 'Not used' : +v.C ? v.C + ' µF' : 'None', a: round(m.mean, 1), r: round(m.r, 1) }), cols: [['k', 'Circuit'], ['C', 'Capacitor'], ['a', 'Average, V', 1], ['r', 'Ripple, V', 1]],
  sweep: () => [{ k: 'none', C: '0' }, ...['half', 'full'].flatMap(k => ['0', '100', '1000'].map(C => ({ k, C })))],
  decide: { title: 'Which circuit gives the smoothest d.c.?', q: 'Look for the smallest ripple.', options: ['Full-wave with 1000 µF', 'Half-wave with 1000 µF', 'Full-wave with no capacitor', 'No diode'], right: 0, why: 'The bridge fills the gaps by turning over the negative half, so the capacitor has less time to discharge. The large capacitor then holds the voltage up.' },
  limits: 'Each diode in use drops 0.7 V. With no diode, the capacitor is left out of the circuit. A real supply also has a transformer and a regulator.',
  scene: (v, m) => {
    const X = 40, Y = 60, W = 400, H = 250, cy = Y + H / 2, k = 11; let s = art.bench + `<rect x="${X}" y="${Y}" width="${W}" height="${H}" rx="8" fill="#08130d"/><path d="M${X} ${cy}h${W}" stroke="#3b7a58" stroke-width="2"/>`, p = '', q = ''; for (let i = 0; i < 200; i++) { const x = X + i * W / 200; p += `${i ? 'L' : 'M'}${x} ${(cy - 110 * Math.sin(4 * Math.PI * i / 200)).toFixed(1)}`; q += `${i ? 'L' : 'M'}${x} ${(cy - m.w[i] * k).toFixed(1)}`; }
    s += `<path d="${p}" fill="none" stroke="#8fb8a0" stroke-opacity=".5" stroke-width="2"/><path d="${q}" fill="none" stroke="#6dff9a" stroke-width="4"/>`; const n = { none: 0, half: 1, full: 4 }[v.k]; for (let i = 0; i < n; i++) { const x = 470 + (i % 2) * 56, y = 250 + Math.floor(i / 2) * 46; s += `<path d="M${x - 8} ${y}h52" stroke="#fff" stroke-width="3"/><path d="M${x + 4} ${y - 13}v26l24-13z" fill="#e8893c"/><path d="M${x + 30} ${y - 13}v26" stroke="#fff" stroke-width="4"/>`; }
    if (v.k !== 'none' && +v.C) s += `<path d="M500 356v36M514 356v36M480 374h20M514 374h20" stroke="#7fc0ff" stroke-width="5"/>` + art.text(545, 380, '', 14); return s + art.screen(455, 56, 130, m.mean.toFixed(1) + ' V', 'Average') + art.screen(455, 146, 130, m.r.toFixed(1) + ' V', 'Ripple') + art.text(X, 44, 'Voltage across the load', 17) + art.text(X, 340, `${{ none: 'No diode', half: 'Half-wave', full: 'Full-wave bridge' }[v.k]}${v.k !== 'none' && +v.C ? `, ${v.C} µF` : ''}`, 18);
  },
  quiz: () => [
    [1, 'What does a rectifier do?', 'Changes a.c. to d.c.', ['Changes d.c. to a.c.', 'Raises the voltage', 'Stores energy'], 'Diodes let current through one way only.', {}],
    [2, 'How many diodes are in a bridge rectifier?', '4', ['1', '2', '6'], 'Two conduct in each half of the cycle.', { k: 'full' }],
    [2, 'What does the capacitor do in a rectifier circuit?', 'It smooths the output', ['It blocks the diodes', 'It raises the frequency', 'It changes a.c. to d.c. by itself'], 'It charges at each peak and discharges between peaks.', { k: 'full', C: '1000' }],
    [3, 'The supply is 50 Hz. What is the frequency of the ripple after full-wave rectification?', '100 Hz', ['50 Hz', '25 Hz', '200 Hz'], 'There are two peaks in each cycle.', { k: 'full', C: '100' }],
    [4, 'The load takes more current. What happens to the ripple?', 'It gets larger', ['It gets smaller', 'It stays the same', 'It disappears'], 'The capacitor discharges further between peaks.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
