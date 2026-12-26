(function (Kit) {
const { round, slip, art } = Kit;
const CX = { wood: ['Old wooden stool', 3000], bone: ['Bone from a cave', 11500], cloth: ['Woven cloth', 1000], char: ['Charcoal from a hearth', 5730] };
Kit.add({
  id: 'carbon', name: 'Carbon dating', subject: 'Physics', year: 2, code: '2.4.2.CS1', from: 'Physics learner material, SHS 2, radioactivity (the activity is our own)',
  finds: 'Find the age of old things from their carbon-14.', wall: ['#5a4630', '#382b1d'],
  aim: 'Living things take in carbon-14. When they die it slowly decays. How old is the thing you found?',
  steps: ['Make the decay curve from samples of known age.', 'Count your mystery object.', 'Read its age from the curve.'],
  words: [[/carbon.?(14|dating)|radiocarbon/, 12], [/how old|age of (a|an|the|old)/, 8], [/archaeolog|fossil|ancient/, 8]],
  set: { o: { label: 'Mystery object', of: Object.fromEntries(Object.entries(CX).map(([k, x]) => [k, x[0]])), start: 'wood' }, y: { label: 'Age of the known sample', min: 0, max: 20, step: 1, unit: ' thousand years', start: 4 } }, hold: ['o'], button: 'Count the known sample', time: 900, curve: true,
  tip: 'Living carbon gives 15.0 counts per minute from each gram. The half-life is 5730 years.',
  model: v => ({ A: 15 * 2 ** (-v.y / 5.73), M: 15 * 2 ** (-CX[v.o][1] / 5730) }), read: (v, m) => ({ y: v.y, A: round(m.A + slip(.08), 2) }), cols: [['y', 'Age, thousand years'], ['A', 'Counts per minute per gram', 2]],
  x: { k: 'y', label: 'Age, thousand years', name: 'age', max: 22, step: 4 }, y: { k: 'A', label: 'Counts per minute', max: 18, step: 3 }, sweep: () => [0, 2, 4, 6, 9, 12, 16, 20].map(y => ({ y })),
  found: () => 'The count falls by half every <strong>5.7 thousand years</strong>, whatever its value was.',
  ask: { title: 'Date your object', q: v => `Your object, "${CX[v.o][0]}", gives <strong>${(15 * 2 ** (-CX[v.o][1] / 5730)).toFixed(1)} counts per minute</strong> from each gram. How old is it, in years?`, unit: 'years', tol: .1, right: (f, v) => CX[v.o][1], well: () => 'Archaeologists also check with tree rings, because the carbon-14 in the air has changed a little over time.', work: (f, v) => { const A = (15 * 2 ** (-CX[v.o][1] / 5730)).toFixed(1); return `<p>Read across from ${A} on the curve, or calculate:</p><p>half-lives = log(15 ÷ ${A}) ÷ log 2 = ${(CX[v.o][1] / 5730).toFixed(2)}</p><p>Age = ${(CX[v.o][1] / 5730).toFixed(2)} × 5730 = <strong>about ${CX[v.o][1]} years</strong></p>`; } },
  exact: v => CX[v.o][1],
  limits: 'The carbon-14 in living things is taken as the same at all times. Things older than about 50 000 years have too little left to measure.',
  scene: (v, m, u, last) => { const f = m.A / 15, D = { wood: '<path d="M60 250h150v20H60zM76 270h18v110H76zM176 270h18v110h-18zM90 320h90v12H90z" fill="#8a5426"/>', bone: '<path d="M80 330q-26-4-20-26 6-18 26-10 4-20 24-16 16 6 10 26l72 40q14-16 28-6 16 14 2 28 12 18-6 28-20 6-28-10-10-6-4-24l-72-38q-14 14-32 8z" fill="#f1e4c4"/>', cloth: '<path d="M62 270h146v110H62z" fill="#d9a531"/><path d="M62 290h146M62 330h146M62 366h146" stroke="#1f7a4d" stroke-width="9"/><path d="M90 270v110M135 270v110M180 270v110" stroke="#b3241c" stroke-width="7"/>', char: '<path d="M60 380l20-54 40-12 24 26-10 40zM130 380l22-70 46 14 18 56z" fill="#26282b"/><path d="M84 330l20 20M160 322l16 30" stroke="#5d6266" stroke-width="3"/>' }[v.o]; let s = art.bench + D + art.text(135, 180, CX[v.o][0], 18, 'middle') + art.text(135, 206, `${m.M.toFixed(1)} counts per minute`, 16, 'middle', '#ffd34d'); for (let i = 0; i < 100; i++) s += `<circle cx="${335 + (i % 10) * 24}" cy="${120 + Math.floor(i / 10) * 24}" r="8" fill="${(i * 37) % 100 < f * 100 ? '#7fe0a8' : '#fff'}" fill-opacity="${(i * 37) % 100 < f * 100 ? 1 : .15}"/>`; return s + art.text(323, 60, `Known: ${v.y} thousand years`, 18) + art.text(323, 88, `${Math.round(f * 100)}% of its carbon-14 is left`, 16, 'start', '#7fe0a8') + art.text(323, 384, last ? `${last.A.toFixed(2)} counts per minute` : 'Not counted yet', 18); },
  quiz: () => [
    [1, 'When does carbon-14 in a tree start to fall?', 'When the tree dies', ['When it is planted', 'When it is measured', 'Every winter'], 'A living tree keeps taking in new carbon.', {}],
    [2, 'A bone has a quarter of its carbon-14 left. How old is it? (half-life 5730 years)', '11 460 years', ['5730 years', '22 920 years', '1430 years'], 'Two half-lives have passed.', { y: 11 }],
    [2, 'What is left of a sample after three half-lives?', 'One eighth', ['One third', 'One sixth', 'Nothing'], '½ × ½ × ½', { y: 17 }],
    [3, 'Why can carbon dating not be used on a rock from the time of the dinosaurs?', 'Almost no carbon-14 is left after so long', ['Rocks are too heavy', 'Rocks decay faster', 'Dinosaurs had no carbon'], '65 million years is more than 11 000 half-lives.', {}],
    [4, 'Fresh soil gets into an old sample. What age will be found?', 'Too young', ['Too old', 'The correct age', 'No age at all'], 'New carbon adds extra carbon-14.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
