(function (Kit) {
const { round, slip, art } = Kit;
const RO = { poly: ['Polythene (rubbed with wool)', -1, '#e6eaec'], ebo: ['Ebonite (rubbed with fur)', -1, '#2b2b30'], glass: ['Glass (rubbed with silk)', 1, '#bfe6ee'], ace: ['Acetate (rubbed with wool)', 1, '#d9c9f0'], x: ['Rod X', 1, '#e88a5a'], none: ['Metal rod, not charged', 0, '#a9b4ba'] };
Kit.add({
  id: 'rods', name: 'Attract or repel?', subject: 'Physics', year: 1, code: '1.3.1.CS2', from: 'Physics learner material, SHS 1, Activity 6.13',
  finds: 'Hang one charged rod, bring another near and find the sign of Rod X.', wall: ['#573552', '#341f31'],
  aim: 'Rub a rod and hang it on a thread. Bring a second rod close. Which pairs pull together and which push apart?',
  steps: ['Choose the rod that hangs.', 'Bring another rod near.', 'Work out the charge of Rod X.'],
  words: [[/like charges|unlike charges|opposite charges/, 10], [/(attract|repel).*(charge|rod)|(charge|rod).*(attract|repel)/, 9], [/rubb(ed|ing)|friction.*charg|static electric/, 8], [/polythene|ebonite|acetate/, 6]],
  set: { a: { label: 'Hanging rod', of: Object.fromEntries(Object.entries(RO).filter(([k]) => k !== 'none' && k !== 'x').map(([k, x]) => [k, x[0]])), start: 'poly' }, b: { label: 'Rod in your hand', of: Object.fromEntries(Object.entries(RO).map(([k, x]) => [k, x[0]])), start: 'glass' } }, button: 'Bring it near', time: 900, need: 4,
  tip: 'Polythene rubbed with wool is negative.',
  model: v => ({ p: RO[v.a][1] * RO[v.b][1] }), read: (v, m) => ({ a: RO[v.a][0].split(' (')[0], b: RO[v.b][0].split(/ \(|, /)[0], r: m.p > 0 ? 'Repel' : 'Attract' }), said: r => `${r.a} and ${r.b.replace('Rod X', 'Rod X').replace(/^([A-Z])(?!od X)/, c => c.toLowerCase())} ${r.r.toLowerCase()}.`, cols: [['a', 'Hanging'], ['b', 'In hand'], ['r', 'Result']], sweep: v => Object.keys(RO).map(b => ({ b })),
  decide: { title: 'What charge does Rod X have?', q: 'Test Rod X against at least one negative rod and one positive rod.', options: ['Positive', 'Negative', 'No charge', 'You cannot tell'], right: 0, why: 'Rod X repels glass and acetate, which are positive. Only repulsion proves that a rod is charged, because a neutral rod is attracted to both.' },
  limits: 'Each rod always gets the usual charge here. In damp air the charge leaks away in seconds, and dirty rods can charge the other way.',
  scene: (v, m, u, last) => {
    const t = last ? 1 : u, A = RO[v.a], B = RO[v.b], d = 60 * t * (m.p > 0 ? -1 : m.p < 0 ? 1 : .5), sign = q => q > 0 ? '+' : '−', marks = (x, y, q, n = 6) => q ? Array.from({ length: n }, (_, i) => art.text(x + i * 24, y, sign(q), 22, 'middle', q > 0 ? '#c4221d' : '#1c3fae', 800)).join('') : '', bx = 380 + (1 - t) * 60; return art.bench + `<path d="M60 40h260v10H60z" fill="#a5672f"/><path d="M190 50L${150 + d} 200M190 50L${230 + d} 200" stroke="#fff" stroke-width="2"/><rect x="${70 + d}" y="200" width="200" height="30" rx="15" fill="${A[2]}"/><rect x="${bx}" y="200" width="200" height="30" rx="15" fill="${B[2]}"/>` + marks(130 + d, 222, A[1]) + (v.b === 'x' ? art.text(bx + 100, 222, '?', 22, 'middle', '#1d2529', 800) : v.b === 'none' ? (t > .4 ? marks(bx + 20, 222, -A[1], 2) + marks(bx + 160, 222, A[1], 2) : '') : marks(bx + 40, 222, B[1])) + art.text(170 + d, 270, A[0].split(' (')[0], 18, 'middle') + art.text(bx + 100, 270, B[0].split(/ \(|, /)[0], 18, 'middle') + (last ? art.text(300, 340, last.r, 30, 'middle') : '') + (v.b === 'none' && t > .4 ? art.text(300, 372, 'The charges inside the metal have shifted', 16, 'middle') : '');
  },
  quiz: () => [
    [1, 'What happens when a positive rod comes near a negative rod?', 'They attract', ['They repel', 'Nothing', 'Both become neutral at once'], 'Unlike charges attract.', { a: 'glass', b: 'poly' }],
    [2, 'Glass rubbed with silk becomes positive. What happened?', 'It lost electrons to the silk', ['It gained protons', 'It gained electrons', 'Silk gave it protons'], 'Protons stay in the nuclei.', { b: 'glass' }],
    [2, 'Which test proves that an object is charged?', 'It repels another charged object', ['It attracts another charged object', 'It feels warm', 'It falls faster'], 'Neutral objects are attracted too.', { b: 'none' }],
    [3, 'Why does a charged comb pick up bits of paper?', 'It shifts charge in the paper, so the near side is attracted', ['Paper is always charged', 'Paper is magnetic', 'The comb is sticky'], 'This is electrostatic induction.', { b: 'none' }],
    [4, 'Why can you not charge a metal rod by rubbing it while you hold it?', 'The charge flows away through your hand', ['Metals have no electrons', 'Metal repels cloth', 'It is too heavy'], 'It needs an insulating handle.', { b: 'none' }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
