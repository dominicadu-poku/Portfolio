(function (Kit) {
const { round, slip, art } = Kit;
const HA = { cl: ['Chloride', 'White', '#f7f7f4', 'dil'], br: ['Bromide', 'Cream', '#f0e2b0', 'conc'], i: ['Iodide', 'Yellow', '#e9d24a', 'none'], x: ['Solution X', 'Cream', '#f0e2b0', 'conc'] }, does = (k, n) => n === 'agno' ? true : HA[k][3] === 'dil' || HA[k][3] === n;
Kit.add({
  id: 'halide', name: 'Silver nitrate test', subject: 'Chemistry', year: 2, code: '2.2.1.CS2', from: 'Chemistry learner material, SHS 2, halogens and halides (the activity is our own)',
  finds: 'Name an unknown halide from its precipitate.', wall: ['#4a3f2a', '#2c2517'],
  aim: 'Silver nitrate gives a solid with chloride, bromide and iodide ions. The colours look alike, so how can you be sure?',
  steps: ['Add silver nitrate and look at the solid.', 'Add ammonia to a fresh sample of the solid.', 'Name the ion in solution X.'],
  words: [[/silver (nitrate|chloride|bromide|iodide|halide)/, 10], [/test for (a |an )?(chloride|bromide|iodide|halide)/, 10], [/\bhalide ions?\b/, 9], [/precipitate/, 4]],
  set: { s: { label: 'Solution', of: Object.fromEntries(Object.entries(HA).map(([k, x]) => [k, x[0]])), start: 'cl' }, n: { label: 'Do this', of: { agno: 'Add silver nitrate', dil: 'Then add dilute ammonia', conc: 'Then add concentrated ammonia' }, start: 'agno' } }, button: 'Do the test', time: 1200, need: 4,
  tip: 'Nitric acid is added first, so that carbonates do not give a false result.',
  model: v => ({ yes: does(v.s, v.n) }), read: (v, m) => ({ s: HA[v.s][0], n: { agno: 'Silver nitrate', dil: 'Dilute ammonia', conc: 'Concentrated ammonia' }[v.n], r: v.n === 'agno' ? HA[v.s][1] + ' solid' : m.yes ? 'Solid dissolves' : 'Solid stays' }), said: r => `${r.s}, ${r.n.toLowerCase()}: ${r.r.toLowerCase()}.`, cols: [['s', 'Solution'], ['n', 'Added'], ['r', 'Result']], sweep: () => Object.keys(HA).flatMap(s => ['agno', 'dil', 'conc'].map(n => ({ s, n }))),
  decide: { title: 'Which ion is in solution X?', q: 'Use the colour and both ammonia tests.', options: ['Chloride', 'Bromide', 'Iodide', 'Carbonate'], right: 1, why: 'The solid is cream. It stays in dilute ammonia but dissolves in concentrated ammonia, which fits silver bromide.' },
  limits: 'Each solid either dissolves fully or not at all here. Real silver bromide dissolves slowly. Silver solids also darken in light. Silver nitrate stains skin, and concentrated ammonia needs a fume cupboard.',
  scene: (v, m, u, last) => {
    const t = last ? 1 : u, x = HA[v.s], ag = v.n === 'agno', cloud = ag ? t : m.yes ? 1 - t : 1; let s = art.bench + '<path d="M150 300h210v16H150z" fill="#a5672f"/><path d="M156 300v116h14V300zM340 300v116h14V300z" fill="#8a5426"/>' + art.tube(215, 100, 290, .6, '#dcecf2', 76);
    if (cloud > .03) s += `<path d="M219 ${352 - 60 * cloud}v0q34 12 68 0V352a34 34 0 0 1-68 0z" fill="${x[2]}" fill-opacity="${Math.min(1, cloud + .2)}"/>`; if (ag && t > 0 && t < 1) for (let i = 0; i < 12; i++) s += `<circle cx="${226 + (i * 17) % 54}" cy="${230 + (i * 23 + u * 90) % 80}" r="4" fill="${x[2]}"/>`;
    if (t > 0 && t < .6) s += `<circle cx="253" cy="${90 + t * 220}" r="6" fill="#e8f3f7"/>`; s += '<path d="M244 20h18v44l-6 14h-6l-6-14z" fill="#dfeef2" fill-opacity=".8" stroke="#fff" stroke-width="2"/>';
    return s + art.text(390, 130, x[0], 22) + art.text(390, 158, ag ? 'with nitric acid' : `${x[1]} solid already made`, 16) + art.text(278, 48, { agno: 'Silver nitrate', dil: 'Dilute ammonia', conc: 'Concentrated ammonia' }[v.n], 17) + (last ? art.text(390, 240, last.r, 22) : '');
  },
  quiz: () => [
    [1, 'What colour is silver chloride?', 'White', ['Yellow', 'Blue', 'Black'], 'It slowly turns grey in light.', { s: 'cl', n: 'agno' }],
    [2, 'Why is dilute nitric acid added first?', 'To remove carbonate ions', ['To dissolve the halide', 'To make the solid yellow', 'To cool the tube'], 'Silver carbonate is also a pale solid and would confuse the test.', {}],
    [2, 'Which solid dissolves in dilute ammonia?', 'Silver chloride', ['Silver bromide', 'Silver iodide', 'All three'], 'The others need concentrated ammonia or do not dissolve.', { s: 'cl', n: 'dil' }],
    [3, 'What is the ionic equation for the test on iodide?', 'Ag⁺ + I⁻ → AgI', ['Ag + I → AgI', 'Ag⁺ + NO₃⁻ → AgNO₃', '2Ag + I₂ → 2AgI'], 'The other ions only watch.', { s: 'i', n: 'agno' }],
    [4, 'Why should hydrochloric acid not be used in place of nitric acid?', 'It adds chloride ions, which give a white solid', ['It is too weak', 'It dissolves silver iodide', 'It is an alkali'], 'You would get a positive result every time.', { s: 'x' }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
