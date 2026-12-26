(function (Kit) {
const { round, slip, art } = Kit;
Kit.add({
  id: 'bimetal', name: 'The strip that bends', subject: 'Physics', year: 3, code: '3.2.1.CS1', from: 'Physics learner material, SHS 3, Activity 2.3',
  finds: 'Heat a two-metal strip and make a thermostat.', wall: ['#5a3327', '#38201a'],
  aim: 'A strip of brass joined to steel bends when it is heated. How can it switch off an iron?',
  steps: ['Choose the length of the strip.', 'Heat it and measure how far the tip moves.', 'Set a thermostat with your graph.'],
  words: [[/bimetal/, 12], [/thermostat/, 10], [/(two|2) metals?.*(bend|heat)|strip.*(bend|heat)/, 9], [/(pressing )?iron.*(switch|control|temperature)/, 6]],
  set: { L: { label: 'Length of the strip', of: { 10: '10 cm', 15: '15 cm', 20: '20 cm' }, start: '15' }, T: { label: 'Temperature', min: 20, max: 220, step: 10, unit: ' °C', start: 100 } }, hold: ['L'], button: 'Heat the strip', time: 1100,
  tip: 'The strip is 1 mm thick and straight at 20 °C.',
  model: v => ({ y: .75 * 7e-6 * (v.T - 20) * (v.L * 10) ** 2 }), read: (v, m) => ({ T: v.T, y: Math.max(0, round(m.y + (v.T > 20 ? slip(.02 * m.y + .1) : 0), 1)) }), cols: [['T', 'Temperature, °C'], ['y', 'Tip moves, mm', 1]],
  x: { k: 'T', label: 'Temperature, °C', name: 'temperature', max: 240, step: 40 }, y: { k: 'y', label: 'Tip moves, mm', least: 4 }, sweep: () => [20, 60, 100, 140, 180, 220].map(T => ({ T })),
  found: f => `Gradient = <strong>${f.m.toFixed(3)} mm per °C</strong>. Brass expands more than steel, so the strip bends towards the steel.`,
  ask: { title: 'Set a thermostat', q: 'An iron must switch off at <strong>180 °C</strong>. How far from the straight strip should you put the contact?', unit: 'mm', tol: .05, right: f => f.m * 180 + f.c, well: () => 'The knob on a pressing iron moves this contact nearer or further away.', work: f => `<p>Tip movement = ${f.m.toFixed(3)} × 180 ${f.c < 0 ? '−' : '+'} ${Math.abs(f.c).toFixed(2)} = <strong>${(f.m * 180 + f.c).toFixed(1)} mm</strong></p>` },
  exact: v => .75 * 7e-6 * 160 * (v.L * 10) ** 2,
  limits: 'The two layers are equally thick and equally stiff. Expansivities used: brass 19 and steel 12 millionths per °C.',
  scene: (v, m, u, last) => { const t = last ? 1 : u, d = m.y * t * 2.2, X = 90, Y = 190, W = v.L * 18, P = (o) => { let s = ''; for (let i = 0; i <= 20; i++) s += `${i ? 'L' : 'M'}${X + W * i / 20} ${Y + o + d * (i / 20) ** 2}`; return s; }; return art.bench + '<path d="M40 412V120h50v140H70v152z" fill="#8a9097"/>' + `<path d="${P(-6)}" fill="none" stroke="#e0b040" stroke-width="12"/><path d="${P(6)}" fill="none" stroke="#9fb0ba" stroke-width="12"/><path d="M${X} ${Y}h${W + 30}" stroke="#fff" stroke-opacity=".5" stroke-dasharray="5 5" stroke-width="2"/>` + `<path d="M${X + W * .4} 396h50v-60h-50z" fill="#3a5f8f"/><path d="M${X + W * .4 + 25} 336q-18-26 0-58 18 32 0 58z" fill="${v.T > 20 ? '#ffb03b' : 'none'}"/>` + art.text(110, 170, 'Brass', 17, 'start', '#ffe08a') + art.text(110, 232, 'Steel', 17, 'start', '#cfdbe2') + art.screen(440, 40, 130, Math.round(20 + (v.T - 20) * t) + ' °C', 'Temperature') + art.screen(440, 290, 130, (last ? last.y : m.y * t).toFixed(1) + ' mm', 'Tip moves'); },
  quiz: () => [
    [1, 'Why does a bimetallic strip bend when it is heated?', 'One metal expands more than the other', ['One metal melts', 'The strip gets heavier', 'The metals repel each other'], 'The longer layer must lie on the outside of the curve.', {}],
    [2, 'Brass expands more than steel. On which side of the curve is the brass in a hot strip?', 'The outside', ['The inside', 'Neither side', 'It changes over'], 'The outside of a curve is longer.', { T: 200 }],
    [2, 'What happens if the same strip is cooled below its starting temperature?', 'It bends the other way', ['It stays straight', 'It bends the same way', 'It breaks'], 'The brass now becomes the shorter layer.', {}],
    [3, 'The strip is made twice as long. How does the movement of the tip change?', 'It becomes about four times larger', ['It doubles', 'It halves', 'It stays the same'], 'The movement is proportional to length squared.', { L: '20' }],
    [4, 'Which device could use a bimetallic strip?', 'An automatic electric kettle', ['A torch bulb', 'A radio aerial', 'A plane mirror'], 'The strip bends in the hot steam and opens the switch.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
