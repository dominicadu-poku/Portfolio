(function (Kit) {
const { round, slip, art } = Kit;
const CB = { mg: ['Magnesium carbonate', 540, 'Mg²⁺', 72], ca: ['Calcium carbonate', 900, 'Ca²⁺', 100], sr: ['Strontium carbonate', 1290, 'Sr²⁺', 118], ba: ['Barium carbonate', 1360, 'Ba²⁺', 135] };
Kit.add({
  id: 'carbonate', name: 'Heating carbonates', subject: 'Chemistry', year: 2, code: '2.2.1.CS1', from: 'Chemistry learner material, SHS 2, Activity 5.7',
  finds: 'Find which metal carbonate breaks down most easily.', wall: ['#6b4a1c', '#432d10'],
  aim: 'Heat a carbonate until it gives off carbon dioxide. Which one holds together best?',
  steps: ['Choose a carbonate and a temperature.', 'Watch the limewater.', 'Narrow down the temperature where it turns cloudy.'],
  words: [[/thermal (stability|decomposition)/, 10], [/decompos/, 6], [/carbonates?/, 5], [/heat.*carbonate|carbonate.*heat/, 9], [/limewater|lime water/, 7]],
  set: { c: { label: 'Carbonate', of: Object.fromEntries(Object.entries(CB).map(([k, x]) => [k, x[0]])), start: 'ca' }, T: { label: 'Furnace', min: 400, max: 1500, step: 20, unit: ' °C', start: 700 } }, hold: ['c'], button: 'Heat it', time: 1200, need: 3,
  tip: 'Cloudy limewater means that carbon dioxide is coming off.',
  model: v => ({ yes: v.T >= CB[v.c][1] }), read: (v, m) => ({ c: CB[v.c][0], T: v.T, r: m.yes ? 'Turns cloudy' : 'Stays clear' }), said: r => `At ${r.T} °C the limewater ${r.r.toLowerCase()}.`, cols: [['c', 'Carbonate'], ['T', 'Temperature, °C'], ['r', 'Limewater']], sweep: v => [-200, -100, -40, 0, 60].map(d => ({ T: Math.max(400, Math.min(1500, CB[v.c][1] + d)) })),
  decide: { title: 'Explain the trend', q: 'Test all four carbonates. Why does barium carbonate need the highest temperature?', options: ['Its large metal ion pulls less on the carbonate ion', 'It holds more carbonate ions', 'Barium ions have a bigger charge', 'It has no carbon in it'], right: 0, why: 'All four metal ions have a 2+ charge. A small ion such as Mg²⁺ distorts the carbonate ion strongly and helps it to break up. Ba²⁺ is much larger, so it does this least.' },
  limits: 'Each carbonate has one sharp temperature here, taken from rounded data-book values. In a real furnace the gas comes off slowly over a range, and books give different values. A Bunsen burner cannot reach the higher temperatures.',
  scene: (v, m, u, last) => {
    const t = last ? 1 : u, x = CB[v.c], h = (v.T - 400) / 1100, glow = `rgb(${Math.round(90 + 165 * h)},${Math.round(35 + 130 * h * h)},${Math.round(25 + 60 * h * h)})`; let s = art.bench + `<rect x="50" y="210" width="240" height="190" rx="12" fill="#6f7a80"/><rect x="76" y="240" width="188" height="110" rx="8" fill="${t ? glow : '#2a2320'}"/><path d="M110 340h120l-14-34h-92z" fill="#e6eaec"/><path d="M124 306q46-34 92 0z" fill="#fff"/><path d="M170 240V150H410V300" fill="none" stroke="#dfeaec" stroke-width="10"/>`;
    s += art.tube(382, 200, 200, .6, m.yes && t > .5 ? '#f1f1ec' : '#cfe6ee', 60); if (m.yes && t > .2 && !last) for (let i = 0; i < 6; i++) s += `<circle cx="${404 + (i * 13) % 24}" cy="${360 - (i * 31 + u * 200) % 70}" r="5" fill="#fff" stroke="#8fa3a8"/>`;
    return s + art.text(170, 60, x[0], 21, 'middle') + art.text(170, 88, `Metal ion ${x[2]}, radius ${x[3]} pm`, 16, 'middle') + art.text(170, 385, `${v.T} °C`, 20, 'middle') + art.text(460, 250, 'Limewater', 16) + (last ? art.text(460, 300, last.r, 19) : '');
  },
  quiz: () => [
    [1, 'Which gas turns limewater cloudy?', 'Carbon dioxide', ['Oxygen', 'Hydrogen', 'Nitrogen'], 'It makes a white solid, calcium carbonate.', {}],
    [2, 'What solid is left when calcium carbonate breaks down?', 'Calcium oxide', ['Calcium', 'Calcium hydroxide', 'Carbon'], 'CaCO₃ → CaO + CO₂', { c: 'ca', T: 1000 }],
    [2, 'Which of these breaks down at the lowest temperature?', 'Magnesium carbonate', ['Calcium carbonate', 'Strontium carbonate', 'Barium carbonate'], 'Its metal ion is the smallest.', { c: 'mg' }],
    [3, 'What happens to the stability of the carbonates down group 2?', 'It increases', ['It decreases', 'It stays the same', 'It falls to zero'], 'The metal ions get larger.', { c: 'ba' }],
    [4, 'What mass of CO₂ comes from 10.0 g of CaCO₃? (Ca = 40, C = 12, O = 16)', '4.4 g', ['5.6 g', '10.0 g', '2.2 g'], '10.0 g is 0.10 mol, and 0.10 × 44 = 4.4 g.', { c: 'ca' }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
