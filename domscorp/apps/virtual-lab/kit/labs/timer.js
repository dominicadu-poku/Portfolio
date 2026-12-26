(function (Kit) {
const { round, slip, art } = Kit;
Kit.add({
  id: 'timer', name: 'Blink a lamp with a 555', subject: 'Physics', year: 2, code: '2.3.3.CS3', from: 'Physics learner material, SHS 2, integrated circuits (the activity is our own)',
  finds: 'Choose a resistor and a capacitor to set the blinking rate.', wall: ['#234a45', '#132c29'],
  aim: 'A 555 timer chip can blink a lamp by itself. What sets how fast it blinks?',
  steps: ['Choose the capacitor.', 'Change the resistor.', 'Plot the time for one blink.'],
  words: [[/\b555\b|timer (chip|ic|circuit)/, 12], [/blink|flash(er|ing)/, 8], [/astable|oscillator/, 9], [/integrated circuit/, 6]],
  set: { C: { label: 'Capacitor', of: { 1: '1 μF', 10: '10 μF', 47: '47 μF' }, start: '10' }, R: { label: 'Resistor R₂', min: 10, max: 100, step: 10, unit: ' kΩ', start: 50 } }, hold: ['C'], button: 'Time the blinks', time: 1500,
  tip: 'R₁ is 1 kΩ. The time for one blink is found from ten blinks.',
  model: v => ({ T: .693 * (1 + 2 * v.R) * v.C / 1000 }), read: (v, m) => { const T = +(m.T * (1 + slip(.02))).toPrecision(3); return { R: v.R, T, f: +(1 / T).toPrecision(3) }; }, cols: [['R', 'R₂, kΩ'], ['T', 'One blink, s'], ['f', 'Blinks per second']],
  x: { k: 'R', label: 'R₂, kΩ', name: 'resistor', max: 110, step: 20 }, y: { k: 'T', label: 'One blink, s', least: .1 }, sweep: () => [10, 30, 50, 70, 90, 100].map(R => ({ R })),
  found: f => `Gradient = <strong>${f.m.toPrecision(3)} s per kΩ</strong>. The time is proportional to the resistance, and also to the capacitance.`,
  ask: { title: 'Design a blinker', q: v => `Use your line to find R₂ for one blink every <strong>${({ 1: .1, 10: 1, 47: 4 })[v.C]} s</strong>.`, unit: 'kΩ', tol: .05, right: (f, v) => (({ 1: .1, 10: 1, 47: 4 })[v.C] - f.c) / f.m, well: () => 'Indicator lights and toy lights are made this way.', work: (f, v) => { const T = ({ 1: .1, 10: 1, 47: 4 })[v.C]; return `<p>R₂ = (${T} − ${f.c.toFixed(4)}) ÷ ${f.m.toPrecision(3)} = <strong>${((T - f.c) / f.m).toFixed(0)} kΩ</strong></p>`; } },
  exact: v => (({ 1: .1, 10: 1, 47: 4 })[v.C] / (.000693 * v.C) - 1) / 2,
  limits: 'The formula T = 0.693(R₁ + 2R₂)C is used. Real capacitors can differ from their label by 20%.',
  scene: (v, m, u, last) => { const t = last ? .2 : u * 1.5, on = last ? 1 : (t / Math.max(.12, Math.min(1.5, m.T))) % 1 < .5, X = 90; let w = `M${X} 370`; const n = Math.min(24, Math.max(1, Math.round(4 / m.T * 1))); for (let i = 0; i < n; i++) w += `V340h${420 / n / 2}V370h${420 / n / 2}`; let s = art.bench.replace(/^/, '') + '<rect x="50" y="60" width="500" height="250" rx="12" fill="#e9ecef"/>'; for (let i = 0; i < 24; i++) for (let j = 0; j < 11; j++) s += `<circle cx="${65 + i * 20.4}" cy="${80 + j * 21}" r="2" fill="#a9b0b6"/>`; s += '<path d="M225 140h130v80H225z" fill="#23272b"/><path d="M225 170a10 10 0 0 1 0 20z" fill="#6b747b"/>'; for (let i = 0; i < 4; i++) s += `<path d="M${240 + i * 30} 130h10v10h-10zM${240 + i * 30} 220h10v10h-10z" fill="#aeb6bc"/>`; return s + art.text(290, 187, 'NE555', 18, 'middle') + `<path d="M80 100h180v30M80 185h20v50h20M190 235h55" fill="none" stroke="#2f7fd1" stroke-width="4"/><rect x="118" y="224" width="74" height="22" rx="8" fill="#e3c08d"/><path d="M134 224v22M148 224v22M162 224v22" stroke="#8a3b12" stroke-width="5"/>` + art.text(155, 270, `${v.R} kΩ`, 17, 'middle', '#1d2529') + `<rect x="385" y="170" width="34" height="62" rx="6" fill="#2b4fa0"/><path d="M385 200h34" stroke="#cfd8ef" stroke-width="3"/>` + art.text(402, 262, `${v.C} μF`, 17, 'middle', '#1d2529') + `<path d="M335 230v18h66v-16M340 130V100h150v20" fill="none" stroke="#c4221d" stroke-width="4"/>` + (on ? '<circle cx="490" cy="136" r="38" fill="#ff5a3c" fill-opacity=".3"/>' : '') + `<circle cx="490" cy="136" r="17" fill="${on ? '#ff5a3c' : '#7a2c20'}"/>` + art.text(50, 40, last ? `One blink: ${last.T} s` : 'Counting ten blinks', 22) + `<path d="${w}" fill="none" stroke="#ffe27a" stroke-width="3"/>` + art.text(80, 362, '4 s', 15, 'end'); },
  quiz: () => [
    [1, 'What is inside a timer chip such as the 555?', 'Many transistors and resistors made on one small piece of silicon', ['A long wire', 'A large battery', 'Two resistors in series'], 'A modern chip can hold billions of transistors.', {}],
    [2, 'R₂ is doubled in a 555 blinker. How does the blinking change?', 'It becomes about half as fast', ['It becomes twice as fast', 'It stays the same', 'It stops'], 'The time for one blink almost doubles.', { R: 100 }],
    [2, 'What stores the charge that sets the timing?', 'The capacitor', ['The lamp', 'The battery', 'The chip case'], 'It charges and discharges through the resistors.', { C: '47' }],
    [3, 'A lamp blinks once every 0.25 s. What is the frequency?', '4 Hz', ['0.25 Hz', '2.5 Hz', '40 Hz'], '1 ÷ 0.25', {}],
    [4, 'You need a blinker that is ten times slower. Which change does it?', 'A capacitor ten times larger', ['A capacitor ten times smaller', 'A supply ten times larger', 'A brighter lamp'], 'The time is proportional to R and to C, not to the supply voltage.', { C: '10' }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
