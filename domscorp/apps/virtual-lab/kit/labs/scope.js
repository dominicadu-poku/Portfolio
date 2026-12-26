(function (Kit) {
const { round, slip, art } = Kit;
Kit.add({
  id: 'scope', name: 'Alternating current on a screen', subject: 'Physics', year: 3, code: '3.3.2.CS1', from: 'Physics learner material, SHS 3, Activity 6.3',
  finds: 'Read an oscilloscope and compare peak with r.m.s.', wall: ['#2d3b33', '#1b2520'],
  aim: 'Look at an a.c. voltage on an oscilloscope. Why does the voltmeter show less than the peak?',
  steps: ['Set the peak voltage and the frequency.', 'Read the trace and the voltmeter.', 'Plot the voltmeter reading against the peak.'],
  words: [[/oscilloscope|\bcro\b/, 10], [/\br\.?m\.?s\b|root mean square/, 9], [/peak (voltage|value|current)/, 8], [/alternating (current|voltage)|\ba\.?c\.? (voltage|current|supply)/, 7]],
  set: { f: { label: 'Frequency', of: { 50: '50 Hz', 100: '100 Hz', 200: '200 Hz' }, start: '50' }, P: { label: 'Peak voltage', min: 1, max: 10, step: 1, unit: ' V', start: 6 } }, hold: ['f'],
  tip: 'Each square is 5 V high and 5 ms wide.',
  model: v => ({ r: v.P / Math.SQRT2 }), read: (v, m) => ({ P: v.P, T: round(1000 / v.f, 0), r: round(m.r + slip(.06), 2) }), cols: [['P', 'Peak, V'], ['T', 'One cycle, ms'], ['r', 'Voltmeter (r.m.s.), V', 2]],
  x: { k: 'P', label: 'Peak voltage, V', name: 'peak voltage', max: 10, step: 2 }, y: { k: 'r', label: 'Voltmeter (r.m.s.), V', max: 8, step: 2 },
  sweep: () => [1, 3, 5, 7, 9, 10].map(P => ({ P })),
  found: f => `Gradient = <strong>${f.m.toFixed(3)}</strong>, which is about 1 ÷ √2. The r.m.s. value is the steady d.c. voltage that would give the same heating.`,
  ask: { title: 'Find the peak of the mains', q: 'The mains in Ghana is <strong>230 V</strong> r.m.s. Use your gradient to find its peak voltage.', unit: 'V', tol: .02, right: f => 230 / f.m, well: () => 'The insulation of a cable must stand the peak, about 325 V.', work: f => `<p>Peak = 230 ÷ ${f.m.toFixed(3)} = <strong>${(230 / f.m).toFixed(0)} V</strong></p>`, slips: [[f => 230 * f.m, 'The peak is larger than the r.m.s. value. Divide by the gradient.']] },
  exact: () => 325.3,
  limits: 'The wave is a perfect sine curve. Never connect an oscilloscope or any home-made circuit to the mains.',
  scene: (v, m) => {
    const X = 40, Y = 50, W = 360, H = 288, cy = Y + H / 2, k = 9.6; let s = art.bench + `<rect x="24" y="34" width="552" height="350" rx="12" fill="#c3ccd2"/><rect x="${X}" y="${Y}" width="${W}" height="${H}" rx="8" fill="#08130d"/>`; for (let i = 1; i < 8; i++) s += `<path d="M${X + i * 45} ${Y}v${H}" stroke="#2f6b48" stroke-width="${i === 4 ? 2 : 1}"/>`; for (let i = 1; i < 6; i++) s += `<path d="M${X} ${Y + i * 48}h${W}" stroke="#2f6b48" stroke-width="${i === 3 ? 2 : 1}"/>`;
    let p = ''; for (let i = 0; i <= 180; i++) p += `${i ? 'L' : 'M'}${X + i * 2} ${(cy - v.P * k * Math.sin(2 * Math.PI * v.f * i * 2 / 45 * .005)).toFixed(1)}`; s += `<path d="${p}" fill="none" stroke="#6dff9a" stroke-width="4"/><path d="M${X} ${cy - v.P * k / Math.SQRT2}h${W}" stroke="#ffe27a" stroke-width="2" stroke-dasharray="7 6"/>`;
    return s + art.text(X + W - 8, cy - v.P * k / Math.SQRT2 - 6, 'r.m.s.', 14, 'end', '#ffe27a') + `<rect x="424" y="70" width="136" height="50" rx="6" fill="#15201b"/><text x="492" y="105" text-anchor="middle" font-size="26" font-weight="800" fill="#8dffb0">${m.r.toFixed(2)} V</text>` + art.text(492, 142, 'Voltmeter', 15, 'middle', '#1d2529') + [[450, 200, '5 V/square'], [450, 280, '5 ms/square']].map(([x, y, t]) => `<circle cx="${x}" cy="${y}" r="22" fill="#59646b"/><path d="M${x} ${y}l9-17" stroke="#fff" stroke-width="4"/>` + art.text(x + 30, y + 6, t, 14, 'start', '#1d2529')).join('') + art.text(220, 366, `${v.f} Hz, peak ${v.P} V`, 17, 'middle', '#1d2529');
  },
  quiz: () => [
    [1, 'What is alternating current?', 'Current that keeps changing direction', ['Current that flows one way only', 'Current that is always zero', 'Current from a torch battery'], 'The mains changes direction 100 times each second.', {}],
    [2, 'What is the peak of a 12 V r.m.s. supply?', '17 V', ['8.5 V', '12 V', '24 V'], '12 × √2 = 17 V.', {}],
    [2, 'One cycle takes 20 ms. What is the frequency?', '50 Hz', ['20 Hz', '500 Hz', '5 Hz'], '1 ÷ 0.020 s = 50 Hz.', { f: '50' }],
    [3, 'Why is a.c. used to send power round the country?', 'Transformers can change its voltage easily', ['It is safer to touch', 'It never loses energy', 'It moves faster than d.c.'], 'High voltage means less current and less heat lost in the cables.', {}],
    [4, 'A heater takes 10 A r.m.s. from 230 V r.m.s. What is its average power?', '2300 W', ['4600 W', '1626 W', '3253 W'], 'With r.m.s. values, power = V × I.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
