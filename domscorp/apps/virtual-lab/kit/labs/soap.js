(function (Kit) {
const { round, slip, art } = Kit;
const FA = { palm: ['Palm oil', 200, '#e07a1f'], shea: ['Shea butter', 183, '#efe3ae'], coco: ['Coconut oil', 257, '#f4f3ea'], nut: ['Groundnut oil', 191, '#e8cf62'] };
Kit.add({
  id: 'soap', name: 'Turn oil into soap', subject: 'Chemistry', year: 3, code: '3.3.2.CS1', from: 'Chemistry learner material, SHS 3, Activities 6.8 and 6.9',
  finds: 'Find how much alkali an oil needs, and the mass of its molecules.', wall: ['#6b4423', '#432912'],
  aim: 'Boil an oil with alkali and you get soap. How much alkali does each gram of oil need?',
  steps: ['Choose an oil.', 'Measure the alkali used by different masses.', 'Use the gradient to compare oils.'],
  words: [[/\bsoaps?\b/, 10], [/saponif/, 10], [/fats? and oils?|\btriglycerides?\b/, 9], [/palm oil|shea butter|coconut oil|groundnut oil/, 9], [/\bglycerol\b/, 8]],
  set: { o: { label: 'Oil', of: Object.fromEntries(Object.entries(FA).map(([k, x]) => [k, x[0]])), start: 'palm' }, m: { label: 'Mass of oil', min: .5, max: 5, step: .5, unit: ' g', dp: 1, start: 2 } }, hold: ['o'], button: 'Boil with alkali', time: 1600,
  tip: 'The alkali is potassium hydroxide, KOH. Oil + 3KOH → glycerol + soap.',
  model: v => ({ k: FA[v.o][1] * v.m }), read: (v, m) => ({ n: FA[v.o][0], m: v.m, k: round(m.k + slip(9), 0) }), cols: [['n', 'Oil'], ['m', 'Oil, g', 1], ['k', 'KOH used, mg']],
  x: { k: 'm', label: 'Mass of oil, g', name: 'mass', max: 5.5, step: 1 }, y: { k: 'k', label: 'KOH used, mg', max: 1400, step: 200 }, sweep: () => [.5, 1, 2, 3, 4, 5].map(m => ({ m })),
  found: f => `Gradient = <strong>${f.m.toFixed(0)} mg of KOH for each gram</strong>. This is the saponification value.`,
  ask: { title: 'How heavy is one oil molecule?', q: 'One mole of oil needs 3 moles of KOH, which is 3 × 56.1 g. What is the average <strong>molar mass</strong> of your oil?', unit: 'g/mol', tol: .04, right: f => 168300 / f.m, well: () => 'Oils with shorter chains have lighter molecules, so each gram needs more alkali.', work: f => `<p>3 × 56.1 g = 168.3 g = 168 300 mg of KOH for one mole of oil</p><p>Molar mass = 168 300 ÷ ${f.m.toFixed(1)} = <strong>${(168300 / f.m).toFixed(0)} g/mol</strong></p>`, slips: [[f => 56100 / f.m, 'Each oil molecule has three ester groups, so it needs three KOH.']] },
  exact: v => 168300 / FA[v.o][1],
  limits: 'The saponification values are typical ones. Natural oils vary. In a real test the leftover alkali is found by titration with acid. Hot alkali burns skin and eyes.',
  scene: (v, m, u, last) => {
    const t = last ? 1 : u, x = FA[v.o], h = 18 + v.m * 9; let s = art.bench + '<path d="M120 416V330M320 416V330M110 330h220" stroke="#8a9097" stroke-width="9" fill="none"/>' + (t > 0 && t < 1 ? `<path d="M220 408q-28-24 0-${66 + 5 * Math.sin(u * 60)} 28 42 0 ${66 + 5 * Math.sin(u * 60)}z" fill="#ff9a3c"/>` : '');
    const top = 318 - 90, foam = 34 * t; s += `<rect x="142" y="${top}" width="156" height="94" rx="6" fill="#dfeef2" fill-opacity=".9"/><rect x="142" y="${top - h * (1 - t)}" width="156" height="${h * (1 - t)}" fill="${x[2]}"/>`; if (t) { s += `<rect x="142" y="${top - foam}" width="156" height="${foam + 8}" fill="#fbf6e6"/>`; for (let i = 0; i < 16 * t; i++) s += `<circle cx="${152 + (i * 37) % 136}" cy="${top - foam + (i * 11) % 14}" r="${6 + i % 4}" fill="#fffdf5" stroke="#e3dcc4"/>`; }
    s += '<path d="M140 130v182q0 12 12 12h136q12 0 12-12V130" fill="none" stroke="#fff" stroke-width="5"/>' + `<path d="M${236 + (t < 1 ? 20 * Math.sin(u * 40) : 0)} 300L270 90" stroke="#dfeaec" stroke-width="7" stroke-linecap="round"/>`;
    return s + art.text(360, 100, `${v.m.toFixed(1)} g of ${x[0].toLowerCase()}`, 19) + art.text(360, 126, 'with potassium hydroxide', 16) + art.screen(360, 160, 180, (last ? last.k : Math.round(m.k * t)) + ' mg', 'KOH used') + (last ? '<rect x="370" y="300" width="130" height="62" rx="14" fill="#fbf1cf"/>' + art.text(435, 339, 'SOAP', 22, 'middle', '#b98b2c', 800) + art.text(360, 390, 'and glycerol in the water', 16) : art.text(360, 320, t ? 'The oil layer is going.' : 'Oil floats on the alkali.', 17));
  },
  quiz: () => [
    [1, 'What are the products when a fat reacts with alkali?', 'Soap and glycerol', ['Sugar and water', 'Alcohol and oxygen', 'Acid and salt water'], 'The reaction is called saponification.', {}],
    [2, 'What group joins the parts of a fat molecule?', 'Ester', ['Amide', 'Ketone', 'Ether'], 'A fat has three ester groups.', {}],
    [2, 'Why does soap clean grease?', 'One end of it mixes with water and the other with grease', ['It dissolves glass', 'It is a strong acid', 'It heats the water'], 'The grease is lifted off in tiny drops.', {}],
    [3, 'Which oil has the smallest molecules on average?', 'Coconut oil', ['Palm oil', 'Shea butter', 'Groundnut oil'], 'It uses the most alkali for each gram.', { o: 'coco' }],
    [4, 'Why does soap form scum in hard water?', 'Calcium ions make an insoluble salt with it', ['Hard water is acidic', 'Hard water has no oxygen', 'Glycerol turns solid'], 'Soapless detergents do not form scum.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
