(function (Kit) {
const { round, slip, art } = Kit;
const CE = { new: ['New dry cell', 1.55, .5], old: ['Old dry cell', 1.4, 3], car: ['Car battery', 12.6, .05], four: ['Four new cells', 6.2, 2] };
Kit.add({
  id: 'internal', name: 'Resistance inside a battery', subject: 'Physics', year: 3, code: '3.3.1.CS1', from: 'Physics learner material, SHS 3, electric circuits (the activity is our own)',
  finds: 'Draw more current and watch the voltage of a cell fall.', wall: ['#4a3a24', '#2e2315'],
  aim: 'A torch gets dim although its old cell still shows 1.4 V. Where does the voltage go?',
  steps: ['Choose the battery.', 'Change the resistor and read both meters.', 'Plot the voltage against the current.'],
  words: [[/internal resistance/, 13], [/\bemf\b|e\.m\.f|electromotive/, 10], [/lost volts|terminal (voltage|p\.?d)/, 11], [/(old|flat|weak) (battery|cell)/, 8]],
  set: { c: { label: 'Battery', of: Object.fromEntries(Object.entries(CE).map(([k, x]) => [k, x[0]])), start: 'old' }, R: { label: 'Resistor', min: 1, max: 20, step: 1, unit: ' Ω', start: 6 } }, hold: ['c'], button: 'Close the switch',
  tip: 'Open the switch quickly after each reading so that the battery stays fresh.',
  model: v => { const [, E, r] = CE[v.c], I = E / (v.R + r); return { I, V: E - I * r }; }, read: (v, m) => ({ R: v.R, I: round(m.I * (1 + slip(.004)), 3), V: round(m.V + slip(.003 * CE[v.c][1] * Math.min(1, CE[v.c][2])), 3) }), cols: [['R', 'Resistor, Ω'], ['I', 'Current, A', 3], ['V', 'Voltage, V', 3]],
  x: { k: 'I', label: 'Current, A', name: 'resistor', least: .5, dp: 1 }, y: { k: 'V', label: 'Voltage, V', least: 2, dp: 1 }, sweep: () => [1, 2, 3, 5, 8, 12, 20].map(R => ({ R })),
  found: f => `The line starts at <strong>${f.c.toFixed(2)} V</strong>, the e.m.f. It falls by <strong>${(-f.m).toPrecision(2)} V for each ampere</strong>. V = E − Ir.`,
  ask: { title: 'Short circuit', q: 'What current would flow if a thick wire joined the two terminals? (This is dangerous with a real battery.)', unit: 'A', tol: .12, right: f => -f.c / f.m, well: w => w > 50 ? 'A current like this melts a spanner. Car batteries must never be shorted.' : 'Only the resistance inside the cell limits this current.', work: f => `<p>I = E ÷ r = ${f.c.toFixed(2)} ÷ ${(-f.m).toPrecision(3)} = <strong>${(-f.c / f.m).toPrecision(3)} A</strong></p>` },
  exact: v => CE[v.c][1] / CE[v.c][2], close: .15,
  limits: 'The internal resistance is the same at every current. The resistance of a real cell rises as it runs down.',
  scene: (v, m, u, last) => { const w = v.c === 'car' ? 130 : v.c === 'four' ? 236 : 44, n = v.c === 'four' ? 4 : 1; let b = ''; if (v.c === 'car') b = '<path d="M225 320h150v80H225z" fill="#2b3a4a" stroke="#fff" stroke-width="2"/><path d="M245 306h22v14h-22zM333 306h22v14h-22z" fill="#c3ccd2"/>'; else for (let i = 0; i < n; i++) b += `<rect x="${300 - n * 32 + i * 64}" y="342" width="56" height="34" rx="4" fill="${v.c === 'old' ? '#8f7a55' : '#d9a531'}" stroke="#1d2529"/><rect x="${356 - n * 32 + i * 64}" y="350" width="8" height="18" fill="#c3ccd2"/>`; return art.bench + `<path d="M${300 - w / 2 - 10} 359H90V150H510V359H${300 + w / 2 + 10}" fill="none" stroke="#c98a4a" stroke-width="6"/>` + b + `<rect x="230" y="130" width="140" height="40" rx="10" fill="#e3c08d" stroke="#1d2529" stroke-width="2"/>` + art.text(300, 157, `${v.R} Ω`, 20, 'middle', '#1d2529') + art.dial(90, 250, 48, Math.min(1, m.I / Math.max(...[1].map(R => CE[v.c][1] / (R + CE[v.c][2])))), (last ? last.I : m.I).toFixed(2) + ' A', 'Current') + `<path d="M${300 - w / 2 - 10} 359V230H250M${300 + w / 2 + 10} 359V230H350" fill="none" stroke="#7de8ff" stroke-width="3"/>` + art.dial(300, 240, 48, Math.min(1, m.V / CE[v.c][1]), (last ? last.V : m.V).toFixed(2) + ' V', '') + art.text(300, 50, `${CE[v.c][0]}: ${(m.I * CE[v.c][2]).toFixed(2)} V is lost inside`, 20, 'middle'); },
  quiz: () => [
    [1, 'What is the e.m.f. of a cell?', 'Its voltage when no current flows', ['The current it can give', 'Its resistance', 'Its voltage when shorted'], 'It is the energy given to each coulomb.', {}],
    [2, 'A 1.5 V cell of 0.5 Ω drives 1 A. What voltage do its terminals show?', '1.0 V', ['1.5 V', '2.0 V', '0.5 V'], '1.5 − 1 × 0.5', { c: 'new' }],
    [2, 'What happens to the terminal voltage when the current grows?', 'It falls', ['It rises', 'It stays the same', 'It reverses'], 'More volts are lost inside the cell.', { R: 1 }],
    [3, 'A 12 V battery of 0.1 Ω feeds a 2.9 Ω lamp. What current flows?', '4.0 A', ['4.1 A', '120 A', '0.25 A'], '12 ÷ (2.9 + 0.1)', {}],
    [4, 'The headlights of a car get dim while the engine starts. Why?', 'The starter draws a huge current, so many volts are lost inside the battery', ['The lights are switched off', 'The battery is empty', 'The engine uses the light'], 'V = E − Ir, and I can be over 100 A.', { c: 'car' }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
