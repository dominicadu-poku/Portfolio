(function (Kit) {
const { round, slip, art } = Kit;
const MAT = { copper: ['Long copper wire', [300, 235], '#c8743a'], graphite: ['Pencil lead', [150, 152], '#555'], silicon: ['Silicon', [2, 45], '#8fa3b5'], germanium: ['Germanium', [12, 110], '#a8a08f'], glass: ['Glass', [0, 0], '#bfe3ec'], plastic: ['Plastic', [0, 0], '#e05a4a'] };
Kit.add({
  id: 'materials', name: 'Does it conduct?', subject: 'Physics', year: 1, code: '1.3.1.CS1', from: 'Physics learner material, SHS 1, Activities 6.3 and 6.4 (the heating test is our own)',
  finds: 'Sort materials into conductors, semiconductors and insulators.', wall: ['#1f4f7a', '#12304b'],
  aim: 'Put different materials in the same circuit, cold and hot. Which ones conduct, and what does heating do?',
  steps: ['Choose a material.', 'Read the current when it is cold and when it is hot.', 'Sort the materials into three groups.'],
  words: [[/semi.?conductor/, 9], [/insulator/, 8], [/conductors?\b/, 5], [/does .* conduct|conduct(s|ivity)? (electricity|current)/, 7], [/silicon|germanium|doping/, 6]],
  set: { x: { label: 'Material', of: Object.fromEntries(Object.entries(MAT).map(([k, m]) => [k, m[0]])), start: 'copper' }, T: { label: 'Temperature', of: { cold: 'Cold, 25 °C', hot: 'Hot, 100 °C' }, start: 'cold' } }, button: 'Close the switch and read the meter', need: 6,
  tip: 'Every sample is connected to the same 6 V battery.',
  model: v => ({ I: MAT[v.x][1][v.T === 'hot' ? 1 : 0] }), read: (v, m) => ({ mat: MAT[v.x][0], T: v.T === 'hot' ? 'Hot' : 'Cold', I: m.I, lamp: m.I > 100 ? 'Bright' : m.I > 25 ? 'Dim' : 'Off' }),
  cols: [['mat', 'Material'], ['T', 'Temperature'], ['I', 'Current, mA'], ['lamp', 'Lamp']],
  sweep: () => Object.keys(MAT).flatMap(x => ['cold', 'hot'].map(T => ({ x, T }))),
  decide: { title: 'Find the pattern', q: 'How does heating change the current in a semiconductor such as silicon?', options: ['The current rises a lot, because more electrons are set free', 'The current falls, as it does in copper', 'The current does not change', 'The current stops'], right: 0, why: 'Heat frees more electrons in silicon and leaves holes behind, and both carry charge. In copper the number of free electrons hardly changes, but the hot atoms get in their way more.' },
  limits: 'The currents show the pattern for samples of chosen sizes. The size of a sample matters too. Never test materials with mains electricity.',
  scene: (v, m, u, last) => {
    const on = !!last, I = on ? m.I : 0, c = MAT[v.x][2]; let s = art.bench + `<path d="M150 330H80V110H210M390 110H520V330H330" fill="none" stroke="#1d2529" stroke-width="6"/><path d="M150 330H330" stroke="#1d2529" stroke-width="6"/>`;
    s += `<rect x="170" y="306" width="130" height="48" rx="6" fill="#e0b14a"/><path d="M170 306h30v48h-30z" fill="#1d2529"/>` + art.text(250, 337, '6 V', 20, 'middle', '#1d2529', 800);
    s += `<path d="M205 96h22v28h-22zM373 96h22v28h-22z" fill="#c9ced1"/><rect x="222" y="99" width="156" height="22" rx="${v.x === 'copper' ? 11 : 3}" fill="${c}"/>`; if (v.x === 'copper') for (let i = 0; i < 12; i++) s += `<path d="M${230 + i * 12} 99l6 22" stroke="#7a3f18" stroke-width="2"/>`;
    if (v.T === 'hot') s += '<path d="M280 190q-22-26 0-50 0 14 12 18 8-14 4-30 34 28 14 62z" fill="#ff8a3c"/><path d="M270 190h60v14h-60z" fill="#59646b"/>';
    const n = Math.min(14, Math.ceil(I / 20)); for (let i = 0; i < n; i++) s += `<circle cx="${232 + i * 145 / Math.max(1, n)}" cy="${106 + (i % 2) * 8}" r="4" fill="#fff"/>`;
    s += `${I > 25 ? `<circle cx="80" cy="220" r="${36 + I / 12}" fill="#ffe27a" fill-opacity="${Math.min(.5, I / 400)}"/>` : ''}<circle cx="80" cy="220" r="25" fill="${I > 100 ? '#fff0a8' : I > 25 ? '#e8c45a' : '#5d676d'}" stroke="#fff" stroke-width="4"/><path d="M64 204l32 32M96 204l-32 32" stroke="#1d2529" stroke-width="3"/>`;
    return s + art.screen(440, 200, 140, on ? I + ' mA' : 'Open', 'Ammeter') + art.text(300, 76, `${MAT[v.x][0]}, ${v.T}`, 20, 'middle');
  },
  quiz: () => [
    [1, 'Which of these is a semiconductor?', 'Silicon', ['Copper', 'Glass', 'Plastic'], 'Silicon and germanium are semiconductors.', { x: 'silicon' }],
    [2, 'Why does copper conduct well?', 'It has many free electrons', ['It has free protons', 'Its atoms move along the wire', 'It has no electrons'], 'The outer electrons of copper atoms can move through the metal.', { x: 'copper' }],
    [2, 'What happens to the resistance of silicon when it is heated?', 'It falls', ['It rises', 'It stays the same', 'It becomes zero'], 'More charge carriers are set free.', { x: 'silicon', T: 'hot' }],
    [3, 'What does adding a little phosphorus to silicon make?', 'An n-type semiconductor', ['A p-type semiconductor', 'An insulator', 'A pure semiconductor'], 'Phosphorus has 5 outer electrons, so each atom gives one extra electron.', {}],
    [4, 'A sample gives 80 mA cold and 60 mA hot. What is it most likely to be?', 'A metal', ['A pure semiconductor', 'An insulator', 'A thermistor whose resistance falls when hot'], 'Only a metal conducts less when it is hot.', { x: 'copper', T: 'hot' }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
