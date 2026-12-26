(function (Kit) {
const { round, slip, art } = Kit;
Kit.add({
  id: 'rms', name: 'Same heat from a.c. and d.c.', subject: 'Physics', year: 3, code: '3.3.2.CS1', from: 'Physics learner material, SHS 3, alternating current (the activity is our own)',
  finds: 'Match two lamps to find what r.m.s. means.', wall: ['#4d2f4f', '#2e1a30'],
  aim: 'One lamp runs on a.c. and its twin on d.c. Which d.c. voltage gives the same brightness?',
  steps: ['Set the peak of the a.c. supply.', 'Turn up the d.c. until the lamps match.', 'Plot the d.c. voltage against the peak.'],
  words: [[/\br\.?m\.?s\b|root mean square/, 10], [/same (heat|heating|brightness|power).*(a\.?c|d\.?c)|heating effect/, 11], [/effective (voltage|current|value)/, 9]],
  set: { w: { label: 'Shape of the wave', of: { sine: 'Sine wave', square: 'Square wave', tri: 'Triangle wave' }, start: 'sine' }, p: { label: 'Peak voltage', min: 2, max: 20, step: 1, unit: ' V', start: 12 } }, hold: ['w'], button: 'Match the lamps', time: 1200,
  tip: 'The eye judges the match. A light meter makes it more exact.',
  model: v => ({ V: v.p * { sine: Math.SQRT1_2, square: 1, tri: 1 / Math.sqrt(3) }[v.w] }), read: (v, m) => ({ p: v.p, V: round(m.V * (1 + slip(.012)), 2) }), cols: [['p', 'Peak, V'], ['V', 'Matching d.c., V', 2]],
  x: { k: 'p', label: 'Peak, V', name: 'peak', max: 22, step: 4 }, y: { k: 'V', label: 'Matching d.c., V', least: 12 }, sweep: () => [2, 6, 10, 14, 18, 20].map(p => ({ p })),
  found: (f, v) => `Gradient = <strong>${f.m.toFixed(3)}</strong>. For this wave the r.m.s. value is ${f.m.toFixed(2)} of the peak.${v.w === 'sine' ? ' This is 1/√2.' : ''}`,
  ask: { title: 'Work out the power', q: v => `A 10 Ω heater runs on this wave with a peak of <strong>20 V</strong>. What average power does it give?`, unit: 'W', tol: .06, right: f => (20 * f.m) ** 2 / 10, well: () => 'The voltage on a socket in Ghana, 230 V, is an r.m.s. value. Its peak is 325 V.', work: f => `<p>r.m.s. = ${f.m.toFixed(3)} × 20 = ${(20 * f.m).toFixed(1)} V</p><p>P = V² ÷ R = ${(20 * f.m).toFixed(1)}² ÷ 10 = <strong>${((20 * f.m) ** 2 / 10).toFixed(1)} W</strong></p>`, slips: [[(f, v) => v.w === 'square' ? 80 : 40, 'That uses the peak. Use the r.m.s. value.']] },
  exact: v => ({ sine: 20, square: 40, tri: 13.33 })[v.w],
  limits: 'The lamps are the same, and their resistance stays the same. A real filament gets a higher resistance as it gets hotter.',
  scene: (v, m, u, last) => { const t = last ? 1 : u, f = q => v.w === 'sine' ? Math.sin(2 * Math.PI * q) : v.w === 'square' ? (q % 1 < .5 ? 1 : -1) : q % 1 < .25 ? 4 * (q % 1) : q % 1 < .75 ? 2 - 4 * (q % 1) : 4 * (q % 1) - 4, k = 3.6; let a = ''; for (let i = 0; i <= 200; i++) a += `${i ? 'L' : 'M'}${40 + i * 1.2} ${120 - k * v.p * f(i / 80)}`; const lamp = (x, b, n) => `<circle cx="${x}" cy="280" r="${44 + 26 * b}" fill="#ffd34d" fill-opacity="${.4 * b}"/><circle cx="${x}" cy="280" r="34" fill="#ffe9a0" fill-opacity="${.15 + .85 * b}" stroke="#fff" stroke-width="3"/><path d="M${x - 12} 312h24v26h-24z" fill="#8a9097"/>` + art.text(x, 368, n, 17, 'middle'); const B = (m.V / 20) ** .8; return art.bench + '<rect x="30" y="36" width="260" height="168" rx="10" fill="#0d1520"/><rect x="320" y="36" width="250" height="168" rx="10" fill="#0d1520"/>' + `<path d="M40 120h240M330 120h230" stroke="#fff" stroke-opacity=".3"/><path d="${a}" fill="none" stroke="#7de8ff" stroke-width="3"/><path d="M40 ${120 - k * v.p}h240" stroke="#ffd34d" stroke-dasharray="5 5"/><path d="M330 ${120 - k * m.V * t}h230" stroke="#ff8fb8" stroke-width="4"/>` + art.text(284, 60, `Peak ${v.p} V`, 15, 'end', '#ffd34d') + art.text(560, 60, `${(last ? last.V : m.V * t).toFixed(2)} V d.c.`, 17, 'end', '#ff8fb8') + lamp(160, B, 'On a.c.') + lamp(445, (m.V * t / 20) ** .8, 'On d.c.') + art.text(302, 286, last ? 'Match' : '', 20, 'middle', '#a5efc0'); },
  quiz: () => [
    [1, 'What does the r.m.s. value of an a.c. voltage tell you?', 'The d.c. voltage that gives the same heating', ['Its largest value', 'Its average over a cycle', 'Its frequency'], 'The plain average over a cycle is zero.', {}],
    [2, 'The peak of a sine wave is 14.1 V. What is its r.m.s. value?', '10 V', ['14.1 V', '20 V', '7.07 V'], '14.1 ÷ √2', { p: 14 }],
    [2, 'The mains is 230 V r.m.s. What is its peak?', '325 V', ['163 V', '230 V', '460 V'], '230 × √2', {}],
    [3, 'A sine wave has a peak current of 2 A in a 5 Ω resistor. What average power is given?', '10 W', ['20 W', '5 W', '40 W'], '(2 ÷ √2)² × 5', {}],
    [4, 'Why must an insulator on a 230 V cable stand more than 230 V?', 'The voltage reaches 325 V in each half cycle', ['The cable stores voltage', 'Heat adds volts', '230 V is only a name'], 'The peak is what can break the insulation.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
