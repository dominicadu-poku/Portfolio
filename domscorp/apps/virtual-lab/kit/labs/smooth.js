(function (Kit) {
const { round, slip, art } = Kit;
Kit.add({
  id: 'smooth', name: 'Smooth out the ripple', subject: 'Physics', year: 3, code: '3.3.4.CS1', from: 'Physics learner material, SHS 3, Activity 10.2',
  finds: 'Choose a capacitor that gives steady d.c.', wall: ['#2a3a5a', '#172238'],
  aim: 'A rectifier gives bumpy d.c., and a radio hums. Which capacitor makes it smooth?',
  steps: ['Choose the current that the radio takes.', 'Change the capacitor.', 'Plot the ripple against 1/C.'],
  words: [[/ripple|smooth(ing)?/, 11], [/reservoir capacitor|filter capacitor/, 11], [/\bhum(s|ming)?\b|steady d\.?c/, 8], [/power supply|adapt(o|e)r/, 6]],
  set: { I: { label: 'Current of the radio', of: { 50: '50 mA', 100: '100 mA', 200: '200 mA' }, start: '100' }, C: { label: 'Capacitor', min: 500, max: 5000, step: 500, unit: ' μF', start: 1000 } }, hold: ['I'], button: 'Look at the output', time: 1000,
  tip: 'The full-wave rectifier gives 100 bumps each second, with a peak of 12 V.',
  model: v => ({ r: v.I * 1000 / (100 * v.C) }), read: (v, m) => ({ C: v.C, q: round(1000 / v.C, 3), r: +(m.r * (1 + slip(.02))).toPrecision(3) }), cols: [['C', 'Capacitor, μF'], ['q', '1000/C, 1/μF', 3], ['r', 'Ripple, V']],
  x: { k: 'q', label: '1000/C, 1/μF', name: 'capacitor', max: 2.2, step: .4, dp: 1 }, y: { k: 'r', label: 'Ripple, V', least: 1, dp: 1 }, sweep: () => [500, 1000, 1500, 2000, 3000, 5000].map(C => ({ C })),
  found: () => 'The ripple is proportional to <strong>1/C</strong>. A larger capacitor empties less between two bumps.',
  ask: { title: 'Choose a capacitor', q: 'What capacitor gives a ripple of <strong>0.25 V</strong> with this radio?', unit: 'μF', tol: .06, right: f => 1000 * f.m / .25, well: () => 'Choose the next larger one in the shop.', work: f => `<p>1000/C = 0.25 ÷ ${f.m.toFixed(3)} = ${(.25 / f.m).toFixed(3)}</p><p>C = <strong>${(1000 * f.m / .25).toFixed(0)} μF</strong></p>` },
  exact: v => 40 * v.I,
  limits: 'The formula ripple = I ÷ (2fC) is used. It is good when the ripple is much smaller than the peak.',
  scene: (v, m, u, last) => { const t = last ? 1 : u, X = 50, W = 500, Y = 300, k = 17, n = 5; let a = '', b = ''; for (let i = 0; i <= 250; i++) { const q = i / 250 * n, s = 12 * Math.abs(Math.sin(Math.PI * q)); a += `${i ? 'L' : 'M'}${X + W * i / 250} ${Y - k * s}`; if (i / 250 <= t) { const ph = ((q - .5) % 1 + 1) % 1, z = q < .5 ? s : Math.max(s, 12 - m.r * ph); b += `${i ? 'L' : 'M'}${X + W * i / 250} ${Y - k * z}`; } } return art.bench.slice(0, 0) + `<rect x="36" y="76" width="528" height="240" rx="12" fill="#0d1520" stroke="#6b7a90" stroke-width="3"/><path d="M50 300h500" stroke="#fff" stroke-opacity=".4"/><path d="${a}" fill="none" stroke="#7de8ff" stroke-opacity=".5" stroke-width="2.5" stroke-dasharray="6 5"/>` + (b ? `<path d="${b}" fill="none" stroke="#ffd34d" stroke-width="4"/>` : '') + art.text(36, 40, `${v.C} μF, ${v.I} mA`, 22) + art.text(36, 66, 'Dashed: without the capacitor. Yellow: with it.', 15) + `<rect x="60" y="340" width="${34 + v.C / 90}" height="54" rx="8" fill="#2b4fa0" stroke="#fff" stroke-width="2"/><path d="M70 340v54" stroke="#cfd8ef" stroke-width="5"/>` + art.text(60, 420, 'Capacitor', 15) + art.screen(400, 336, 150, last ? last.r + ' V' : '?', 'Ripple') + art.text(176, 372, last ? m.r > 1 ? 'The radio hums loudly' : m.r > .3 ? 'The radio hums a little' : 'The radio is quiet' : '', 17); },
  quiz: () => [
    [1, 'What does a smoothing capacitor do between two bumps?', 'It gives out charge to keep the voltage up', ['It blocks all current', 'It turns d.c. into a.c.', 'It makes the peak higher'], 'It fills again near each peak.', {}],
    [2, 'The capacitor is made twice as large. What happens to the ripple?', 'It halves', ['It doubles', 'It stays the same', 'It vanishes'], 'Ripple is proportional to 1/C.', { C: 2000 }],
    [2, 'The radio is turned up and takes more current. What happens to the ripple?', 'It gets larger', ['It gets smaller', 'It stays the same', 'It reverses'], 'The capacitor empties faster.', { I: '200' }],
    [3, 'Why is a full-wave rectifier easier to smooth than a half-wave one?', 'The capacitor has less time to empty between bumps', ['Its peak is lower', 'It uses fewer diodes', 'It gives a.c.'], 'There are 100 bumps each second in place of 50.', {}],
    [4, 'What must you check before you join an electrolytic capacitor?', 'Its + and − ends and its largest voltage', ['Its colour', 'Its smell', 'Its length'], 'If it is joined the wrong way round it can burst.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
