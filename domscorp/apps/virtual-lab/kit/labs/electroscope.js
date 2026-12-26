(function (Kit) {
const { round, slip, art } = Kit;
const ROD = { poly: ['Polythene rod, rubbed', -1, '#e9eef0'], perspex: ['Perspex rod, rubbed', 1, '#9fd3e6'], x: ['Rod X', 1, '#e0a14a'], hand: ['Uncharged metal, held', 0, '#aab4ba'] }, Q0 = { no: 0, neg: -1, pos: 1 };
const lean = v => { const q = Q0[v.e] * 30, r = ROD[v.r][1]; return Math.min(62, Math.abs(r ? q + r * 210 / (v.d + 3) : q * (1 - .9 / (v.d + 1)))); };
Kit.add({
  id: 'electroscope', name: 'Electroscope', subject: 'Physics', year: 1, code: '1.3.1.CS2', from: 'Physics learner material, SHS 1, Activities 6.1 and 6.13',
  finds: 'Find out if a rod has positive or negative charge.', wall: ['#5a2a6e', '#381a45'],
  aim: 'Bring rods near an electroscope. How can you tell which kind of charge a rod has?',
  steps: ['Charge the electroscope, or leave it uncharged.', 'Bring a rod near the cap and watch the leaf.', 'Decide what charge is on rod X.'],
  words: [[/electroscope/, 10], [/static|electrostatic/, 6], [/charge.*(rod|rub|positive|negative)|rub.*(rod|cloth)/, 7], [/like charges|unlike charges|repel|attract/, 5], [/\bcharged?\b/, 3], [/induction/, 3]],
  set: { e: { label: 'Electroscope', of: { no: 'Uncharged', neg: 'Charged negative', pos: 'Charged positive' }, start: 'no' }, r: { label: 'Bring near', of: Object.fromEntries(Object.entries(ROD).map(([k, x]) => [k, x[0]])), start: 'poly' }, d: { label: 'Distance from the cap', min: 3, max: 20, step: 1, unit: ' cm', start: 6 } }, button: 'Record the leaf', need: 3,
  tip: 'Rubbed polythene is negative. Rubbed perspex is positive. The rod does not touch the cap.',
  model: v => ({ a: lean(v), a0: Math.abs(Q0[v.e]) * 30 }), read: (v, m) => ({ el: { no: 'Uncharged', neg: 'Negative', pos: 'Positive' }[v.e], rod: ROD[v.r][0], d: v.d, a: round(m.a, 0), ch: Math.abs(m.a - m.a0) < 1.5 ? 'No clear change' : m.a > m.a0 ? 'Rises' : 'Falls' }),
  said: r => `The leaf ${r.ch === 'Rises' ? 'rises' : r.ch === 'Falls' ? 'falls' : 'hardly moves'}. This is now in the table.`,
  cols: [['el', 'Electroscope'], ['rod', 'Rod'], ['d', 'Distance, cm'], ['a', 'Leaf angle, °'], ['ch', 'Leaf']],
  sweep: () => ['no', 'neg', 'pos'].flatMap(e => ['poly', 'perspex', 'x', 'hand'].map(r => ({ e, r, d: 8 }))),
  decide: { title: 'What charge is on rod X?', q: 'Use a charged electroscope to find out. Which single result proves the answer?', options: ['Positive: the leaf of a positive electroscope rises', 'Negative: the leaf of a positive electroscope rises', 'Positive: the leaf of an uncharged electroscope rises', 'Positive: the leaf of a negative electroscope falls'], right: 0, why: 'Only a rise is a sure test, because only a like charge can cause it. An uncharged object can also make the leaf fall, and any charge makes an uncharged electroscope rise.' },
  limits: 'The leaf angles show the pattern and are not measured values. Damp air lets charge leak away, so a real test works best on a dry harmattan day.',
  scene: (v, m) => {
    const [, q, c] = ROD[v.r], y = 122 - v.d * 4.6, a = m.a * Math.PI / 180, net = Q0[v.e] * 30 + q * 210 / (v.d + 3), sg = net > 1 ? '+' : net < -1 ? '−' : ''; let s = art.bench + `<path d="M220 190h160v180H220z" fill="#fff" fill-opacity=".12" stroke="#fff" stroke-width="5"/><path d="M200 370h200v46H200z" fill="#6b4a2a"/><path d="M285 176h30v28h-30z" fill="#e0b14a"/>`;
    s += `<path d="M300 150V340" stroke="#d5b45a" stroke-width="9"/><ellipse cx="300" cy="146" rx="62" ry="9" fill="#d5b45a"/><path d="M304 240L${304 + 98 * Math.sin(a)} ${240 + 98 * Math.cos(a)}" stroke="#ffe27a" stroke-width="5"/>`;
    s += `<rect x="190" y="${y - 12}" width="240" height="20" rx="${v.r === 'hand' ? 3 : 10}" fill="${c}"/><path d="M425 ${y - 20}h70v36h-70q-10-18 0-36z" fill="#8d5a3a"/>`; for (let i = 0; i < 5; i++) if (q && v.r !== 'x') s += art.text(215 + i * 38, y + 5, q > 0 ? '+' : '−', 20, 'middle', '#1d2529', 800); if (v.r === 'x') s += art.text(292, y + 4, 'X', 18, 'middle', '#1d2529', 800);
    if (v.r !== 'x' && sg) for (let i = 0; i < 3; i++) s += art.text(286, 262 + i * 32, sg, 20, 'middle') + art.text(316 + (30 + i * 28) * Math.sin(a), 246 + (30 + i * 28) * Math.cos(a), sg, 20, 'middle');
    return s + art.screen(440, 200, 130, m.a.toFixed(0) + '°', 'Leaf angle') + art.text(60, 240, { no: 'Uncharged', neg: 'Charged −', pos: 'Charged +' }[v.e], 18) + art.text(60, 264, 'at the start', 15);
  },
  quiz: () => [
    [1, 'What do two like charges do?', 'Repel each other', ['Attract each other', 'Cancel out', 'Nothing'], 'Like charges repel, and unlike charges attract.', {}],
    [2, 'Why does the leaf of an electroscope rise when it is charged?', 'The leaf and the plate have the same kind of charge', ['The leaf becomes lighter', 'The leaf is a magnet', 'Air pushes the leaf up'], 'Like charges on the leaf and plate repel.', { e: 'neg', d: 20 }],
    [2, 'A polythene rod is rubbed and becomes negative. What has happened?', 'It has gained electrons from the cloth', ['It has lost protons to the cloth', 'It has gained protons', 'New electrons were made'], 'Only electrons move. The cloth is left positive.', { r: 'poly' }],
    [3, 'A negative rod comes near a positive electroscope. What does the leaf do first?', 'It falls', ['It rises', 'It does not move', 'It falls off'], 'The rod pulls positive charge towards the cap, so less is left on the leaf.', { e: 'pos', r: 'poly', d: 12 }],
    [4, 'Why is a fall of the leaf not a sure test for charge?', 'An uncharged object can also make the leaf fall', ['The leaf always falls', 'Only positive rods make it fall', 'The leaf falls too fast to see'], 'Charge is induced in a nearby conductor, and this also pulls charge away from the leaf.', { e: 'neg', r: 'hand', d: 3 }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
