(function (Kit) {
const { round, slip, art } = Kit;
const SEG = ['abcdef', 'bc', 'abdeg', 'abcdg', 'bcfg', 'acdfg', 'acdefg', 'abc', 'abcdefg', 'abcdfg'], bits = n => [8, 4, 2, 1].map(b => n & b ? 1 : 0);
Kit.add({
  id: 'binary', name: 'Binary numbers and displays', subject: 'Physics', year: 2, code: '2.3.3.CS1', from: 'Physics learner material, SHS 2, Activities 8.3 and 8.14',
  finds: 'Count with four switches and light up a display.', wall: ['#1d2b24', '#141e19'],
  aim: 'Turn a number into four on-off signals, and watch them drive a 7-segment display.',
  steps: ['Choose a number.', 'Read the four lamps from left to right.', 'Turn a binary number back into an ordinary number.'],
  words: [[/binary/, 10], [/(7|seven).?segment/, 10], [/digital/, 6], [/analogue/, 6], [/\bbits?\b|\bbcd\b/, 7]],
  set: { n: { label: 'Number', min: 0, max: 15, step: 1, unit: '', start: 5 } }, button: 'Record the signals', need: 3,
  tip: 'The lamps stand for 8, 4, 2 and 1. A lit lamp is 1 and a dark lamp is 0.',
  model: v => ({ b: bits(v.n) }), read: (v, m) => ({ n: v.n, b: m.b.join(''), s: v.n < 10 ? SEG[v.n].split('').join(' ') : 'Not a single digit' }), cols: [['n', 'Number'], ['b', 'Binary'], ['s', 'Lit segments']],
  sweep: () => Array.from({ length: 16 }, (_, n) => ({ n })),
  ask: { title: 'Read a binary number', q: 'What ordinary number is binary <strong>11010</strong>? The new first place is worth 16.', unit: '', tol: .001, right: () => 26, well: () => 'Each place is worth twice the place on its right.', work: () => '<p>16 + 8 + 0 + 2 + 0 = <strong>26</strong></p>', slips: [[() => 10, 'You left out the 16.'], [() => 11, 'You read it from right to left.']] },
  exact: () => 26,
  limits: 'The display here shows only 0 to 9. A real circuit needs a decoder chip and a resistor for each segment.',
  scene: (v, m) => {
    let s = art.bench + '<rect x="30" y="70" width="310" height="300" rx="10" fill="#2f7a4f"/>'; [8, 4, 2, 1].forEach((b, i) => { const x = 75 + i * 73, on = m.b[i]; s += `${on ? `<circle cx="${x}" cy="150" r="38" fill="#ff5a4a" fill-opacity=".3"/>` : ''}<circle cx="${x}" cy="150" r="22" fill="${on ? '#ff5a4a' : '#5a2a26'}" stroke="#fff" stroke-width="3"/><rect x="${x - 16}" y="250" width="32" height="60" rx="5" fill="#1d2529"/><rect x="${x - 11}" y="${on ? 256 : 280}" width="22" height="24" rx="3" fill="#f4efe0"/>` + art.text(x, 108, b, 18, 'middle') + art.text(x, 218, on, 30, 'middle') + art.text(x, 338, on ? 'On' : 'Off', 15, 'middle'); });
    const L = v.n < 10 ? SEG[v.n] : '', x = 420, y = 110, w = 90, h = 90, bar = { a: [x, y, w, 0], b: [x + w, y, 0, h], c: [x + w, y + h, 0, h], d: [x, y + 2 * h, w, 0], e: [x, y + h, 0, h], f: [x, y, 0, h], g: [x, y + h, w, 0] }; s += '<rect x="380" y="70" width="170" height="260" rx="8" fill="#0c0f0e"/>';
    for (const k in bar) { const [a, b, c, d] = bar[k]; s += `<path d="M${a + (c ? 10 : 0)} ${b + (d ? 10 : 0)}l${c ? c - 20 : 0} ${d ? d - 20 : 0}" stroke="${L.includes(k) ? '#ff4a38' : '#2c2422'}" stroke-width="15" stroke-linecap="round"/>`; }
    return s + art.text(465, 358, v.n < 10 ? 'Display' : `${v.n} needs two digits`, 16, 'middle');
  },
  quiz: pick => { const n = pick([6, 9, 13]), b = x => x.toString(2).padStart(4, '0'); return [
    [1, 'Which digits are used in binary?', '0 and 1', ['0 to 9', '1 and 2', '0 to 7'], 'Each digit is called a bit.', {}],
    [2, `What is ${n} in binary?`, b(n), [b(n ^ 5), b(n ^ 2), b(n ^ 8)], 'Add the places that are on: 8, 4, 2 and 1.', { n }],
    [2, 'Which segments light up to show the number 1?', 'The two on the right side', ['All seven', 'The top and the bottom', 'The two on the left side'], 'These are segments b and c.', { n: 1 }],
    [3, 'How many different numbers can 8 bits show?', '256', ['8', '64', '255'], '2⁸ = 256, from 0 to 255.', {}],
    [4, 'What is one advantage of a digital signal over an analogue signal?', 'Small noise can be removed, because only two levels matter', ['It needs no electricity', 'It has more possible values', 'It never needs a battery'], 'A slightly noisy 1 is still read as 1.', {}]
  ]; }
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
