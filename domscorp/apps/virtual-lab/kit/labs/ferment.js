(function (Kit) {
const { round, slip, art } = Kit;
const f0 = T => Math.exp(-(((T - 35) / (T < 35 ? 13 : 9)) ** 2));
Kit.add({
  id: 'ferment', name: 'Make ethanol by fermentation', subject: 'Chemistry', year: 2, code: '2.3.2.CS1', from: 'Chemistry learner material, SHS 2, alkanols (the activity is our own)',
  finds: 'Find the best temperature for yeast.', wall: ['#5a4a1c', '#372d0f'],
  aim: 'Yeast turns sugar into ethanol and carbon dioxide. Which temperature works best?',
  steps: ['Mix yeast with sugar solution.', 'Collect the gas for 30 minutes.', 'Repeat at other temperatures.'],
  words: [[/ferment/, 10], [/\byeast\b/, 9], [/palm wine|akpeteshie|\bbeer\b/, 8], [/(make|making|made|produc|prepar).*ethanol/, 8], [/\balkanols?\b|\bethanol\b/, 5]],
  set: { g: { label: 'Glucose', of: { 9: '9.0 g', 18: '18.0 g', 36: '36.0 g' }, start: '18' }, T: { label: 'Temperature', min: 5, max: 65, step: 5, unit: ' °C', start: 25 } }, hold: ['g'], curve: true, need: 6, button: 'Collect gas for 30 minutes', time: 1500,
  tip: 'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂. The gas volume shows how fast the yeast is working.',
  model: v => ({ V: 180 * f0(v.T) * +v.g / (+v.g + 12) }), read: (v, m) => ({ T: v.T, V: Math.max(0, round(m.V + slip(2.5), 0)) }), cols: [['T', 'Temperature, °C'], ['V', 'Gas in 30 minutes, cm³']],
  x: { k: 'T', label: 'Temperature, °C', name: 'temperature', max: 70, step: 10 }, y: { k: 'V', label: 'Carbon dioxide, cm³', max: 160, step: 20 }, sweep: () => [5, 15, 25, 30, 35, 40, 45, 55, 65].map(T => ({ T })),
  found: () => 'The rate rises to a peak near <strong>35 °C</strong> and then falls quickly.',
  ask: { title: 'How much ethanol?', q: v => `The mixture is left until <strong>all ${(+v.g).toFixed(1)} g of glucose</strong> has reacted. What mass of ethanol is made? (C = 12, H = 1, O = 16)`, unit: 'g', tol: .02, right: (f, v) => +v.g / 180 * 92, well: () => 'In practice fermentation stops at about 15% ethanol, because the ethanol kills the yeast. Distillation makes it stronger.', work: (f, v) => `<p>Moles of glucose = ${v.g} ÷ 180 = ${(+v.g / 180).toFixed(2)}</p><p>Moles of ethanol = 2 × ${(+v.g / 180).toFixed(2)} = ${(+v.g / 90).toFixed(2)}</p><p>Mass = ${(+v.g / 90).toFixed(2)} × 46 = <strong>${(+v.g / 90 * 46).toFixed(1)} g</strong></p>`, slips: [[(f, v) => +v.g / 180 * 46, 'One mole of glucose gives two moles of ethanol.']] },
  exact: v => +v.g / 180 * 92,
  limits: 'The curve has the usual shape for yeast, but the numbers are made up for this activity. Real yeasts differ. Air must be kept out, or the ethanol turns into ethanoic acid.',
  scene: (v, m, u, last) => {
    const t = last ? 1 : u, V = last ? last.V : m.V * t; let s = art.bench + '<rect x="50" y="250" width="230" height="150" rx="8" fill="#7fc3de" fill-opacity=".45" stroke="#fff" stroke-width="4"/>' + '<path d="M106 372l38-92h42l38 92q2 16-14 16h-90q-16 0-14-16z" fill="#d9b25c"/><path d="M144 190v88l-42 98q-2 18 14 18h98q16 0 14-18l-42-98v-88" fill="none" stroke="#fff" stroke-width="4"/><rect x="138" y="182" width="54" height="22" rx="4" fill="#a5672f"/><path d="M165 200V130H330V250" fill="none" stroke="#dfeaec" stroke-width="8"/>';
    if (t > 0 && t < 1) for (let i = 0; i < Math.ceil(m.V / 10); i++) s += `<circle cx="${124 + (i * 29) % 84}" cy="${378 - (i * 41 + u * 260) % 84}" r="4" fill="#fff" fill-opacity=".85"/>`;
    s += `<rect x="330" y="226" width="200" height="48" rx="4" fill="#eaf2f4" fill-opacity=".35" stroke="#fff" stroke-width="4"/><path d="M${332 + V * 1.1} 228v44" stroke="#1d2529" stroke-width="12"/><path d="M${338 + V * 1.1} 250H${Math.max(540, 420 + V * 1.1)}" stroke="#1d2529" stroke-width="7"/>`;
    return s + art.text(165, 50, 'Yeast and glucose, no air', 18, 'middle') + art.text(66, 276, `${v.T} °C`, 19) + art.screen(350, 110, 160, V.toFixed(0) + ' cm³', '') + art.text(430, 92, 'Carbon dioxide', 16, 'middle') + art.text(430, 320, `${(30 * t).toFixed(0)} minutes`, 20, 'middle') + (last && v.T > 50 ? art.text(430, 350, 'The heat has damaged the enzymes.', 15, 'middle') : last && v.T < 15 ? art.text(430, 350, 'Too cold. The yeast is slow.', 15, 'middle') : '');
  },
  quiz: () => [
    [1, 'Which gas is made in fermentation?', 'Carbon dioxide', ['Oxygen', 'Hydrogen', 'Methane'], 'It turns limewater cloudy.', {}],
    [2, 'Why does fermentation almost stop at 60 °C?', 'The enzymes in yeast are damaged', ['The glucose freezes', 'The ethanol burns', 'The gas dissolves'], 'Heat changes the shape of enzymes for good.', { T: 60 }],
    [2, 'How is ethanol separated from the mixture?', 'Fractional distillation', ['Filtration', 'Chromatography', 'Evaporation to dryness'], 'Ethanol boils at 78 °C, below water.', {}],
    [3, 'Why is air kept out?', 'Oxygen would turn the ethanol into ethanoic acid', ['Air cools the yeast', 'Air reacts with carbon dioxide', 'Air makes glucose heavier'], 'This is how wine turns to vinegar.', { T: 35 }],
    [4, 'What volume of CO₂ comes from 0.10 mol of glucose at room conditions? (24 dm³/mol)', '4.8 dm³', ['2.4 dm³', '24 dm³', '9.6 dm³'], '0.10 mol of glucose gives 0.20 mol of CO₂.', { g: '18' }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
