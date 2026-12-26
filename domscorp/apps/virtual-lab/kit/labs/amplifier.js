(function (Kit) {
const { round, slip, art } = Kit;
const Vo = v => v.i0 * v.R / 1000;
Kit.add({
  id: 'amplifier', name: 'Amplifier', subject: 'Physics', year: 3, code: '3.3.4.CS2', from: 'Physics learner material, SHS 3, Activity 10.10',
  finds: 'Make a tiny signal large and see when it distorts.', wall: ['#4e1f52', '#301333'],
  aim: 'Feed a small signal into an amplifier. How much larger is the output, and is there a limit?',
  steps: ['Choose the gain setting.', 'Increase the input and compare the two traces.', 'Find the voltage gain.'],
  words: [[/amplif/, 9], [/voltage gain/, 9], [/op.?amp|operational amplifier/, 9], [/distort|clipping/, 7], [/loudspeaker|microphone/, 3]],
  set: { R: { label: 'Setting', of: { 20: 'Low', 50: 'Medium', 100: 'High' }, start: '50' }, i0: { label: 'Input, peak', min: 5, max: 150, step: 5, unit: ' mV', start: 50 } }, hold: ['R'],
  tip: 'The supply lets the output reach 6 V and no more. Watch the shape of the output.',
  model: v => ({ o: Math.min(6, Vo(v)), c: Vo(v) > 6 }), read: (v, m) => ({ n: v.i0, o: m.c ? 6 : round(m.o * (1 + slip(.02)), 2), s: m.c ? 'Tops cut off' : 'Clean', skip: m.c }), cols: [['n', 'Input, mV'], ['o', 'Output, V', 2], ['s', 'Shape']],
  x: { k: 'n', label: 'Input, mV', name: 'input', max: 160, step: 40 }, y: { k: 'o', label: 'Output, V', max: 7, step: 1 },
  sweep: () => [5, 10, 20, 30, 40, 50, 60].map(i0 => ({ i0 })),
  found: f => `Gradient = <strong>${f.m.toFixed(4)} V/mV</strong>. The output is proportional to the input until it reaches 6 V.`,
  ask: { title: 'Find the voltage gain', q: 'Voltage gain = output ÷ input, both in the same unit. What is the gain?', unit: 'times', tol: .03, right: f => f.m * 1000, well: (w, v) => `The maker gives ${v.R} for this setting.`, work: f => `<p>1 V = 1000 mV</p><p>Gain = ${f.m.toFixed(4)} × 1000 = <strong>${(f.m * 1000).toFixed(0)}</strong></p>`, slips: [[f => f.m, 'Change volts to millivolts first.']] },
  exact: v => +v.R,
  limits: 'The amplifier treats every frequency alike and adds no noise. Readings with the tops cut off are left out of your line.',
  scene: (v, m) => {
    const tr = (x, y, w, h, a, c, max) => { let p = ''; for (let i = 0; i <= 120; i++) { const q = Math.max(-max, Math.min(max, a * Math.sin(i / 120 * 6 * Math.PI))); p += `${i ? 'L' : 'M'}${x + i * w / 120} ${(y + h / 2 - q).toFixed(1)}`; } return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#08130d"/><path d="M${x} ${y + h / 2}h${w}" stroke="#2f6b48"/><path d="${p}" fill="none" stroke="${c}" stroke-width="3.500"/>`; }; let s = art.bench;
    s += tr(24, 150, 160, 110, v.i0 * .3, '#7de8ff', 99) + tr(350, 70, 226, 270, Vo(v) * 19, m.c ? '#ff8a6a' : '#6dff9a', 114) + '<path d="M184 205h36M320 205h30" stroke="#fff" stroke-width="5"/><path d="M220 140v130l104-65z" fill="#f4efe0" stroke="#1d2529" stroke-width="4"/>' + art.text(254, 211, `×${v.R}`, 20, 'middle', '#1d2529', 800);
    return s + art.text(104, 138, `Input ${v.i0} mV`, 17, 'middle') + art.text(463, 56, `Output ${m.o.toFixed(1)} V`, 19, 'middle') + art.text(463, 370, m.c ? 'Tops cut off' : 'Clean copy', 18, 'middle');
  },
  quiz: () => [
    [1, 'What does an amplifier do?', 'Makes a small signal larger', ['Changes a.c. to d.c.', 'Stores a signal', 'Makes a signal quieter'], 'The extra energy comes from the power supply.', {}],
    [2, 'The input is 20 mV and the output is 3 V. What is the gain?', '150', ['60', '0.15', '15'], '3000 mV ÷ 20 mV.', {}],
    [2, 'Why does the output go flat at the top?', 'It cannot go beyond the supply voltage', ['The input is too small', 'The gain is zero', 'The trace is too slow'], 'This is called clipping.', { R: '100', i0: 150 }],
    [3, 'What does clipped music sound like?', 'Harsh and distorted', ['Softer', 'Exactly the same', 'Higher in speed'], 'The shape of the wave has changed.', { R: '100', i0: 120 }],
    [4, 'Two amplifiers with gains of 10 and 20 are joined one after the other. What is the total gain?', '200', ['30', '2', '10'], 'The gains multiply.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
