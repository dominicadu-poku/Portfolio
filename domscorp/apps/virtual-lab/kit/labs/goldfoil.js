(function (Kit) {
const { round, slip, art } = Kit;
const rate = a => a === 0 ? 100000 : Math.min(90000, 6 / Math.sin(a * Math.PI / 360) ** 4), rn = i => { const q = Math.sin(i * 127.1 + 3) * 43758.5453; return q - Math.floor(q); };
Kit.add({
  id: 'goldfoil', name: 'Gold foil experiment', subject: 'Physics', year: 1, code: '1.4.1.CS1', from: 'Physics learner material, SHS 1, Activity 8.3',
  finds: 'Fire alpha particles at gold and discover the nucleus.', wall: ['#20242c', '#14171d'],
  aim: 'Fire alpha particles at a very thin gold foil. Where do they go, and what does that say about the atom?',
  steps: ['Move the detector to an angle.', 'Count for one minute.', 'Decide what an atom is like inside.'],
  words: [[/gold foil|rutherford|geiger/, 10], [/alpha (particle )?scatter/, 9], [/atomic model|model of (the|an) atom|structure of (the|an) atom/, 7], [/nucleus/, 4], [/thomson|plum pudding|\bbohr\b/, 6]],
  set: { a: { label: 'Detector angle', min: 0, max: 165, step: 15, unit: '°', start: 0 } }, button: 'Count for one minute', time: 1400, need: 5,
  tip: 'At 0° the detector is straight behind the foil. The box is empty of air, because air would stop the alpha particles.',
  model: v => ({ n: rate(v.a) }), read: (v, m) => ({ a: v.a, n: Math.max(0, Math.round(m.n + slip(2) * Math.sqrt(m.n))) }), cols: [['a', 'Angle, °'], ['n', 'Count in one minute']],
  sweep: () => [0, 15, 30, 45, 60, 90, 120, 150, 165].map(a => ({ a })),
  decide: { title: 'What is an atom like?', q: 'Most alpha particles go straight through, but a few bounce back. What does this show?', options: ['The atom is mostly empty, with a tiny, heavy, positive nucleus', 'Positive charge is spread evenly through the atom', 'The atom is a solid ball', 'Gold atoms have no charge inside them'], right: 0, why: 'Only a small, heavy centre with positive charge can push an alpha particle straight back. The centre is hit so rarely that it must be tiny.' },
  limits: 'The counts follow Rutherford\'s scattering rule, and they are scaled for this lab. The atom in the drawing is not to scale. A real nucleus is about 1/100 000 of the width of the atom.',
  scene: (v, m, u, last) => {
    const X = 330, Y = 222, a = v.a * Math.PI / 180, D = 158; let s = art.bench + `<circle cx="${X}" cy="${Y}" r="184" fill="#0b0d11" stroke="#8a9097" stroke-width="6"/>`; for (let i = 0; i <= 11; i++) { const t = i * Math.PI / 12; s += `<path d="M${X + 172 * Math.cos(t)} ${Y - 172 * Math.sin(t)}L${X + 181 * Math.cos(t)} ${Y - 181 * Math.sin(t)}" stroke="#fff" stroke-width="2"/>`; }
    s += `<rect x="60" y="${Y - 26}" width="120" height="52" rx="6" fill="#59646b"/>` + art.text(120, Y + 6, 'Source', 16, 'middle') + `<rect x="${X - 2}" y="${Y - 60}" width="5" height="120" fill="#ffd34d"/>` + art.text(X, Y - 70, 'Gold foil', 14, 'middle');
    const f = last ? 1 : u; for (let i = 0; i < 46; i++) { const o = (rn(i) - .5) * 18, p = (rn(i + 60) + f * 2) % 1, big = i % 15 === 7, t = big ? 1 + rn(i + 9) * 1.8 : (rn(i + 30) - .5) * .22, L = p * 300; const x = L < 150 ? 180 + L : X + (L - 150) * Math.cos(t), y = L < 150 ? Y + o : Y + o - (L - 150) * Math.sin(t) * (big && i % 2 ? -1 : 1); s += `<circle cx="${x}" cy="${y}" r="3" fill="#ff8a6a"/>`; }
    s += `<g transform="translate(${X + D * Math.cos(a)} ${Y - D * Math.sin(a)}) rotate(${-v.a})"><rect x="-10" y="-17" width="30" height="34" rx="4" fill="#4fbf8a" stroke="#fff" stroke-width="2"/></g>`;
    return s + art.screen(20, 40, 150, last ? last.n : '–', 'Count') + art.text(95, 330, `Detector at ${v.a}°`, 16, 'middle');
  },
  quiz: () => [
    [1, 'What happened to most of the alpha particles?', 'They went straight through the foil', ['They bounced back', 'They stopped in the foil', 'They turned into gold'], 'Most of an atom is empty space.', { a: 0 }],
    [2, 'What charge does the nucleus have?', 'Positive', ['Negative', 'No charge', 'It changes with time'], 'It repels the positive alpha particles.', { a: 120 }],
    [2, 'Which model of the atom could not explain the particles that bounced back?', "Thomson's model, with positive charge spread out", ["Rutherford's model", 'The model with a nucleus', 'The model with a heavy centre'], 'Spread-out charge pushes too weakly to turn a fast alpha particle round.', { a: 150 }],
    [3, 'Why must the foil be very thin?', 'So that each particle meets very few atoms closely', ['So that it is cheaper', 'So that light can pass through', 'So that the gold melts'], 'A thick foil would scatter the particles many times or stop them.', {}],
    [4, 'The gold foil is changed for aluminium of the same thickness. What happens to the count at large angles?', 'It falls, because aluminium has a smaller nuclear charge', ['It rises, because aluminium is lighter', 'It stays the same', 'All the particles bounce back'], 'Aluminium has 13 protons and gold has 79, so the push is much weaker.', { a: 90 }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
