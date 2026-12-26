(function (Kit) {
const { round, slip, art } = Kit;
const FO = { yam: ['Yam', '#f3ead2', 1, 0, 0], honey: ['Honey', '#e0a02c', 0, 1, 0], egg: ['Egg white', '#f7f6ee', 0, 0, 1], milk: ['Milk', '#fbfaf3', 0, 1, 1], bean: ['Cooked beans', '#c79a6a', 1, 0, 1], sugar: ['Table sugar', '#fff', 0, 0, 0], x: ['Food X', '#efe2c0', 1, 1, 0] };
const TS = { iod: ['Iodine solution', '#c8791f', '#1d1a3c', 'Blue-black', 'Stays brown', 2, 'Starch'], ben: ["Benedict's solution, then heat", '#3a8fd8', '#b9431f', 'Brick red', 'Stays blue', 3, 'Reducing sugar'], biu: ['Biuret solution', '#8cc3ea', '#8a4fb8', 'Purple', 'Stays blue', 4, 'Protein'] };
Kit.add({
  id: 'foodtests', name: "What is in your food?", subject: 'Chemistry', year: 3, code: '3.3.2.CS2', from: 'Chemistry learner material, SHS 3, Activity 7.1',
  finds: 'Test foods for starch, sugar and protein.', wall: ['#2f4f35', '#1a2f1f'],
  aim: 'Starch and proteins are natural polymers. Which foods contain them?',
  steps: ['Choose a food and a test.', 'Watch for a colour change.', 'Work out what Food X contains.'],
  words: [[/food tests?|test.*(food|starch|protein|sugar)/, 10], [/\bstarch\b/, 8], [/benedict|biuret|fehling/, 10], [/\bproteins?\b/, 7], [/carbohydrates?|glucose test|reducing sugar/, 8], [/natural polymer/, 8]],
  set: { f: { label: 'Food', of: Object.fromEntries(Object.entries(FO).map(([k, x]) => [k, x[0]])), start: 'yam' }, t: { label: 'Test', of: Object.fromEntries(Object.entries(TS).map(([k, x]) => [k, x[0]])), start: 'iod' } }, button: 'Do the test', time: 1300, need: 5,
  tip: 'Each reagent looks for one kind of substance.',
  model: v => ({ yes: !!FO[v.f][TS[v.t][5]] }), read: (v, m) => ({ f: FO[v.f][0], t: TS[v.t][0].split(' ')[0], c: TS[v.t][m.yes ? 3 : 4], w: m.yes ? TS[v.t][6] : 'No ' + TS[v.t][6].toLowerCase() }), said: r => `${r.f}: ${r.c.toLowerCase()}. ${r.w} found.`, cols: [['f', 'Food'], ['t', 'Test'], ['c', 'Colour'], ['w', 'Shows']], sweep: () => Object.keys(FO).flatMap(f => Object.keys(TS).map(t => ({ f, t }))),
  decide: { title: 'What does Food X contain?', q: 'Use all three tests on Food X.', options: ['Starch only', 'Protein and sugar', 'Starch and a reducing sugar', 'Starch and protein'], right: 2, why: 'Iodine turns blue-black, which shows starch. Benedict’s solution turns brick red, which shows a reducing sugar. Biuret stays blue, so there is no protein.' },
  limits: "Each test gives a clear yes or no here. In real tests a little sugar gives green or yellow with Benedict's solution. Table sugar is sucrose, which is not a reducing sugar. Biuret solution harms skin.",
  scene: (v, m, u, last) => {
    const F = FO[v.f], T = TS[v.t], t = last ? 1 : u, hot = v.t === 'ben', mix = (a, b, k) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return `rgb(${A.map((x, i) => Math.round(x + (B[i] - x) * k)).join()})`; }, late = Math.max(0, (t - .4) / .6); let s = art.bench + (hot ? art.beaker(110, 230, 190, 170, .72, '#8fcbe6', .6) : '<path d="M110 300h190v16H110z" fill="#a5672f"/><path d="M116 300v116h14V300zM280 300v116h14V300z" fill="#8a5426"/>');
    s += art.tube(172, 100, 285, .5, t ? m.yes ? mix(T[1], T[2], late) : T[1] : '#f1efe4', 66); if (t > 0 && t < .4) s += `<circle cx="205" cy="${90 + t * 300}" r="7" fill="${T[1]}"/>`; s += `<path d="M197 14h16v54l-5 14h-6l-5-14z" fill="${T[1]}" stroke="#fff" stroke-width="2"/>`;
    s += `<circle cx="395" cy="120" r="42" fill="${F[1]}" stroke="#fff" stroke-width="3"/>` + art.text(450, 116, F[0], 21) + art.text(450, 140, 'mashed in water', 14) + art.text(230, 46, T[0].split(',')[0], 16);
    return s + (last ? `<rect x="354" y="210" width="44" height="44" rx="8" fill="${m.yes ? T[2] : T[1]}" stroke="#fff" stroke-width="3"/>` + art.text(412, 239, last.c, 21) + art.text(354, 292, last.w, 19) : t ? art.text(354, 239, hot ? 'Heating . . .' : 'Mixing . . .', 18) : '') + (hot ? art.text(320, 370, 'Hot water', 15) : '');
  },
  quiz: () => [
    [1, 'What colour does iodine turn with starch?', 'Blue-black', ['Brick red', 'Purple', 'Green'], 'This is a quick test for starch.', { f: 'yam', t: 'iod' }],
    [2, 'What small molecules join to make starch?', 'Glucose', ['Amino acids', 'Glycerol', 'Ethene'], 'Starch is a natural condensation polymer.', { f: 'yam' }],
    [2, 'What links the amino acids in a protein?', 'Peptide (amide) bonds', ['Ester bonds', 'Ionic bonds', 'Hydrogen bonds only'], 'Water is lost each time a bond forms.', { f: 'egg', t: 'biu' }],
    [3, "Why does table sugar give no change with Benedict's solution?", 'Sucrose is not a reducing sugar', ['It is not a sugar', 'It is a protein', 'It does not dissolve'], 'Boiling it with acid first splits it into glucose and fructose, which do react.', { f: 'sugar', t: 'ben' }],
    [4, "What happens to Cu²⁺ ions in Benedict's test?", 'They are reduced to copper(I) oxide', ['They are oxidised to Cu³⁺', 'They become blue copper sulfate', 'They turn into protein'], 'The brick red solid is Cu₂O.', { f: 'honey', t: 'ben' }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
