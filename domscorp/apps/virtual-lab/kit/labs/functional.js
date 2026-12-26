(function (Kit) {
const { round, slip, art } = Kit;
const CP = { hexane: ['Hexane', { br: 0, na: 0, cb: 0, ox: 0 }], hexene: ['Hexene', { br: 1, na: 0, cb: 0, ox: 1 }], ethanol: ['Ethanol', { br: 0, na: 1, cb: 0, ox: 1 }], acid: ['Ethanoic acid', { br: 0, na: 1, cb: 1, ox: 0 }], x: ['Liquid X', { br: 0, na: 1, cb: 0, ox: 1 }] }, RG = { br: ['Bromine water', '#d9822b', '#eef4f4', 'Turns colourless', 'Stays orange'], na: ['A tiny piece of sodium', '#dfeaec', '#dfeaec', 'Fizzes', 'No bubbles'], cb: ['Sodium carbonate', '#e8eef0', '#e8eef0', 'Fizzes', 'No bubbles'], ox: ['Acidified purple manganate(VII), warm', '#8a2be2', '#f0e9f4', 'Turns colourless', 'Stays purple'] };
Kit.add({
  id: 'functional', name: 'Name that liquid', subject: 'Chemistry', year: 1, code: '1.3.2.CS1', from: 'Chemistry learner material, SHS 1, classes of organic compounds; SHS 2, Activities 8.8, 8.16 and 8.19',
  finds: 'Use four tests to find the family of an organic liquid.', wall: ['#3f4a1f', '#272e13'],
  aim: 'Four clear liquids look the same. Which tests tell an alkane, an alkene, an alkanol and an acid apart?',
  steps: ['Test each known liquid.', 'Test liquid X with the same reagents.', 'Name the family of X.'],
  words: [[/functional group/, 10], [/classes of organic/, 9], [/homologous/, 8], [/test for (an )?(alkene|alkanol|alcohol|alkanoic|carboxylic)/, 9], [/\balkan(e|ol|oic)/, 5], [/distinguish.*(alk|ethanol|ethene)/, 7]],
  set: { s: { label: 'Liquid', of: Object.fromEntries(Object.entries(CP).map(([k, x]) => [k, x[0]])), start: 'hexene' }, r: { label: 'Add', of: Object.fromEntries(Object.entries(RG).map(([k, x]) => [k, x[0]])), start: 'br' } }, button: 'Add the reagent', time: 1000, need: 4,
  tip: 'Test X with all four reagents before you decide.',
  model: v => ({ yes: CP[v.s][1][v.r] }), read: (v, m) => ({ s: CP[v.s][0], r: RG[v.r][0].split(',')[0].replace('A tiny piece of s', 'S').replace('Acidified purple m', 'M'), o: RG[v.r][m.yes ? 3 : 4] }), said: r => `${r.s}: ${r.o.toLowerCase()}.`, cols: [['s', 'Liquid'], ['r', 'Reagent'], ['o', 'Result']], sweep: () => Object.keys(CP).flatMap(s => Object.keys(RG).map(r => ({ s, r }))),
  decide: { title: 'What family does liquid X belong to?', q: 'Compare its four results with the known liquids.', options: ['Alkane', 'Alkene', 'Alkanol', 'Alkanoic acid'], right: 2, why: 'X fizzes with sodium but not with sodium carbonate, so it has an OH group but is not an acid. It also removes the purple colour, as ethanol does.' },
  limits: 'The liquids are pure and dry. Water also fizzes with sodium, so a wet sample gives a false result. Sodium and bromine are dangerous, so only a teacher should use them.',
  scene: (v, m, u, last) => {
    const g = RG[v.r], t = last ? 1 : u, fizz = m.yes && (v.r === 'na' || v.r === 'cb') && t > 0; let s = art.bench + '<path d="M170 250h170v16H170zM170 350h170v16H170z" fill="#a5672f"/><path d="M176 250v166h14V250zM320 250v166h14V250z" fill="#8a5426"/>', after = m.yes ? g[2] : g[1]; s += art.tube(225, 90, 300, .55, t ? (t > .6 || !m.yes ? after : g[1]) : '#e6eef0', 60);
    if (fizz) for (let i = 0; i < 16; i++) s += `<circle cx="${236 + (i * 23) % 40}" cy="${232 + (i * 31 + (last ? 0 : u * 120)) % 130}" r="${3 + i % 3}" fill="#fff" stroke="#8fa3a8"/>`; if (v.r === 'na' && t && !(last && m.yes)) s += '<circle cx="255" cy="226" r="8" fill="#c3ccd2" stroke="#59646b" stroke-width="2"/>';
    return s + art.text(255, 66, CP[v.s][0], 22, 'middle') + art.text(390, 150, 'Added:', 15) + g[0].split(', ').map((q, i) => art.text(390, 176 + i * 24, q.length > 22 ? q.replace('Acidified purple manganate(VII)', 'Purple manganate(VII)') : q, 16)).join('') + (last ? art.text(390, 260, g[m.yes ? 3 : 4], 21) : '');
  },
  quiz: () => [
    [1, 'Which group of atoms is found in all alkanols?', '–OH', ['–COOH', 'C=C', '–NH₂'], 'It is called the hydroxyl group.', { s: 'ethanol' }],
    [2, 'Which reagent tells ethanoic acid from ethanol?', 'Sodium carbonate', ['Sodium', 'Water', 'Hexane'], 'Only the acid gives carbon dioxide.', { s: 'acid', r: 'cb' }],
    [2, 'What is the general formula of the alkanes?', 'CₙH₂ₙ₊₂', ['CₙH₂ₙ', 'CₙH₂ₙ₋₂', 'CₙH₂ₙ₊₁OH'], 'Methane, CH₄, fits with n = 1.', { s: 'hexane' }],
    [3, 'Which gas is made when sodium is added to ethanol?', 'Hydrogen', ['Carbon dioxide', 'Oxygen', 'Ethene'], 'The hydrogen comes from the OH group.', { s: 'ethanol', r: 'na' }],
    [4, 'What does acidified manganate(VII) change ethanol into?', 'Ethanoic acid', ['Ethene', 'Ethane', 'Ethyl ethanoate'], 'It is an oxidising agent.', { s: 'ethanol', r: 'ox' }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
