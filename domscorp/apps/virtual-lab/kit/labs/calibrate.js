(function (Kit) {
const { round, slip, art } = Kit;
const TH = { a: [3.2, 23.2], b: [4.5, 19.5] }, PLACE = { ice: ['Melting ice', 0], steam: ['Steam', 100], tea: ['Hot tea', 72], body: ['Under the arm', 37], pond: ['Pond water', 26] };
const len = (v, p) => TH[v.k][0] + (TH[v.k][1] - TH[v.k][0]) * PLACE[p][1] / 100;
Kit.add({
  id: 'calibrate', name: 'Make a thermometer scale', subject: 'Physics', year: 1, code: '1.2.1.CS1', from: 'Physics learner material, SHS 1, Activity 3.8',
  finds: 'Put a scale on a blank thermometer.', wall: ['#7d2a55', '#4f1735'],
  aim: 'This thermometer has no numbers. Use two fixed points to give it a scale, then measure with it.',
  steps: ['Measure the thread in melting ice and in steam.', 'Measure it in the hot tea.', 'Work out the temperature of the tea.'],
  words: [[/calibrat/, 9], [/thermometer/, 7], [/fixed points?|ice point|steam point/, 8], [/thermometric/, 6]],
  set: { p: { label: 'Put the bulb in', of: Object.fromEntries(Object.entries(PLACE).map(([k, x]) => [k, x[0]])), start: 'ice' }, k: { label: 'Thermometer', of: { a: 'A', b: 'B' }, start: 'a' } }, hold: ['k'], need: 3, button: 'Measure the thread',
  tip: 'Pure melting ice is at 0 °C and steam from boiling water is at 100 °C. These are the two fixed points.',
  model: v => ({ L: len(v, v.p) }), read: (v, m) => ({ place: PLACE[v.p][0], L: round(m.L, 1), T: v.p === 'ice' ? '0 °C' : v.p === 'steam' ? '100 °C' : 'Work it out' }),
  cols: [['place', 'Bulb in'], ['L', 'Thread, cm', 1], ['T', 'Temperature']],
  sweep: () => Object.keys(PLACE).map(p => ({ p })),
  ask: { title: 'Find the temperature of the tea', q: v => `The thread is ${len(v, 'ice').toFixed(1)} cm long at 0 °C and ${len(v, 'steam').toFixed(1)} cm long at 100 °C. What is the temperature of the <strong>hot tea</strong>? Use your thread length for the tea.`, unit: '°C', tol: .015,
    right: (f, v) => (round(len(v, 'tea'), 1) - TH[v.k][0]) / (TH[v.k][1] - TH[v.k][0]) * 100, well: () => 'You have turned a length into a temperature. Every liquid thermometer works like this.',
    work: (f, v) => { const [a, b] = TH[v.k], t = round(len(v, 'tea'), 1); return `<p>From 0 °C to 100 °C the thread grows by ${(b - a).toFixed(1)} cm.</p><p>In the tea it has grown by ${t.toFixed(1)} − ${a.toFixed(1)} = ${(t - a).toFixed(1)} cm.</p><p>Temperature = ${(t - a).toFixed(1)} ÷ ${(b - a).toFixed(1)} × 100 = <strong>${((t - a) / (b - a) * 100).toFixed(0)} °C</strong></p>`; },
    slips: [[(f, v) => len(v, 'tea') / TH[v.k][1] * 100, 'Take away the length at 0 °C from both lengths first.']] },
  exact: () => 72,
  limits: 'The model assumes that the liquid expands evenly and that the tube is the same width all along. Steam burns badly, so a teacher should do this step.',
  scene: (v, m) => {
    const p = v.p, k = 12, y0 = 366; let s = art.bench;
    s += p === 'steam' ? '<path d="M110 260h180v110q0 26-26 26H136q-26 0-26-26z" fill="#c7d3d8"/><path d="M130 236q-14-22 0-44t0-44M200 236q-14-22 0-44t0-44M270 236q-14-22 0-44t0-44" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="7"/>' : p === 'body' ? '<path d="M60 416V250q0-60 60-70l60-10q90 0 120 90l20 156z" fill="#8d5a3a"/><path d="M60 416V290q60-60 130-40l50 166z" fill="#e0b14a"/>' : `<path d="M110 280h180v${p === 'pond' ? 116 : 100}q0 20-20 20H130q-20 0-20-20z" fill="${{ ice: '#cfeefa', tea: '#a8551f', pond: '#7fae8a' }[p]}"/><path d="M106 240v146q0 28 28 28h132q28 0 28-28V240" fill="none" stroke="#fff" stroke-width="5"/>`;
    if (p === 'ice') for (let i = 0; i < 12; i++) s += `<rect x="${118 + (i % 4) * 42}" y="${286 + Math.floor(i / 4) * 38}" width="34" height="30" rx="5" fill="#fff" stroke="#a5d3e6" transform="rotate(${(i * 37) % 24 - 12} ${135 + (i % 4) * 42} ${300 + Math.floor(i / 4) * 38})"/>`;
    s += `<rect x="190" y="40" width="22" height="330" rx="11" fill="#fff" fill-opacity=".95" stroke="#b8c4ca" stroke-width="2"/><circle cx="201" cy="368" r="16" fill="#c4221d"/><rect x="197" y="${y0 - m.L * k}" width="8" height="${m.L * k}" fill="#c4221d"/><g transform="translate(226 ${y0 - 300})">${art.rule(0, 0, 25, 12, true, 1, 14, true)}</g><path d="M208 ${y0 - m.L * k}h70" stroke="#fff" stroke-width="2" stroke-dasharray="4 3"/>`;
    return s + art.screen(400, 90, 160, `${m.L.toFixed(1)} cm`, 'Length of the thread') + art.text(480, 210, PLACE[p][0], 20, 'middle') + art.text(480, 236, p === 'ice' ? 'Fixed point, 0 °C' : p === 'steam' ? 'Fixed point, 100 °C' : 'Temperature unknown', 15, 'middle');
  },
  quiz: pick => { const x = pick([7, 11, 15]); return [
    [1, 'What are the two fixed points of the Celsius scale?', 'Melting ice and steam from boiling water', ['Cold water and hot water', 'The body and the room', 'Absolute zero and melting ice'], 'Both are easy to make again, and their temperatures do not change at normal pressure.', { p: 'ice' }],
    [2, `A thread is 2 cm long at 0 °C and 22 cm long at 100 °C. What temperature gives ${x} cm?`, `${(x - 2) * 5} °C`, [`${x * 5} °C`, `${(x - 2) * 10} °C`, `${x + 2} °C`], `(${x} − 2) ÷ (22 − 2) × 100.`, {}],
    [2, 'Which property of the liquid does this thermometer use?', 'It expands evenly when heated', ['It conducts electricity', 'It evaporates quickly', 'It changes colour'], 'A thermometric property changes steadily with temperature.', {}],
    [3, 'Why must the ice be pure?', 'Dissolved salt lowers the melting point below 0 °C', ['Pure ice is colder than −10 °C', 'Impure ice does not melt', 'Salt makes the thread longer than the tube'], 'With salt, the lower fixed point would be wrong.', { p: 'ice' }],
    [4, 'How could you make this thermometer more sensitive?', 'Use a larger bulb and a narrower tube', ['Use a smaller bulb and a wider tube', 'Use thicker glass', 'Use a shorter tube'], 'More liquid expands more, and a narrow tube turns that into a longer movement.', { k: 'a' }]
  ]; }
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
