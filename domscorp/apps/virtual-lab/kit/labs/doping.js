(function (Kit) {
const { round, slip, art } = Kit;
const DO = { p: ['Phosphorus', 5, 'n', 'P'], as: ['Arsenic', 5, 'n', 'As'], b: ['Boron', 3, 'p', 'B'], al: ['Aluminium', 3, 'p', 'Al'] };
Kit.add({
  id: 'doping', name: 'Make silicon conduct', subject: 'Physics', year: 1, code: '1.3.1.CS1', from: 'Physics learner material, SHS 1, semiconductors (the activity is our own)',
  finds: 'Add a few foreign atoms to silicon and watch the current grow.', wall: ['#3a3f6b', '#212545'],
  aim: 'Pure silicon hardly conducts. What happens when one atom in many millions is swapped for another element?',
  steps: ['Choose an element to add.', 'Add more of it.', 'Count its outer electrons and decide what carries the current.'],
  words: [[/\bdop(e|ing|ed|ant)/, 10], [/[np].?type/, 9], [/\bholes?\b/, 6], [/extrinsic|intrinsic/, 9], [/semi.?conductor/, 5]],
  set: { d: { label: 'Element added', of: Object.fromEntries(Object.entries(DO).map(([k, x]) => [k, x[0]])), start: 'p' }, n: { label: 'Atoms added per billion', min: 0, max: 10, step: 1, start: 4 } }, hold: ['d'], button: 'Measure the current',
  tip: 'The same small bar and the same 6 V battery are used each time.',
  model: v => ({ I: .02 + (DO[v.d][2] === 'n' ? 3 : 1) * v.n }), read: (v, m) => ({ d: DO[v.d][0], e: DO[v.d][1], n: v.n, I: Math.max(.01, round(m.I + slip(.02 * m.I + .01), 2)) }), cols: [['d', 'Element'], ['e', 'Outer electrons'], ['n', 'Atoms per billion'], ['I', 'Current, mA', 2]],
  x: { k: 'n', label: 'Atoms added per billion', name: 'atoms added', max: 11, step: 2 }, y: { k: 'I', label: 'Current, mA', least: 10 }, sweep: () => [0, 2, 4, 6, 8, 10].map(n => ({ n })),
  found: f => `The current grows in step with the added atoms: about <strong>${f.m.toFixed(1)} mA</strong> for each atom per billion.`,
  decide: { title: 'Which carriers?', q: v => `Silicon has four outer electrons and ${DO[v.d][0].toLowerCase()} has ${DO[v.d][1] === 5 ? 'five' : 'three'}. What carries most of the current in this sample?`, options: ['Free electrons', 'Holes', 'Positive ions', 'Protons'], right: v => DO[v.d][2] === 'n' ? 0 : 1, why: v => DO[v.d][2] === 'n' ? 'Four electrons make bonds and the fifth is free to move. This is an n-type semiconductor.' : 'One bond is short of an electron. The gap is a hole, which moves as electrons jump into it. This is a p-type semiconductor.' },
  limits: 'Only the added atoms matter here and the current per electron is three times that per hole, as electrons move more easily in silicon. Heating, which frees more carriers, is left out.',
  scene: (v, m, u, last) => {
    const D = DO[v.d]; let s = art.bench + '<rect x="40" y="40" width="340" height="300" rx="10" fill="#11162e"/>'; const Q = (i, j) => [80 + i * 65, 80 + j * 73], imp = new Set([7, 13, 2, 16, 9, 4, 18, 11, 1, 14].slice(0, v.n));
    for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) { const [x, y] = Q(i, j); if (i < 4) s += `<path d="M${x + 18} ${y - 4}h29M${x + 18} ${y + 4}h29" stroke="#8fa0d0" stroke-width="2"/>`; if (j < 3) s += `<path d="M${x - 4} ${y + 18}v37M${x + 4} ${y + 18}v37" stroke="#8fa0d0" stroke-width="2"/>`; const k = imp.has(i * 4 + j); s += `<circle cx="${x}" cy="${y}" r="18" fill="${k ? '#ff9a3c' : '#6f7fb5'}"/>` + art.text(x, y + 6, k ? D[3] : 'Si', 15, 'middle', '#0e1530', 800); if (k) s += D[2] === 'n' ? `<circle cx="${x + 30}" cy="${y + 28}" r="7" fill="#7de8ff"/><path d="M${x + 26} ${y + 28}h8" stroke="#0e1530" stroke-width="2"/>` : `<circle cx="${x + 30}" cy="${y + 28}" r="7" fill="none" stroke="#fff" stroke-width="3"/>`; }
    return s + art.screen(410, 70, 160, (last ? last.I : m.I).toFixed(2) + ' mA', 'Current at 6 V') + art.text(410, 200, v.n ? `${v.n} ${D[0].toLowerCase()}` : 'Pure silicon', 19) + (v.n ? art.text(410, 224, 'per billion silicon', 16) : '') + (v.n ? (D[2] === 'n' ? '<circle cx="420" cy="270" r="8" fill="#7de8ff"/>' : '<circle cx="420" cy="270" r="7" fill="none" stroke="#fff" stroke-width="3"/>') + art.text(438, 276, D[2] === 'n' ? 'free electron' : 'hole', 17) : '') + art.text(210, 370, 'Not to scale: far fewer atoms are swapped', 15, 'middle');
  },
  quiz: () => [
    [1, 'What does doping a semiconductor mean?', 'Adding a tiny amount of another element', ['Heating it strongly', 'Painting it', 'Cutting it into thin sheets'], 'It makes the semiconductor conduct much better.', {}],
    [2, 'How many outer electrons does a donor atom have in silicon?', '5', ['3', '4', '8'], 'One more than silicon, so one is spare.', { d: 'as' }],
    [2, 'What type of semiconductor does boron make?', 'p-type', ['n-type', 'Intrinsic', 'A metal'], 'Boron has three outer electrons.', { d: 'b' }],
    [3, 'Is n-type silicon negatively charged?', 'No, it is neutral', ['Yes, strongly', 'Yes, but only when cold', 'It is positive'], 'Each donor atom brings an extra proton with its extra electron.', { d: 'p' }],
    [4, 'What are the minority carriers in p-type silicon?', 'Free electrons', ['Holes', 'Boron ions', 'Protons'], 'Heat always frees a few electrons.', { d: 'al' }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
