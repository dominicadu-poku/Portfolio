(function (Kit) {
const { round, slip, art } = Kit;
Kit.add({
  id: 'grid', name: 'Send power to a far town', subject: 'Physics', year: 3, code: '3.3.3.CS3', from: 'Physics learner material, SHS 3, transformers and transmission (the activity is our own)',
  finds: 'Find out why power lines use very high voltages.', wall: ['#2f5570', '#1a3344'],
  aim: 'Send 1 MW from a power station to a town. How much is lost as heat in the lines?',
  steps: ['Choose the length of the line.', 'Raise the voltage.', 'Plot the loss against 1/V².'],
  words: [[/(power|transmission|high.?voltage|high.?tension) lines?|power.*high.?voltage|high.?voltage.*power/, 11], [/national grid|transmission of (power|electric)|transmit.*(power|electric)/, 11], [/(power|energy) (loss|lost)/, 8], [/pylon/, 9]],
  set: { d: { label: 'Length of the line', of: { 10: '10 km', 20: '20 km', 40: '40 km' }, start: '20' }, V: { label: 'Voltage of the line', min: 11, max: 66, step: 11, unit: ' kV', start: 33 } }, hold: ['d'], button: 'Send the power', time: 900,
  tip: 'Each kilometre of the line has 0.5 Ω.',
  model: v => { const I = 1000 / v.V, R = v.d * .5; return { I, R, P: I * I * R / 1000 }; }, read: (v, m) => ({ V: v.V, q: round(1000 / v.V ** 2, 3), I: round(m.I, 1), P: +(m.P * (1 + slip(.015))).toPrecision(3) }), cols: [['V', 'Voltage, kV'], ['q', '1000/V²', 3], ['I', 'Current, A', 1], ['P', 'Lost, kW']],
  x: { k: 'q', label: '1000/V², 1/kV²', name: 'voltage', max: 9, step: 2 }, y: { k: 'P', label: 'Lost, kW', least: 40 }, sweep: () => [11, 22, 33, 44, 55, 66].map(V => ({ V })),
  found: () => 'The loss is proportional to <strong>1/V²</strong>. At twice the voltage, only a quarter is lost.',
  ask: { title: 'Use the national grid', q: 'The main lines in Ghana carry <strong>161 kV</strong>. How much of the 1 MW would be lost in this line at that voltage?', unit: 'kW', tol: .06, abs: .01, right: f => f.m * 1000 / 161 ** 2, well: () => 'Transformers raise the voltage at the power station and lower it again near your home.', work: f => `<p>1000 ÷ 161² = ${(1000 / 161 ** 2).toFixed(4)}</p><p>Loss = ${f.m.toFixed(2)} × ${(1000 / 161 ** 2).toFixed(4)} = <strong>${(f.m * 1000 / 161 ** 2).toFixed(2)} kW</strong></p>` },
  exact: v => 500 * v.d / 161 ** 2,
  limits: 'The transformers lose nothing, and the line has only resistance. The current is power ÷ voltage.',
  scene: (v, m, u, last) => { const t = last ? 1 : u, loss = Math.min(1, m.P / 170), py = x => `<path d="M${x - 22} 380L${x} 150L${x + 22} 380M${x - 34} 180h68M${x - 14} 300h28M${x - 9} 240h18M${x - 18} 340L${x + 13} 300M${x + 18} 340L${x - 13} 300" fill="none" stroke="#c3ccd2" stroke-width="4"/>`, c = `rgb(${Math.round(120 + 135 * loss)},${Math.round(130 - 60 * loss)},${Math.round(140 - 100 * loss)})`; let s = '<path d="M0 380h600v60H0z" fill="#3f6b3a"/><path d="M20 300h96v84H20z" fill="#8a9097"/><path d="M20 300l24-26v26l24-26v26l24-26v26z" fill="#6b747b"/><path d="M96 230h14v70H96z" fill="#8a9097"/>' + art.text(68, 412, 'Power station', 15, 'middle'); for (const x of [190, 300, 410]) s += py(x); s += `<path d="M116 310Q140 230 156 184Q245 222 334 184M266 184Q355 222 444 184Q460 250 490 320M156 184Q210 210 266 184" fill="none" stroke="${c}" stroke-width="4"/>`; for (let i = 0; i < 3; i++) s += `<path d="M${484 + i * 36} 384v-${46 + 12 * (i % 2)}h30v${46 + 12 * (i % 2)}z" fill="${['#d9a531', '#c4603a', '#e6dcc4'][i]}"/><path d="M${480 + i * 36} ${338 - 12 * (i % 2)}l19-16 19 16z" fill="#7a3a22"/><path d="M${493 + i * 36} 352h11v11h-11z" fill="#ffe27a" fill-opacity="${t}"/>`; if (t && loss > .08) for (let i = 0; i < 5; i++) s += `<path d="M${200 + i * 45} 170q-8-12 0-24q8-12 0-24" fill="none" stroke="#ff8a5a" stroke-opacity="${.3 + .7 * loss}" stroke-width="3"/>`; return s + art.text(535, 412, 'Town', 15, 'middle') + art.text(24, 40, `${v.V} kV over ${v.d} km`, 22) + art.text(24, 68, `Current ${m.I.toFixed(1)} A, line ${m.R} Ω`, 16) + art.screen(420, 24, 156, last ? last.P + ' kW' : '?', 'Lost as heat'); },
  quiz: () => [
    [1, 'Why is power sent at a high voltage?', 'The current is smaller, so less heat is lost', ['The current is larger', 'The wires become shorter', 'High voltage is safer'], 'Loss = I²R', { V: 66 }],
    [2, 'What current carries 100 kW at 10 kV?', '10 A', ['1 A', '1000 A', '0.1 A'], '100 000 ÷ 10 000', {}],
    [2, 'The current in a line is halved. What happens to the heat lost?', 'It falls to a quarter', ['It halves', 'It doubles', 'It stays the same'], 'The loss depends on I².', {}],
    [3, 'A line of 4 Ω carries 50 A. How much power is lost?', '10 kW', ['200 W', '800 W', '100 kW'], '50² × 4', {}],
    [4, 'Why does the national grid use a.c.?', 'Transformers can change its voltage easily', ['It never loses heat', 'It needs no wires', 'It is always safer'], 'A transformer needs a changing field.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
