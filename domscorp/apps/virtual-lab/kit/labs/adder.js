(function (Kit) {
const { round, slip, art } = Kit;
Kit.add({
  id: 'adder', name: 'Build an adding machine', subject: 'Physics', year: 2, code: '2.3.3.CS2', from: 'Physics learner material, SHS 2, logic gates (the activity is our own)',
  finds: 'Join two gates so that they add binary numbers.', wall: ['#4a3422', '#2d1f13'],
  aim: 'A computer adds with logic gates. Which gates give the sum and the carry of two bits?',
  steps: ['Choose a gate for each lamp.', 'Try all four pairs of inputs.', 'Find the pair of gates that adds correctly.'],
  words: [[/half adder|\badder\b/, 12], [/add.*binary|binary.*add/, 10], [/combin.*gates|gates.*combin/, 9], [/sum and carry|\bcarry\b/, 9]],
  set: { s: { label: 'Gate for the sum lamp', of: { OR: 'OR', XOR: 'XOR', AND: 'AND', NAND: 'NAND' }, start: 'OR' }, c: { label: 'Gate for the carry lamp', of: { AND: 'AND', OR: 'OR', XOR: 'XOR', NAND: 'NAND' }, start: 'AND' }, i: { label: 'Inputs A and B', of: { '0 0': '0 and 0', '0 1': '0 and 1', '1 0': '1 and 0', '1 1': '1 and 1' }, start: '0 1' } }, button: 'Read the lamps', need: 4,
  tip: 'In binary, 1 + 1 = 10. This is 0 for the sum and 1 for the carry.',
  model: v => { const [a, b] = v.i.split(' ').map(Number), G = { AND: a & b, OR: a | b, XOR: a ^ b, NAND: 1 - (a & b) }; return { a, b, S: G[v.s], C: G[v.c], ok: G[v.s] === (a ^ b) && G[v.c] === (a & b) }; }, read: (v, m) => ({ p: `${v.c}, ${v.s}`, q: `${m.a} + ${m.b}`, C: m.C, S: m.S, ok: m.ok ? 'Right' : 'Wrong' }), cols: [['p', 'Carry, sum gates'], ['q', 'Inputs'], ['C', 'Carry'], ['S', 'Sum'], ['ok', 'Answer']],
  sweep: () => ['0 0', '0 1', '1 0', '1 1'].map(i => ({ i })),
  decide: { title: 'Which gates add two bits?', q: 'Which pair gives the right answer for all four inputs?', options: ['XOR for the sum, AND for the carry', 'OR for the sum, AND for the carry', 'AND for the sum, XOR for the carry', 'NAND for the sum, OR for the carry'], right: 0, why: 'XOR gives 1 when the inputs differ, and AND gives 1 only when both are 1. This circuit is called a half adder.' },
  said: r => `${r.q} gives carry ${r.C} and sum ${r.S}. ${r.ok}.`,
  limits: 'The gates switch at once. Real gates take a few nanoseconds, which limits the speed of a computer.',
  scene: (v, m) => { const w = b => b ? '#ff5a3c' : '#8a9097', sw = (y, n, b) => `<rect x="30" y="${y - 22}" width="60" height="44" rx="8" fill="${b ? '#ff5a3c' : '#4d555b'}" stroke="#fff" stroke-width="2"/>` + art.text(60, y + 8, b, 24, 'middle') + art.text(60, y - 32, n, 17, 'middle'), gate = (y, n) => `<path d="M270 ${y - 38}h50a38 38 0 0 1 0 76h-50z" fill="#ffe9b8" stroke="#1d2529" stroke-width="3"/>` + art.text(312, y + 7, n, 18, 'middle', '#1d2529'), lamp = (y, n, b) => `<circle cx="500" cy="${y}" r="26" fill="${b ? '#ffe27a' : '#3c454b'}" stroke="#fff" stroke-width="3"/>` + (b ? `<circle cx="500" cy="${y}" r="42" fill="#ffe27a" fill-opacity=".25"/>` : '') + art.text(500, y + 8, b, 22, 'middle', b ? '#1d2529' : '#fff') + art.text(500, y + 62, n, 16, 'middle'); return art.bench + `<path d="M90 130H270M190 130V260H270" fill="none" stroke="${w(m.a)}" stroke-width="5"/><path d="M90 300H270M150 300V170H270" fill="none" stroke="${w(m.b)}" stroke-width="5"/><circle cx="190" cy="130" r="6" fill="#fff"/><circle cx="150" cy="300" r="6" fill="#fff"/><path d="M358 150H474" stroke="${w(m.C)}" stroke-width="5"/><path d="M358 280H474" stroke="${w(m.S)}" stroke-width="5"/>` + sw(130, 'A', m.a) + sw(300, 'B', m.b) + gate(150, v.c) + gate(280, v.s) + lamp(150, 'Carry', m.C) + lamp(280, 'Sum', m.S) + art.text(300, 50, `${m.a} + ${m.b} = ${m.C}${m.S} in binary?  ${m.ok ? 'Right' : 'Wrong'}`, 22, 'middle', m.ok ? '#a5efc0' : '#ffb3a0'); },
  quiz: () => [
    [1, 'What is 1 + 1 in binary?', '10', ['2', '11', '01'], 'It means one two and no ones.', { i: '1 1', s: 'XOR' }],
    [2, 'Which gate gives 1 only when its inputs differ?', 'XOR', ['AND', 'OR', 'NAND'], 'XOR means exclusive OR.', { s: 'XOR' }],
    [2, 'Which gate makes the carry in a half adder?', 'AND', ['XOR', 'NOT', 'OR'], 'There is a carry only when both bits are 1.', { c: 'AND' }],
    [3, 'What is 0101 + 0011 in binary?', '1000', ['0110', '0112', '1010'], '5 + 3 = 8', {}],
    [4, 'Why does an OR gate fail as the sum gate?', 'It gives 1 for 1 + 1, but the sum bit must be 0', ['It gives 0 for 0 + 1', 'It gives 1 for 0 + 0', 'It has only one input'], 'The three other inputs are right, so test all four.', { s: 'OR', i: '1 1' }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
