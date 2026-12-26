(function (Kit) {
const { round, slip, art } = Kit;
const RL = L => 60 * (L + 2) ** -.75, V = v => 6 * RL(v.L) / (RL(v.L) + +v.R);
Kit.add({
  id: 'streetlight', name: 'Automatic street light', subject: 'Physics', year: 1, code: '1.3.3.CS2', from: 'Physics learner material, SHS 1, Activity 7.17',
  finds: 'Build a light that comes on by itself in the dark.', wall: ['#22324f', '#141e31'],
  aim: 'A light-dependent resistor (LDR) senses daylight. How can it switch on a street light?',
  steps: ['Set the daylight, from night to dusk.', 'Read the voltage across the LDR.', 'Change the resistor so that the lamp comes on earlier.'],
  words: [[/\bldr\b|light.?dependent/, 10], [/street ?light|street ?lamp/, 9], [/automatic (light|lamp)|security light/, 7], [/light sensor|dark.*(lamp|light).*on/, 7], [/transducer/, 5]],
  set: { L: { label: 'Light on the LDR', min: 0, max: 200, step: 5, unit: ' lux', start: 60 }, R: { label: 'Fixed resistor', of: { 5: '5 kΩ', 10: '10 kΩ', 20: '20 kΩ' }, start: '10' } }, hold: ['R'], curve: true, need: 5,
  tip: 'The lamp comes on when the voltage across the LDR is 2 V or more.',
  model: v => ({ V: V(v), on: V(v) >= 2, r: RL(v.L) }), read: (v, m) => ({ L: v.L, r: round(m.r, 2), V: round(m.V, 2), on: m.on ? 'On' : 'Off' }),
  cols: [['L', 'Light, lux'], ['r', 'LDR, kΩ', 2], ['V', 'Voltage, V', 2], ['on', 'Lamp']],
  x: { k: 'L', label: 'Light, lux', name: 'light', max: 200, step: 50 }, y: { k: 'V', label: 'Voltage across LDR, V', max: 6, step: 1 },
  sweep: () => [0, 5, 10, 20, 30, 50, 70, 100, 150, 200].map(L => ({ L })),
  found: (f, v) => `With ${v.R} kΩ the lamp comes on when the light falls below about <strong>${{ 5: 67, 10: 25, 20: 9 }[v.R]} lux</strong>. The resistance of the LDR rises in the dark, so it takes a larger share of the 6 V.`,
  decide: { title: 'Change the design', q: 'The town wants the lamp to come on earlier in the evening, while there is still more daylight. What should you do?', options: ['Use a smaller fixed resistor', 'Use a larger fixed resistor', 'Cover the lamp', 'Swap the wires of the LDR'], right: 0, why: 'With a smaller fixed resistor, the LDR reaches 2 V while its own resistance is still small, which is in brighter light. Compare the three resistors to see it.' },
  limits: 'The lamp must not shine on the LDR, or it would switch itself off again. Real LDRs differ, so a variable resistor is used to set the level.',
  scene: (v, m) => {
    const b = Math.min(1, v.L / 120), sky = `rgb(${20 + b * 120},${30 + b * 150},${60 + b * 150})`; let s = `<rect width="600" height="416" fill="${sky}"/>${art.bench}` + (b < .5 ? [[60, 50], [150, 90], [240, 40], [330, 80], [420, 36]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.500" fill="#fff" fill-opacity="${1 - b * 2}"/>`).join('') : '') + `<circle cx="${90}" cy="${400 - b * 320}" r="28" fill="#ffd34d"/><path d="M0 350h600v66H0z" fill="#26362c"/>`;
    if (m.on) s += '<path d="M200 130L90 400H310z" fill="#ffe27a" fill-opacity=".4"/>'; s += `<path d="M262 402V120q0-20-20-20h-30" fill="none" stroke="#aab4ba" stroke-width="9"/><path d="M176 100h48l8 26h-64z" fill="${m.on ? '#fff3b0' : '#59646b'}"/>`;
    s += `<rect x="330" y="120" width="250" height="220" rx="10" fill="#f4efe0"/><path d="M360 146H470V176M470 216V256M470 296V322H360" fill="none" stroke="#1d2529" stroke-width="4"/><rect x="456" y="176" width="28" height="40" fill="#d9b98a" stroke="#1d2529" stroke-width="2"/><circle cx="470" cy="276" r="21" fill="#e98a5a" stroke="#1d2529" stroke-width="2"/><path d="M460 266q20 0 20 5t-20 5 0 5 20 5" fill="none" stroke="#7a2f14" stroke-width="3"/>`;
    const d = '#1d2529'; s += art.text(495, 202, v.R + ' kΩ', 16, 'start', d) + art.text(498, 272, 'LDR', 16, 'start', d) + art.text(498, 292, m.r.toFixed(1) + ' kΩ', 15, 'start', d) + art.text(346, 240, '6 V', 18, 'start', d) + art.text(380, 282, m.V.toFixed(2) + ' V', 20, 'start', '#a11d12', 800);
    return s + art.text(455, 60, v.L + ' lux', 24, 'middle') + art.text(455, 88, m.on ? 'Lamp on' : 'Lamp off', 19, 'middle');
  },
  quiz: () => [
    [1, 'What happens to the resistance of an LDR in the dark?', 'It rises', ['It falls', 'It becomes zero', 'It does not change'], 'Without light, few charge carriers are free.', { L: 0 }],
    [2, 'An LDR of 20 kΩ is in series with 10 kΩ across 6 V. What is the voltage across the LDR?', '4 V', ['2 V', '3 V', '6 V'], '6 × 20 ÷ 30 = 4 V.', { R: '10' }],
    [2, 'Which device changes sound into an electrical signal?', 'A microphone', ['A loudspeaker', 'An LDR', 'An LED'], 'A loudspeaker does the opposite.', {}],
    [3, 'Why should the lamp not shine on its own LDR?', 'The lamp would switch itself off and on again', ['The LDR would melt', 'The lamp would get dimmer for ever', 'The battery would charge'], 'The LDR would sense light as soon as the lamp came on.', { L: 10 }],
    [4, 'The LDR and the fixed resistor are swapped. The lamp still needs 2 V across the lower part. When is the lamp on?', 'In bright light', ['Only in the dark', 'Never', 'Always'], 'Now the lower part is the fixed resistor. It gets a larger share when the LDR has a low resistance.', { L: 200 }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
