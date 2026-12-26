(function (Kit) {
const { round, slip, art } = Kit;
const MT = { al: ['Aluminium', 23, '#d5dade'], brass: ['Brass', 19, '#d5b45a'], cu: ['Copper', 17, '#c8743a'], steel: ['Steel', 12, '#8b969d'] };
Kit.add({
  id: 'expansion', name: 'Expansion of a rod', subject: 'Physics', year: 3, code: '3.2.1.CS1', from: 'Physics learner material, SHS 3, Activity 2.4',
  finds: 'Heat a metal rod and measure how much it grows.', wall: ['#7d3a12', '#4f230a'],
  aim: 'Heat a 1 m rod. How much longer does it get?',
  steps: ['Choose a metal.', 'Set the temperature and read the gauge.', 'Use the graph to find the linear expansivity.'],
  words: [[/expan(d|ds|sion|sivity)/, 8], [/bimetal/, 8], [/linear expansivity/, 10], [/railway|rail.*gap|bridge.*gap/, 7], [/grow.*heat|longer.*heat/, 5]],
  set: { x: { label: 'Metal', of: Object.fromEntries(Object.entries(MT).map(([k, m]) => [k, m[0]])), start: 'al' }, T: { label: 'Temperature', min: 25, max: 100, step: 5, unit: ' °C', start: 80 } }, hold: ['x'],
  tip: 'The rod is 1.000 m long at 25 °C. Steam or hot water passes round it.',
  model: v => ({ d: MT[v.x][1] * (v.T - 25) / 1000 }), read: (v, m) => ({ T: v.T, r: v.T - 25, d: Math.max(0, round(m.d + (v.T > 25 ? slip(.012) : 0), 2)) }), cols: [['T', 'Temperature, °C'], ['r', 'Rise, °C'], ['d', 'Extra length, mm', 2]],
  x: { k: 'r', label: 'Temperature rise, °C', name: 'temperature', max: 80, step: 20 }, y: { k: 'd', label: 'Extra length, mm', max: 2, step: .4, dp: 1 },
  sweep: () => [25, 40, 55, 70, 85, 100].map(T => ({ T })),
  found: f => `Gradient = <strong>${f.m.toFixed(4)} mm/°C</strong> for a 1 m rod. The extra length is proportional to the temperature rise.`,
  ask: { title: 'Find the linear expansivity', q: 'Linear expansivity = extra length ÷ (first length × temperature rise). Give it in units of <strong>10⁻⁶ per °C</strong>.', unit: '× 10⁻⁶ /°C', tol: .03, right: f => f.m * 1000, well: (w, v) => `The accepted value for ${MT[v.x][0].toLowerCase()} is about ${MT[v.x][1]} × 10⁻⁶ /°C.`, work: f => `<p>Gradient ÷ length = ${f.m.toFixed(4)} mm/°C ÷ 1000 mm</p><p>= <strong>${(f.m * 1000).toFixed(1)}</strong> × 10⁻⁶ /°C</p>`, slips: [[f => f.m, 'Divide by 1000 mm and write it in millionths.']] },
  exact: v => MT[v.x][1],
  limits: 'The whole rod is at one temperature and the frame does not expand. The growth is drawn much larger than it is. Steam can burn.',
  scene: (v, m) => {
    const e = m.d * 22, h = (v.T - 25) / 75; let s = art.bench + `<path d="M60 230h20v186H60zM420 300h20v116h-20z" fill="#8a9097"/><path d="M40 220h40v60H40z" fill="#59646b"/><rect x="100" y="222" width="300" height="56" rx="14" fill="#fff" fill-opacity=".25" stroke="#fff" stroke-width="3"/>`;
    for (let i = 0; i < Math.round(h * 9); i++) s += `<path d="M${120 + i * 30} 236q7-7 14 0t14 0M${126 + i * 30} 268q7-7 14 0" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="3"/>`; s += `<rect x="80" y="242" width="${350 + e}" height="16" rx="3" fill="${MT[v.x][2]}"/><rect x="80" y="242" width="${350 + e}" height="16" rx="3" fill="#ff5a1c" fill-opacity="${h * .4}"/><path d="M410 258v42h40v-42" fill="none" stroke="#8a9097" stroke-width="7"/>`;
    s += `<path d="M${430 + e} 250h26" stroke="#1d2529" stroke-width="6"/>`; return s + art.dial(520, 230, 58, m.d / 2, m.d.toFixed(2), 'Extra length, mm') + art.screen(180, 70, 150, v.T + ' °C', 'Rod temperature') + art.text(250, 326, `${MT[v.x][0]}, 1 m`, 18, 'middle');
  },
  quiz: pick => { const L = pick([10, 20, 50]); return [
    [1, 'Why are small gaps left between railway lines?', 'So that the rails can expand on hot days', ['To make the train quieter', 'To save steel', 'To let rain through'], 'Without gaps the rails could bend.', { x: 'steel' }],
    [2, `A ${L} m steel bridge warms by 20 °C. How much longer does it get? (12 × 10⁻⁶ /°C)`, `${(L * .24).toFixed(1)} mm`, [`${(L * 2.4).toFixed(0)} mm`, `${(L * .024).toFixed(2)} mm`, `${(L * 24).toFixed(0)} mm`], 'Extra length = expansivity × length × rise.', { x: 'steel' }],
    [2, 'A strip of brass is fixed to a strip of steel and heated. Which way does it bend?', 'With the brass on the outside of the curve', ['With the steel on the outside of the curve', 'It does not bend', 'It twists into a ring'], 'Brass expands more, so it needs the longer path.', { x: 'brass' }],
    [3, 'How is the area expansivity of a metal linked to its linear expansivity?', 'It is twice as large', ['It is the same', 'It is three times as large', 'It is half as large'], 'Both the length and the width grow. For volume it is three times.', {}],
    [4, 'Water at 0 °C is heated to 4 °C. What happens to its volume?', 'It gets smaller', ['It gets larger', 'It stays the same', 'It doubles'], 'Water is densest at 4 °C. This lets fish live under ice.', {}]
  ]; }
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
