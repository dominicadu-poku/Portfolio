(function (Kit) {
const { round, slip, art } = Kit;
const G = { and: ['AND', (a, b) => a & b], or: ['OR', (a, b) => a | b], not: ['NOT (uses A only)', a => 1 - a], nand: ['NAND', (a, b) => 1 - (a & b)], nor: ['NOR', (a, b) => 1 - (a | b)], xor: ['XOR', (a, b) => a ^ b], x: ['Mystery gate', (a, b) => 1 - (a | b)] }, out = v => G[v.k][1](+v.a, +v.b);
Kit.add({
  id: 'gates', name: 'Logic gates', subject: 'Physics', year: 2, code: '2.3.3.CS2', from: 'Physics learner material, SHS 2, Activities 8.18 and 8.20',
  finds: 'Flip two switches and work out what each gate does.', wall: ['#23304f', '#161f34'],
  aim: 'Flip the switches and watch the lamp. Fill in a truth table for each gate, then name the mystery gate.',
  steps: ['Choose a gate.', 'Try all four pairs of inputs.', 'Use the truth table to name the mystery gate.'],
  words: [[/logic gates?/, 10], [/\b(nand|nor|xor)\b/, 9], [/truth table/, 9], [/\b(and|or|not) gate/, 9], [/boolean/, 7]],
  set: { k: { label: 'Gate', of: Object.fromEntries(Object.entries(G).map(([k, x]) => [k, x[0]])), start: 'and' }, a: { label: 'Input A', of: { 0: '0', 1: '1' }, start: '1' }, b: { label: 'Input B', of: { 0: '0', 1: '1' }, start: '0' } }, hold: ['k'], button: 'Add this row to the table', need: 4,
  tip: 'Input 1 means that the switch is on. Output 1 means that the lamp is lit.',
  model: v => ({ q: out(v) }), read: (v, m) => ({ gate: G[v.k][0].split(' (')[0], A: +v.a, B: v.k === 'not' ? 'Not used' : String(v.b), q: m.q }), cols: [['gate', 'Gate'], ['A', 'A'], ['B', 'B'], ['q', 'Output']],
  sweep: () => [['0', '0'], ['0', '1'], ['1', '0'], ['1', '1']].map(([a, b]) => ({ a, b })),
  decide: { title: 'Name the mystery gate', q: 'Take all four rows for the mystery gate. Which gate is it?', options: ['AND', 'NAND', 'NOR', 'XOR'], right: 2, why: 'The mystery gate gives 1 only when both inputs are 0. That is a NOR gate, which is OR followed by NOT.' },
  limits: 'Each gate is perfect. Real chips need a power supply, and inputs that are left unconnected can give wrong outputs.',
  scene: (v, m) => {
    const on = '#7fe0a8', off = '#59646b', X = 260, Y = 210, k = v.k, one = k === 'not'; let s = art.bench;
    [['A', +v.a, 160], ['B', +v.b, 260]].forEach(([n, q, y]) => { if (one && n === 'B') return; const yy = one ? Y : y; s += `<rect x="50" y="${yy - 30}" width="70" height="60" rx="8" fill="${q ? on : off}" stroke="#fff" stroke-width="3"/>` + art.text(85, yy + 11, q, 30, 'middle', q ? '#10301f' : '#fff', 800) + art.text(30, yy + 7, n, 20, 'middle') + `<path d="M120 ${yy}H190V${one ? Y : n === 'A' ? Y - 32 : Y + 32}H${X + 14}" fill="none" stroke="${q ? on : '#93a0b8'}" stroke-width="6"/>`; });
    const sh = { and: `M${X} ${Y - 62}h55a62 62 0 0 1 0 124h-55z`, or: `M${X - 8} ${Y - 62}q36 62 0 124h30q70 0 100-62-30-62-100-62z`, not: `M${X} ${Y - 55}l110 55-110 55z`, x: `M${X} ${Y - 62}h115v124h-115z` }, b = k === 'nand' ? 'and' : k === 'nor' || k === 'xor' ? 'or' : k;
    s += `<path d="M${X + 110} ${Y}H470" stroke="${m.q ? on : '#93a0b8'}" stroke-width="6"/><path d="${sh[b]}" fill="#f4efe0" stroke="#1d2529" stroke-width="4"/>`; if (k === 'xor') s += `<path d="M${X - 24} ${Y - 62}q36 62 0 124" fill="none" stroke="#f4efe0" stroke-width="6"/>`; if (/nand|nor|not/.test(k)) s += `<circle cx="${k === 'nand' ? X + 128 : k === 'nor' ? X + 131 : X + 119}" cy="${Y}" r="10" fill="#f4efe0" stroke="#1d2529" stroke-width="4"/>`;
    s += art.text(X + (one ? 34 : 56), Y + 8, k === 'x' ? '?' : G[k][0].split(' ')[0], k === 'x' ? 40 : 21, 'middle', '#1d2529', 800); if (m.q) s += '<circle cx="505" cy="210" r="62" fill="#ffe27a" fill-opacity=".35"/>';
    return s + `<circle cx="505" cy="210" r="34" fill="${m.q ? '#fff0a8' : '#3b4658'}" stroke="#fff" stroke-width="4"/>` + art.text(505, 221, m.q, 30, 'middle', m.q ? '#4a3a00' : '#fff', 800) + art.text(505, 300, 'Output', 17, 'middle') + art.text(300, 70, G[k][0], 22, 'middle');
  },
  quiz: () => [
    [1, 'When does an AND gate give 1?', 'Only when both inputs are 1', ['When either input is 1', 'When both inputs are 0', 'Always'], 'Both switches must be on.', { k: 'and' }],
    [2, 'What does an OR gate give for inputs 1 and 1?', '1', ['0', '2', 'It cannot decide'], 'At least one input is 1.', { k: 'or', a: '1', b: '1' }],
    [2, 'Which gate gives 1 only when the inputs are different?', 'XOR', ['AND', 'NOR', 'NAND'], 'XOR means exclusive OR.', { k: 'xor' }],
    [3, 'A car alarm must sound if either door is open. Which gate fits?', 'OR', ['AND', 'NOT', 'NOR'], 'One open door is enough.', { k: 'or' }],
    [4, 'An adder needs a "sum" and a "carry" for two bits. Which gates give them?', 'XOR for the sum and AND for the carry', ['OR for the sum and NOT for the carry', 'AND for the sum and XOR for the carry', 'NAND for both'], '1 + 1 = 10 in binary, so the sum is 0 and the carry is 1. This is a half adder.', { k: 'xor', a: '1', b: '1' }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
