(function (Kit) {
const { round, slip, art } = Kit;
const OI = { palm: ['Palm oil', 53, 35, 36], ground: ['Groundnut oil', 93, 3, 36], sun: ['Sunflower oil', 130, -17, 36], coco: ['Coconut oil', 9, 25, 27] };
Kit.add({
  id: 'margarine', name: 'Turn oil into margarine', subject: 'Chemistry', year: 2, code: '2.3.1.CS1', from: 'Chemistry learner material, SHS 2, alkenes (the activity is our own)',
  finds: 'Add hydrogen to an oil and see it become solid.', wall: ['#5a4a22', '#372c12'],
  aim: 'Vegetable oil is liquid, but margarine is solid. What does hydrogen do to the oil?',
  steps: ['Choose the oil.', 'Change the volume of hydrogen.', 'Measure how many double bonds are left.'],
  words: [[/margarine|hydrogenat/, 13], [/(palm|groundnut|vegetable|coconut|sunflower) oil/, 8], [/iodine (value|number)/, 11], [/(un)?saturated (fat|oil)/, 10], [/nickel catalyst/, 9]],
  set: { o: { label: 'Oil', of: Object.fromEntries(Object.entries(OI).map(([k, x]) => [k, x[0]])), start: 'ground' }, V: { label: 'Hydrogen for 100 g of oil', min: 0, max: 8, step: .25, unit: ' dm³', dp: 2, start: 3 } }, hold: ['o'], button: 'Pass the hydrogen', time: 1300,
  tip: 'The oil is at 180 °C with a nickel catalyst. The iodine value counts the double bonds: grams of iodine for 100 g of oil.',
  model: v => { const [, I] = OI[v.o], left = Math.max(0, I - v.V / 24 * 253.8), f = left / I; return { left, m: 60 - (60 - OI[v.o][2]) * f, solid: 60 - (60 - OI[v.o][2]) * f > 32, over: v.V / 24 * 253.8 > I }; }, read: (v, m) => ({ V: v.V, I: Math.max(0, round(m.left + (m.over ? 0 : slip(.1 + .006 * OI[v.o][1])), 1)), s: m.solid ? 'Solid' : 'Liquid', skip: m.over }), cols: [['V', 'Hydrogen, dm³', 2], ['I', 'Iodine value', 1], ['s', 'At 28 °C']],
  x: { k: 'V', label: 'Hydrogen, dm³', name: 'hydrogen', max: 9, step: 1 }, y: { k: 'I', label: 'Iodine value', least: 40 }, sweep: v => { const M = OI[v.o][1] * 24 / 253.8; return [0, .25, .5, .75, 1.5, 3, 5, 8].filter(x => x < M).map(V => ({ V })); },
  found: f => `Each dm³ of hydrogen lowers the iodine value by <strong>${(-f.m).toFixed(1)}</strong>, because H₂ adds across the C=C bonds.`,
  ask: { title: 'Saturate the oil', q: 'How much hydrogen would remove <strong>all</strong> the double bonds in 100 g of this oil?', unit: 'dm³', tol: .06, abs: .12, right: f => -f.c / f.m, well: () => 'Factories stop earlier than this, so that the margarine stays soft enough to spread.', work: f => `<p>The line reaches zero at ${f.c.toFixed(1)} ÷ ${(-f.m).toFixed(2)} = <strong>${(-f.c / f.m).toFixed(2)} dm³</strong></p>` },
  exact: v => OI[v.o][1] * 24 / 253.8, close: .3,
  limits: 'The melting points are rough, because a natural oil is a mixture. Part-hydrogenated oils can contain trans fats, which harm the heart, so many countries now limit them.',
  scene: (v, m, u, last) => { const t = last ? 1 : u, sol = last && m.solid; let b = ''; if (t && !last) for (let i = 0; i < 16; i++) b += `<circle cx="${130 + (i * 37) % 150}" cy="${370 - (i * 23 + t * 400) % 130}" r="5" fill="#fff" fill-opacity=".7"/>`; let c = ''; const n = Math.round(m.left / 130 * 6); for (let i = 0; i < 9; i++) c += `<path d="M${350 + i * 24} ${330 + (i % 2 ? -14 : 14)}L${374 + i * 24} ${330 + (i % 2 ? 14 : -14)}" stroke="#fff" stroke-width="4"/>` + (i % 2 === 0 && i / 2 < Math.min(4, n) ? `<path d="M${352 + i * 24} 353L${376 + i * 24} 329" stroke="#ff8a3c" stroke-width="4"/>` : ''); return art.bench + `<path d="M92 250h226v148q0 12-12 12H104q-12 0-12-12z" fill="${sol ? '#fff0b0' : '#e8b72a'}" fill-opacity="${sol ? 1 : .85}"/>` + (sol ? '<path d="M92 252q20-16 44-4t48-6 50 6 84 2v14H92z" fill="#fff6cf"/>' : '') + '<path d="M90 160v240q0 14 14 14h202q14 0 14-14V160" fill="none" stroke="#fff" stroke-width="5"/>' + `<path d="M20 90H200V380H240" fill="none" stroke="#cfeaf5" stroke-width="9"/>` + b + art.text(24, 74, 'Hydrogen', 16) + art.text(24, 40, `${OI[v.o][0]} with ${v.V.toFixed(2)} dm³ of hydrogen`, 20) + art.screen(390, 90, 150, last ? last.I.toFixed(1) : '?', 'Iodine value') + art.text(390, 206, last ? (m.solid ? 'Solid at 28 °C' : 'Liquid at 28 °C') : '', 20) + art.text(390, 234, last && m.over ? 'All the double bonds are gone' : '', 15) + c + art.text(350, 386, 'Orange: double bonds left (sketch)', 14); },
  quiz: () => [
    [1, 'What does unsaturated mean for an oil?', 'It has C=C double bonds', ['It has no hydrogen', 'It has water in it', 'It is always solid'], 'Hydrogen can still be added.', { o: 'sun' }],
    [2, 'Which catalyst is used to add hydrogen to oils?', 'Nickel', ['Platinum black only', 'Iron(III) chloride', 'Sulfuric acid'], 'The gas and the oil meet on its surface.', {}],
    [2, 'Which oil needs the most hydrogen to become saturated?', 'The one with the highest iodine value', ['The one with the lowest iodine value', 'The heaviest one', 'The palest one'], 'It has the most double bonds.', { o: 'sun' }],
    [3, 'How many moles of hydrogen react with 1 mole of an oil that has 3 double bonds?', '3', ['1', '6', '1.5'], 'One H₂ adds to each C=C.', {}],
    [4, 'Why do saturated fats melt at a higher temperature than oils?', 'Their straight chains pack closely together', ['They have stronger C–H bonds', 'They contain metal', 'Their molecules are ions'], 'A cis double bond puts a bend in the chain.', { o: 'coco', V: .5 }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
