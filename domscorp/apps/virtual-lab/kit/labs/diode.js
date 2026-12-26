(function (Kit) {
const { round, slip, art } = Kit;
const D = { si: ['Silicon diode', .7, 0, '#39434a'], led: ['Red LED', 1.9, 0, '#e0392b'], zener: ['Zener diode, 5.1 V', .7, 5.1, '#d98a2b'] };
const flow = v => { const [, f, z] = D[v.d]; if (v.V > f) { const I = (v.V - f) / 220; return { U: f + I * 4, I: I * 1000 }; } if (z && v.V < -z) { const I = (v.V + z) / 220; return { U: -z + I * 4, I: I * 1000 }; } return { U: v.V, I: 0 }; };
Kit.add({
  id: 'diode', name: 'Diode, LED and Zener', subject: 'Physics', year: 1, code: '1.3.3.CS1', from: 'Physics learner material, SHS 1, Activities 7.4, 7.6 and 7.9',
  finds: 'Turn a diode round and see which way it conducts.', wall: ['#4a4f1c', '#2d3010'],
  aim: 'Change the voltage across a diode, forwards and backwards. When does it let current through?',
  steps: ['Choose a diode.', 'Change the supply from negative to positive.', 'Look for the voltage where current starts.'],
  words: [[/\bdiodes?\b/, 9], [/\bled\b|light.?emitting/, 8], [/zener/, 9], [/(forward|reverse).?bias/, 8], [/p-?n junction/, 8], [/one (way|direction)/, 3]],
  set: { d: { label: 'Component', of: Object.fromEntries(Object.entries(D).map(([k, x]) => [k, x[0]])), start: 'si' }, V: { label: 'Supply', min: -8, max: 8, step: .5, unit: ' V', dp: 1, start: 3 } }, hold: ['d'], curve: true, need: 8,
  tip: 'A 220 Ω resistor protects the diode. A negative supply means that the battery is turned round.',
  model: flow, read: (v, m) => ({ V: v.V, U: round(m.U, 2), I: round(m.I + (m.I ? slip(.15) : 0), 1), on: m.I > 0 ? 'Conducts' : m.I < 0 ? 'Breaks down' : 'Blocks' }),
  cols: [['V', 'Supply, V', 1], ['U', 'Across diode, V', 2], ['I', 'Current, mA', 1], ['on', 'Diode']],
  x: { k: 'U', label: 'Voltage across the diode, V', name: 'supply voltage', min: -8, max: 4, step: 2 }, y: { k: 'I', label: 'Current, mA', min: -20, max: 40, step: 10 },
  sweep: () => [-8, -7, -6, -5, -3, -1, 0, .5, 1, 2, 3, 5, 8].map(V => ({ V })),
  found: (f, v) => `The ${D[v.d][0].toLowerCase().replace('led', 'LED').replace('zener', 'Zener').replace(' v', ' V')} starts to conduct forwards at about <strong>${D[v.d][1]} V</strong>.${v.d === 'zener' ? ' It also conducts backwards at 5.1 V, and holds that voltage steady.' : ' It blocks current when the battery is reversed.'}`,
  ask: { title: 'Choose a resistor', q: v => v.d === 'zener' ? 'The Zener diode is connected <strong>backwards</strong> to a 9 V supply to give a steady 5.1 V. What series resistor gives 20 mA?' : `The ${v.d === 'led' ? 'LED' : 'diode'} is connected forwards to a 9 V supply. Take ${D[v.d][1]} V across it. What series resistor gives 20 mA?`, unit: 'Ω', tol: .03,
    right: (f, v) => (9 - (D[v.d][2] || D[v.d][1])) / .02, well: () => 'The resistor takes the rest of the voltage and limits the current.', work: (f, v) => { const d = D[v.d][2] || D[v.d][1]; return `<p>Voltage across the resistor = 9 − ${d} = ${(9 - d).toFixed(1)} V</p><p>Resistance = ${(9 - d).toFixed(1)} ÷ 0.020 = <strong>${((9 - d) / .02).toFixed(0)} Ω</strong></p>`; },
    slips: [[() => 450, 'Take away the voltage across the diode first.']] },
  exact: v => (9 - (D[v.d][2] || D[v.d][1])) / .02,
  limits: 'Real diodes turn on gradually, and the voltages change a little with temperature. The model bends sharply. Never connect an LED without a resistor.',
  scene: (v, m) => {
    const [n, , , c] = D[v.d], fw = v.V >= 0, on = Math.abs(m.I) > 0; let s = art.bench + `<path d="M80 330V120H520V330z" fill="none" stroke="#1d2529" stroke-width="6"/><rect x="130" y="104" width="110" height="32" rx="8" fill="#d9b98a"/><path d="M150 104v32M172 104v32" stroke="#d1341f" stroke-width="8"/><path d="M198 104v32" stroke="#6b3a1a" stroke-width="8"/>` + art.text(185, 92, '220 Ω', 16, 'middle');
    if (v.d === 'led' && m.I > 0) s += `<circle cx="370" cy="120" r="${40 + m.I * 1.6}" fill="#ff5a4a" fill-opacity="${.15 + m.I / 80}"/>`;
    s += `<path d="M335 84v72l64-36z" fill="${c}" stroke="#fff" stroke-width="3"/><path d="${v.d === 'zener' ? 'M389 78l12 8v68l12 8' : 'M401 84v72'}" stroke="#fff" stroke-width="6" fill="none"/>` + art.text(368, 62, n, 17, 'middle');
    s += `<rect x="215" y="304" width="170" height="54" rx="6" fill="#e0b14a"/><path d="M${fw ? 215 : 341} 304h44v54h-44z" fill="#c4221d"/>` + art.text(fw ? 237 : 363, 338, '+', 24, 'middle') + art.text(fw ? 320 : 280, 338, Math.abs(v.V).toFixed(1) + ' V', 20, 'middle', '#1d2529', 800);
    if (on) for (const x of [285, 460]) s += `<path d="M${x - 10 * Math.sign(m.I)} 108l${20 * Math.sign(m.I)} 12-${20 * Math.sign(m.I)} 12z" fill="#7fe0a8"/>`.replace(/-(-?\d+) 12z/, (q, a) => `${-a} 12z`);
    return s + art.screen(110, 190, 160, m.U.toFixed(2).replace('-', '−') + ' V', 'Across the diode') + art.screen(330, 190, 160, m.I.toFixed(1).replace('-', '−') + ' mA', 'Current') + art.text(300, 392, on ? (m.I > 0 ? 'Forward bias: current flows' : 'Reverse breakdown: current flows backwards') : fw ? 'Not enough voltage yet' : 'Reverse bias: no current', 17, 'middle');
  },
  quiz: () => [
    [1, 'What does a diode do?', 'Lets current through in one direction only', ['Makes a current larger', 'Stores charge', 'Measures voltage'], 'It conducts in forward bias and blocks in reverse bias.', { d: 'si', V: -5 }],
    [2, 'About what voltage does a silicon diode need before it conducts?', '0.7 V', ['0.07 V', '5.1 V', '12 V'], 'A silicon p-n junction turns on at about 0.6 to 0.7 V.', { d: 'si', V: .5 }],
    [2, 'Why does an LED need a resistor in series?', 'To limit the current so that it does not burn out', ['To make it change colour', 'To raise the voltage across it', 'To make current flow backwards'], 'Once it conducts, a small rise in voltage gives a very large current.', { d: 'led', V: 8 }],
    [3, 'What is a Zener diode used for?', 'To keep a voltage steady', ['To give out light', 'To amplify sound', 'To sense temperature'], 'In reverse breakdown, the voltage across it hardly changes.', { d: 'zener', V: -8 }],
    [4, 'A diode is put in series with a lamp on an a.c. supply. What does the lamp get?', 'Current in half of each cycle', ['Steady direct current', 'No current at all', 'Twice the current'], 'The diode blocks the other half cycle. This is half-wave rectification.', { d: 'si' }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
