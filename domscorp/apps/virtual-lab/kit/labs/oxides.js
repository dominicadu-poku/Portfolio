(function (Kit) {
const { round, slip, art } = Kit;
const OX = { na: ['Sodium oxide, Na₂O', 14, 'Basic', 1, 0, '#f3f1e6', 'Dissolves'], mg: ['Magnesium oxide, MgO', 10, 'Basic', 1, 0, '#fff', 'Dissolves slightly'], al: ['Aluminium oxide, Al₂O₃', 7, 'Amphoteric', 1, 1, '#f7f7f7', 'Does not dissolve'], si: ['Silicon dioxide, SiO₂', 7, 'Acidic', 0, 1, '#e6d2ad', 'Does not dissolve'], p: ['Phosphorus(V) oxide, P₄O₁₀', 2, 'Acidic', 0, 1, '#fff', 'Dissolves, fizzing with heat'], s: ['Sulfur trioxide, SO₃', 1, 'Acidic', 0, 1, '#f1f1ea', 'Dissolves violently'] };
Kit.add({
  id: 'oxides', name: 'Oxides across period 3', subject: 'Chemistry', year: 2, code: '2.2.1.CS1', from: 'Chemistry learner material, SHS 2, Activity 5.4',
  finds: 'Test oxides from sodium to sulfur for acid and base behaviour.', wall: ['#3b4552', '#232a33'],
  aim: 'Go across period 3 from sodium to sulfur. How do the oxides change from basic to acidic?',
  steps: ['Add each oxide to water and read the pH.', 'Try the same oxide in acid and in alkali.', 'Sort the oxides.'],
  words: [[/period (3|three)/, 9], [/\boxides?\b/, 6], [/amphoteric/, 10], [/(basic|acidic) oxide/, 9], [/aluminium oxide/, 6]],
  set: { o: { label: 'Oxide', of: Object.fromEntries(Object.entries(OX).map(([k, x]) => [k, x[0]])), start: 'na' }, t: { label: 'Add it to', of: { w: 'Water with universal indicator', a: 'Warm dilute acid', b: 'Hot strong alkali' }, start: 'w' } }, button: 'Add the oxide', time: 1100, need: 6,
  tip: 'An oxide that reacts with acid is behaving as a base. One that reacts with alkali is behaving as an acid.',
  model: v => ({ pH: OX[v.o][1], ok: v.t === 'a' ? OX[v.o][3] : v.t === 'b' ? OX[v.o][4] : 0 }), read: (v, m) => ({ o: OX[v.o][0], t: { w: 'Water', a: 'Acid', b: 'Alkali' }[v.t], r: v.t === 'w' ? `${OX[v.o][6]}, pH ${m.pH}` : m.ok ? 'Reacts and dissolves' : 'No reaction' }), said: r => `${r.o} in ${r.t.toLowerCase()}: ${r.r.replace(/^[A-Z]/, c => c.toLowerCase())}.`, cols: [['o', 'Oxide'], ['t', 'Added to'], ['r', 'Result']], sweep: () => Object.keys(OX).flatMap(o => ['w', 'a', 'b'].map(t => ({ o, t }))),
  decide: { title: 'Find the oxide with two sides', q: 'Which oxide reacts with both acid and alkali?', options: ['Sodium oxide', 'Magnesium oxide', 'Aluminium oxide', 'Sulfur trioxide'], right: 2, why: 'Aluminium oxide is amphoteric. It sits between the basic metal oxides on the left and the acidic non-metal oxides on the right.' },
  limits: 'The pH values are typical for a small amount of oxide. Real values depend on how much you add. Sodium oxide, phosphorus(V) oxide and sulfur trioxide are dangerous with water. Al₂O₃ and SiO₂ react slowly in a real lab.',
  scene: (v, m, u, last) => {
    const x = OX[v.o], t = last ? 1 : u, w = v.t === 'w', gone = w ? !/not/.test(x[6]) : m.ok, col = w ? (t > .5 ? art.ph(m.pH) : art.ph(7)) : v.t === 'a' ? '#dcecf2' : '#e3e0f4', y = 60 + Math.min(1, t / .4) * 316, size = gone ? Math.max(0, 1 - Math.max(0, t - .4) / .6) : 1; let s = art.bench + art.beaker(130, 150, 230, 250, .7, col, .9);
    if (size > .05 || !t) s += t < .4 ? `<path d="M225 ${y - 14 > 60 ? y - 14 : 60}h40l8 22h-56z" fill="${x[5]}" stroke="#8a9097" stroke-width="1.500"/>` : `<path d="M${245 - 46 * size} 395q${46 * size}-${40 * size} ${92 * size} 0z" fill="${x[5]}" stroke="#8a9097" stroke-width="1.500"/>`;
    s += art.text(245, 40, x[0], 20, 'middle') + (w ? Array.from({ length: 14 }, (_, i) => `<rect x="450" y="${70 + i * 22}" width="50" height="22" fill="${art.ph(i + 1)}"/>` + art.text(442, 87 + i * 22, i + 1, 14, 'end')).join('') + (last ? `<path d="M506 ${81 + (m.pH - 1) * 22}l18-10v20z" fill="#fff"/>` + art.text(530, 87 + (m.pH - 1) * 22, 'pH ' + m.pH, 18) : '') : art.text(385, 200, v.t === 'a' ? 'Dilute acid, warm' : 'Strong alkali, hot', 18) + (last ? art.text(385, 240, m.ok ? 'Reacts and dissolves' : 'No reaction', 19) : ''));
    return s;
  },
  quiz: () => [
    [1, 'Metal oxides are usually what type?', 'Basic', ['Acidic', 'Neutral', 'Organic'], 'Sodium oxide and magnesium oxide are examples.', { o: 'na' }],
    [2, 'What does amphoteric mean?', 'It reacts with both acids and bases', ['It dissolves in water', 'It has two colours', 'It reacts with nothing'], 'Aluminium oxide is the usual example.', { o: 'al', t: 'b' }],
    [2, 'What forms when phosphorus(V) oxide reacts with water?', 'Phosphoric acid', ['Phosphorus hydroxide', 'Phosphine', 'Phosphorus and oxygen'], 'P₄O₁₀ + 6H₂O → 4H₃PO₄', { o: 'p', t: 'w' }],
    [3, 'Silicon dioxide leaves water at pH 7. Why is it still called acidic?', 'It reacts with hot strong alkali', ['It reacts with dilute acid', 'It has a sour taste', 'It is a gas'], 'It does not dissolve in water, so water cannot show it.', { o: 'si', t: 'b' }],
    [4, 'How does the bonding in the oxides change from Na₂O to SO₃?', 'From ionic to covalent', ['From covalent to ionic', 'It stays ionic', 'It stays metallic'], 'The difference in electronegativity with oxygen gets smaller across the period.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
