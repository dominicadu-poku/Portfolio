(function (Kit) {
const { round, slip, art } = Kit;
const SU = { salt: ['Table salt', 'High', 0, 1, 'Ionic', '#f4f6f7'], copper: ['Copper', 'High', 1, 0, 'Metallic', '#c8743a'], sugar: ['Sugar', 'Low', 0, 0, 'Simple molecules', '#fff'], wax: ['Candle wax', 'Low', 0, 0, 'Simple molecules', '#f2e6b8'], sand: ['Sand (silica)', 'High', 0, 0, 'Giant covalent', '#d9b98a'], x: ['Solid X', 'High', 0, 1, 'Ionic', '#a9d8c8'] }, DIS = { salt: 'Yes', copper: 'No', sugar: 'Yes', wax: 'No', sand: 'No', x: 'Yes' };
Kit.add({
  id: 'bonding', name: 'What holds it together?', subject: 'Chemistry', year: 1, code: '1.2.2.CS1', from: 'Chemistry learner material, SHS 1, Activities 7.1 to 7.3 (extended to other solids)',
  finds: 'Test solids and work out how they are bonded.', wall: ['#1f5650', '#123632'],
  aim: 'Heat, dissolve and electrify different solids. What do the results say about their bonds?',
  steps: ['Choose a solid.', 'Do all three tests.', 'Name the bonding in solid X.'],
  words: [[/\bbond(s|ing)?\b/, 7], [/ionic|covalent|metallic/, 7], [/properties of (metals|ionic|covalent)/, 9], [/giant (structure|covalent|molecul)/, 8], [/melting point/, 2]],
  set: { s: { label: 'Solid', of: Object.fromEntries(Object.entries(SU).map(([k, x]) => [k, x[0]])), start: 'salt' }, t: { label: 'Test', of: { heat: 'Heat it gently', solid: 'Test the solid with a lamp circuit', liq: 'Add water, then test with the lamp' }, start: 'heat' } }, button: 'Do the test', need: 3,
  tip: 'If the solid does not dissolve, the last test checks the water around it.',
  model: v => { const x = SU[v.s]; return { r: v.t === 'heat' ? (x[1] === 'Low' ? 'Melts easily' : 'Does not melt') : v.t === 'solid' ? (x[2] ? 'Lamp lights' : 'Lamp stays off') : (DIS[v.s] === 'Yes' ? 'Dissolves, ' : 'Does not dissolve, ') + (x[3] ? 'lamp lights' : 'lamp stays off') }; }, read: (v, m) => ({ s: SU[v.s][0], t: { heat: 'Gentle heat', solid: 'Solid in circuit', liq: 'With water' }[v.t], r: m.r }), cols: [['s', 'Solid'], ['t', 'Test'], ['r', 'Result']],
  said: r => `${r.s}: ${r.r.toLowerCase()}.`, sweep: () => Object.keys(SU).flatMap(s => ['heat', 'solid', 'liq'].map(t => ({ s, t }))),
  decide: { title: 'How is solid X bonded?', q: 'Do all three tests on solid X first.', options: ['Ionic', 'Metallic', 'Simple molecules', 'Giant covalent'], right: 0, why: 'X does not melt easily, does not conduct as a solid, but conducts when it dissolves. Its ions are locked in place in the solid and free to move in water.' },
  limits: 'These are typical results. There are exceptions, such as graphite, which is covalent but conducts. Never taste chemicals in a lab.',
  scene: (v, m, u, last) => {
    const x = SU[v.s], c = x[5]; let s = art.bench; const on = last && /lights/.test(m.r), heap = (X, Y, melted) => melted ? `<ellipse cx="${X}" cy="${Y}" rx="62" ry="10" fill="${c}" fill-opacity=".85"/>` : v.s === 'copper' ? `<path d="M${X - 50} ${Y - 14}h100v14h-100z" fill="${c}"/>` : `<path d="M${X - 52} ${Y}q52-70 104 0z" fill="${c}"/>`;
    if (v.t === 'heat') s += '<path d="M150 416V290h250v126M190 290v-2" fill="none" stroke="#8a9097" stroke-width="9"/>' + (last && x[1] === 'Low' ? '<path d="M200 262q100 40 200 0l-20 26H220z" fill="#e6eaec"/>' + heap(300, 274, true) : heap(300, 284, false) + '<path d="M200 262q100 40 200 0l-20 26H220z" fill="#e6eaec"/>') + '<path d="M300 400q-34-32 0-84 0 26 15 32 12-18 6-36 40 44 9 88z" fill="#ff8a3c"/>';
    else { const w = v.t === 'liq'; s += (w ? art.beaker(200, 220, 200, 180, .7, DIS[v.s] === 'Yes' && v.s === 'x' ? '#8fd0bd' : '#8fcbe6', .7) + (DIS[v.s] === 'No' ? heap(300, 392, false) : '') : heap(300, 400, false)) + `<path d="M${w ? 262 : 268} ${w ? 370 : 392}V110H200M${w ? 338 : 332} ${w ? 370 : 392}V110H400" fill="none" stroke="#1d2529" stroke-width="6"/><rect x="120" y="86" width="80" height="48" rx="6" fill="#e0b14a"/>` + art.text(160, 117, '6 V', 18, 'middle', '#1d2529', 800) + `<path d="M120 110H90V46H440V88" fill="none" stroke="#1d2529" stroke-width="5"/>${on ? '<circle cx="440" cy="110" r="58" fill="#ffe27a" fill-opacity=".4"/>' : ''}<path d="M400 110h20" stroke="#1d2529" stroke-width="6"/><circle cx="440" cy="110" r="25" fill="${on ? '#fff0a8' : '#5d676d'}" stroke="#fff" stroke-width="4"/>`; }
    return s + art.text(30, 40, v.t === 'heat' ? x[0] : '', 22) + (v.t === 'heat' ? '' : art.text(500, 210, x[0], 19, 'middle')) + (last ? art.text(v.t === 'heat' ? 300 : 500, v.t === 'heat' ? 210 : 240, m.r.split(', ')[0], 18, 'middle') : '');
  },
  quiz: () => [
    [1, 'What forms an ionic bond?', 'The pull between ions of opposite charge', ['Shared electrons', 'A sea of free electrons', 'Weak forces between molecules'], 'A metal gives electrons to a non-metal.', { s: 'salt' }],
    [2, 'Why does salt conduct when it is dissolved but not as a solid?', 'Its ions can move only in the solution', ['It gains free electrons from water', 'Water is a good conductor', 'Solid salt has no ions'], 'In the solid, the ions are fixed in a lattice.', { s: 'salt', t: 'liq' }],
    [2, 'Why does wax melt easily?', 'The forces between its molecules are weak', ['Its covalent bonds are weak', 'It has free ions', 'It is a metal'], 'Melting separates the molecules. It does not break the bonds inside them.', { s: 'wax' }],
    [3, 'Why can copper be beaten into sheets?', 'Layers of ions slide while the free electrons hold them together', ['Its ions are fixed', 'It has no bonds', 'It is made of small molecules'], 'This makes metals malleable.', { s: 'copper' }],
    [4, 'A solid melts at 1700 °C and never conducts. What is its structure?', 'Giant covalent', ['Ionic', 'Metallic', 'Simple molecular'], 'Many strong covalent bonds must be broken to melt it.', { s: 'sand' }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
