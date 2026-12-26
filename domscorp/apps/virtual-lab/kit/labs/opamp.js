(function (Kit) {
const { round, slip, art } = Kit;
Kit.add({
  id: 'opamp', name: 'Amplify with an op-amp', subject: 'Physics', year: 3, code: '3.3.4.CS2', from: 'Physics learner material, SHS 3, Activity 10.10',
  finds: 'Set the gain of a chip with two resistors.', wall: ['#234a3a', '#132c22'],
  aim: 'An operational amplifier has a huge gain. How can two resistors give it exactly the gain you want?',
  steps: ['Choose the feedback resistor.', 'Change the input voltage.', 'Find the gain from the graph.'],
  words: [[/op.?amps?\b|operational amplifier/, 13], [/feedback/, 9], [/inverting/, 11], [/voltage gain|gain of (a|an|the)/, 7]],
  set: { R: { label: 'Feedback resistor', of: { 20: '20 kΩ', 50: '50 kΩ', 100: '100 kΩ' }, start: '50' }, V: { label: 'Input voltage', min: -2, max: 2, step: .2, unit: ' V', dp: 1, start: 1 } }, hold: ['R'], button: 'Read the output',
  tip: 'The input resistor is 10 kΩ, and the supply is +12 V and −12 V.',
  model: v => { const o = -v.V * v.R / 10; return { o: Math.max(-11, Math.min(11, o)), c: Math.abs(o) > 11 }; }, read: (v, m) => ({ V: round(v.V, 1), o: round(m.o + (v.V && !m.c ? slip(.05) : 0), 2), s: m.c ? 'Saturated' : 'Normal', skip: m.c }), cols: [['V', 'Input, V', 1], ['o', 'Output, V', 2], ['s', 'State']],
  x: { k: 'V', label: 'Input, V', name: 'input', max: 2.4, min: -2.4, step: .8, dp: 1 }, y: { k: 'o', label: 'Output, V', max: 12, min: -12, step: 4 }, sweep: () => [-1, -.6, -.2, 0, .2, .6, 1].map(V => ({ V })),
  found: f => `Gradient = <strong>${f.m.toFixed(2)}</strong>, the gain. The minus sign means that the output is turned over.`,
  ask: { title: 'Design an amplifier', q: 'With the same 10 kΩ input resistor, what feedback resistor gives a gain of <strong>−15</strong>?', unit: 'kΩ', tol: .02, right: () => 150, well: () => 'The gain depends only on the two resistors, not on the chip.', work: () => '<p>gain = −R(feedback) ÷ R(input)</p><p>R = 15 × 10 kΩ = <strong>150 kΩ</strong></p>', slips: [[() => 1.5, 'The feedback resistor is the larger one. Multiply 10 kΩ by 15.']] },
  exact: () => 150,
  limits: 'The op-amp is ideal except that its output stops at 11 V, a little below the supply.',
  scene: (v, m, u, last) => { const o = last ? last.o : m.o, bar = (x, z, n) => `<rect x="${x - 22}" y="110" width="44" height="220" rx="6" fill="#0d1520" stroke="#fff" stroke-width="2"/><path d="M${x - 22} 220h44" stroke="#fff" stroke-opacity=".5"/><rect x="${x - 16}" y="${z > 0 ? 220 - z * 8.8 : 220}" width="32" height="${Math.abs(z) * 8.8}" fill="${z > 0 ? '#ff7a59' : '#5aa9ff'}"/>` + art.text(x, 358, z.toFixed(z === v.V ? 1 : 2).replace('-', '−') + ' V', 18, 'middle') + art.text(x, 96, n, 16, 'middle'), res = (x, y, t) => `<rect x="${x}" y="${y - 15}" width="86" height="30" rx="8" fill="#e3c08d" stroke="#1d2529" stroke-width="2"/>` + art.text(x + 43, y + 6, t, 16, 'middle', '#1d2529'); return art.bench + `<path d="M76 200H270M230 200V130H440V225H400M440 225H510M270 250H250V290" fill="none" stroke="#c98a4a" stroke-width="5"/><path d="M232 290h36M240 298h20M246 306h8" stroke="#fff" stroke-width="4"/>` + res(120, 200, '10 kΩ') + res(290, 130, `${v.R} kΩ`) + `<path d="M270 160v130L400 225z" fill="#ffe9b8" stroke="#1d2529" stroke-width="3"/>` + art.text(288, 208, '−', 24, 'middle', '#1d2529') + art.text(288, 258, '+', 24, 'middle', '#1d2529') + bar(52, v.V, 'Input') + bar(534, o, 'Output') + art.text(300, 50, `Gain −${v.R / 10}`, 22, 'middle') + art.text(300, 380, m.c ? 'Saturated: the supply cannot give more' : '', 18, 'middle', '#ffb3a0'); },
  quiz: () => [
    [1, 'What does negative feedback do in an op-amp circuit?', 'It fixes the gain and makes it steady', ['It switches the chip off', 'It raises the supply', 'It adds noise'], 'Part of the output goes back to the − input.', {}],
    [2, 'What is the gain of an inverting op-amp with 10 kΩ in and 80 kΩ feedback?', '−8', ['+8', '−0.125', '−90'], '−80 ÷ 10', {}],
    [2, 'The gain is −5 and the input is +0.4 V. What is the output?', '−2.0 V', ['+2.0 V', '−5.4 V', '−0.08 V'], '−5 × 0.4', { R: '50', V: .4 }],
    [3, 'The gain is −10, the input is 2 V and the supply is ±12 V. What is the output?', 'About −11 V', ['−20 V', '+20 V', '0 V'], 'The output cannot go past the supply.', { R: '100', V: 2 }],
    [4, 'What is the gain of a non-inverting op-amp with 10 kΩ to ground and 90 kΩ feedback?', '+10', ['+9', '−9', '−10'], '1 + 90 ÷ 10', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
