(function (Kit) {
const { round, slip, art } = Kit;
const nd = (a, b) => 1 - (a & b), W = { not: ['NOT', 1], and: ['AND', 2], or: ['OR', 3], xor: ['XOR', 4] };
const run = v => { const a = +v.a, b = +v.b; if (v.k === 'not') return [nd(a, a)]; if (v.k === 'and') { const x = nd(a, b); return [x, nd(x, x)]; } if (v.k === 'or') { const x = nd(a, a), y = nd(b, b); return [x, y, nd(x, y)]; } const x = nd(a, b), y = nd(a, x), z = nd(b, x); return [x, y, z, nd(y, z)]; };
Kit.add({
  id: 'nandchip', name: 'One chip, many gates', subject: 'Physics', year: 2, code: '2.3.3.CS3', from: 'Physics learner material, SHS 2, Activity 8.26 (the four circuits are our own)',
  finds: 'Wire up a NAND chip to make other gates.', wall: ['#2b2b2f', '#1b1b1e'],
  aim: 'A 7400 chip holds four NAND gates. Join them together to make NOT, AND, OR and XOR.',
  steps: ['Choose a circuit.', 'Set the inputs and follow the signals.', 'Count how many NAND gates each circuit needs.'],
  words: [[/integrated circuit/, 10], [/\b(7400|ic|chip|chips|microchip)\b/, 8], [/nand.*(make|build|universal)|universal gate/, 9]],
  set: { k: { label: 'Build', of: Object.fromEntries(Object.entries(W).map(([k, x]) => [k, x[0]])), start: 'and' }, a: { label: 'Input A', of: { 0: '0', 1: '1' }, start: '1' }, b: { label: 'Input B', of: { 0: '0', 1: '1' }, start: '1' } }, hold: ['k'], button: 'Record the output', need: 4,
  tip: 'A NAND gate gives 0 only when both of its inputs are 1. The lit gates on the chip are the ones in use.',
  model: v => { const s = run(v); return { s, q: s[s.length - 1] }; }, read: (v, m) => ({ c: W[v.k][0], A: +v.a, B: v.k === 'not' ? 'Not used' : String(v.b), q: m.q, n: W[v.k][1] }), cols: [['c', 'Circuit'], ['A', 'A'], ['B', 'B'], ['q', 'Output'], ['n', 'NAND gates used']],
  sweep: () => [['0', '0'], ['0', '1'], ['1', '0'], ['1', '1']].map(([a, b]) => ({ a, b })),
  decide: { title: 'Plan a circuit', q: 'You need one AND gate and two NOT gates. You have only 7400 chips, with four NAND gates each. How many chips do you need?', options: ['1 chip', '2 chips', '3 chips', '4 chips'], right: 0, why: 'AND needs 2 NAND gates and each NOT needs 1. That is 4 gates, which is exactly one chip.' },
  limits: 'The drawing shows which gates are used, not the real pin wiring. A real 7400 needs 5 V on pin 14 and earth on pin 7.',
  scene: (v, m) => {
    const n = W[v.k][1], pin = '#c9ced1'; let s = art.bench + '<rect x="120" y="120" width="330" height="200" rx="8" fill="#101214" stroke="#59646b" stroke-width="3"/><path d="M120 206a16 16 0 0 1 0 32z" fill="#59646b"/>'; for (let i = 0; i < 7; i++) s += `<rect x="${142 + i * 44}" y="98" width="20" height="22" fill="${pin}"/><rect x="${142 + i * 44}" y="320" width="20" height="22" fill="${pin}"/>`;
    for (let i = 0; i < 4; i++) { const x = 172 + (i % 2) * 145, y = 170 + Math.floor(i / 2) * 92, u = i < n, q = m.s[i]; s += `<g fill="${u ? '#f4efe0' : '#2a2f33'}" stroke="${u ? q ? '#7fe0a8' : '#fff' : '#454c52'}" stroke-width="4"><path d="M${x} ${y - 27}h34a27 27 0 0 1 0 54h-34z"/><circle cx="${x + 69}" cy="${y}" r="7"/></g>` + art.text(x + 27, y + 8, u ? q : i + 1, 22, 'middle', u ? '#1d2529' : '#6b747a', 800) + (u ? art.text(x + 88, y + 6, 'G' + (i + 1), 14, 'start') : ''); }
    s += art.text(285, 312, '7400', 14, 'middle', '#8a9097'); for (const [t, q, y] of v.k === 'not' ? [['A', +v.a, 220]] : [['A', +v.a, 170], ['B', +v.b, 260]]) s += `<circle cx="62" cy="${y}" r="26" fill="${q ? '#7fe0a8' : '#59646b'}" stroke="#fff" stroke-width="3"/>` + art.text(62, y + 9, q, 26, 'middle', q ? '#10301f' : '#fff', 800) + art.text(22, y + 6, t, 18, 'middle');
    if (m.q) s += '<circle cx="522" cy="220" r="50" fill="#ffe27a" fill-opacity=".35"/>'; s += `<circle cx="522" cy="220" r="30" fill="${m.q ? '#fff0a8' : '#3b4146'}" stroke="#fff" stroke-width="4"/>` + art.text(522, 230, m.q, 28, 'middle', m.q ? '#4a3a00' : '#fff', 800) + art.text(522, 296, 'Output', 16, 'middle');
    return s + art.text(300, 52, { not: 'NOT: G1 takes A on both inputs', and: 'AND: G1 takes A and B, G2 inverts G1', or: 'OR: G1 inverts A, G2 inverts B, G3 joins them', xor: 'XOR: G1 takes A and B, G2 and G3 use G1, G4 joins them' }[v.k], 17, 'middle');
  },
  quiz: () => [
    [1, 'What is an integrated circuit?', 'Many components made on one small piece of semiconductor', ['A circuit with no wires or power', 'A large box of valves', 'Two batteries in one case'], 'It is often called a chip.', {}],
    [2, 'How do you make a NOT gate from one NAND gate?', 'Join its two inputs together', ['Join its output to earth', 'Leave out the power supply', 'Use only one pin'], 'NAND of A with A is NOT A.', { k: 'not' }],
    [2, 'Why is NAND called a universal gate?', 'Every other gate can be built from it', ['It works at any voltage', 'It is the only gate in a computer', 'It always gives 1'], 'NOT, AND and OR can all be made with NAND gates.', {}],
    [3, 'What is one advantage of a chip over separate components?', 'It is small, cheap and reliable', ['It can carry very large currents', 'It can be repaired with a soldering iron inside', 'It needs no design'], 'Millions of transistors fit on one chip.', {}],
    [4, 'In the OR circuit, both inputs are 0. What do the first two NAND gates give?', '1 and 1', ['0 and 0', '0 and 1', '1 and 0'], 'Each inverts a 0 to a 1. The third NAND then gives 0.', { k: 'or', a: '0', b: '0' }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
