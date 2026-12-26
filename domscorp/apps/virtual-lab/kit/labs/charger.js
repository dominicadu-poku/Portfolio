(function (Kit) {
const { round, slip, art } = Kit;
Kit.add({
  id: 'charger', name: 'Battery charger', subject: 'Physics', year: 3, code: '3.3.4.CS3', from: 'Physics learner material, SHS 3, Activity 10.19',
  finds: 'Push current back into a battery safely.', wall: ['#2b4d1f', '#1a3013'],
  aim: 'Connect a d.c. supply to a rechargeable battery. What supply voltage and resistor give a safe current?',
  steps: ['Choose the resistor.', 'Raise the supply voltage and read the current.', 'Find the voltage of the battery from your graph.'],
  words: [[/battery charger|charg(e|ing) (a |the )?(battery|phone)|recharge/, 10], [/darkness detector/, 6], [/charging current/, 9]],
  set: { R: { label: 'Series resistor', of: { 5: '5 Ω', 10: '10 Ω', 20: '20 Ω' }, start: '10' }, V: { label: 'Supply', min: 4, max: 12, step: .5, unit: ' V', dp: 1, start: 9 } }, hold: ['R'],
  tip: 'A diode stops the battery from running down through the supply. This battery must not take more than 500 mA.',
  model: v => { const I = Math.max(0, (v.V - 6.7) / v.R * 1000); return { I, s: I === 0 ? 'Not charging' : I > 500 ? 'Too fast' : 'Charging' }; }, read: (v, m) => ({ V: v.V, A: m.I ? Math.max(1, round(m.I + slip(6), 0)) : 0, s: m.s, skip: !m.I }), cols: [['V', 'Supply, V', 1], ['A', 'Current, mA'], ['s', 'Battery']],
  x: { k: 'V', label: 'Supply, V', name: 'supply voltage', max: 13, step: 2 }, y: { k: 'A', label: 'Current, mA', least: 200 },
  sweep: () => [7, 8, 9, 10, 11, 12].map(V => ({ V })),
  found: f => `Gradient = <strong>${f.m.toFixed(0)} mA/V</strong>. No current flows until the supply is above about ${(-f.c / f.m).toFixed(1)} V.`,
  ask: { title: 'Find the voltage of the battery', q: 'Your line meets the voltage axis where charging starts. The diode takes 0.7 V of this. What is the voltage of the battery?', unit: 'V', tol: .03, right: f => -f.c / f.m - .7, well: () => 'The label says 6 V.', work: f => `<p>Charging starts at ${(-f.c / f.m).toFixed(2)} V</p><p>Battery = ${(-f.c / f.m).toFixed(2)} − 0.7 = <strong>${(-f.c / f.m - .7).toFixed(2)} V</strong></p>`, slips: [[f => -f.c / f.m, 'Take away the 0.7 V across the diode.']] },
  exact: () => 6,
  limits: 'The battery voltage stays the same here. A real battery rises as it fills, and a good charger then stops the current. Ordinary dry cells must never be charged, because they can burst.',
  scene: (v, m) => {
    const w = '#0f1a0a', n = Math.min(8, Math.ceil(m.I / 80)); let s = art.bench + `<path d="M90 330V110H510V330z" fill="none" stroke="${w}" stroke-width="5"/><rect x="40" y="180" width="110" height="80" rx="8" fill="#59646b"/>` + art.text(95, 216, 'Supply', 15, 'middle') + art.text(95, 243, v.V.toFixed(1) + ' V', 20, 'middle', '#8dffb0', 800) + `<path d="M196 86v48l42-24z" fill="#39434a" stroke="#fff" stroke-width="3"/><path d="M240 86v48" stroke="#fff" stroke-width="5"/><rect x="320" y="93" width="100" height="34" rx="6" fill="#d9b98a"/>` + art.text(370, 116, v.R + ' Ω', 18, 'middle', w, 800) + art.text(218, 72, 'Diode', 15, 'middle');
    s += `<rect x="455" y="176" width="110" height="96" rx="8" fill="#2f7fbf"/><rect x="474" y="164" width="22" height="12" fill="#c9ced1"/><rect x="524" y="164" width="22" height="12" fill="#c9ced1"/>` + art.text(485, 206, '+', 24, 'middle') + art.text(535, 204, '−', 24, 'middle') + art.text(510, 250, '6 V', 22, 'middle'); for (let i = 0; i < n; i++) s += `<path d="M${270 + (i % 4) * 11} ${100}l9 10-9 10z" fill="${m.I > 500 ? '#ff8a6a' : '#ffe27a'}" transform="translate(${i > 3 ? 162 : 0} 0)"/>`;
    return s + art.screen(220, 190, 160, m.I.toFixed(0) + ' mA', 'Charging current') + art.text(300, 384, m.s === 'Too fast' ? 'Too fast: the battery gets hot' : m.s, 19, 'middle');
  },
  quiz: () => [
    [1, 'What kind of current charges a battery?', 'Direct current', ['Alternating current', 'No current', 'Any current'], 'The current must always flow into the positive terminal.', {}],
    [2, 'A 2000 mAh battery is charged at 400 mA. About how long does it take?', '5 hours', ['50 minutes', '8 hours', '2 hours'], '2000 ÷ 400 = 5 hours, a little more in practice.', {}],
    [2, 'Why must the supply voltage be higher than the battery voltage?', 'Otherwise no current flows into the battery', ['To keep the battery cool', 'To protect the diode', 'To make a.c.'], 'Current flows into the battery only when it is pushed by a higher voltage.', { V: 5 }],
    [3, 'What does the diode do in this circuit?', 'It stops the battery from discharging through the supply', ['It raises the voltage', 'It measures the current', 'It stores charge'], 'Current can flow only towards the battery.', { V: 4 }],
    [4, 'The supply is 12 V, the battery is 6 V and the diode takes 0.7 V. Which resistor gives 0.5 A?', '10.6 Ω', ['24 Ω', '12 Ω', '2.65 Ω'], '(12 − 6 − 0.7) ÷ 0.5 = 10.6 Ω.', { V: 12 }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
