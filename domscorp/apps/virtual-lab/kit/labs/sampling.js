(function (Kit) {
const { round, slip, art } = Kit;
Kit.add({
  id: 'sampling', name: 'Turn a wave into numbers', subject: 'Physics', year: 2, code: '2.3.3.CS1', from: 'Physics learner material, SHS 2, digital electronics (the activity is our own)',
  finds: 'Sample a wave and see how many bits a good copy needs.', wall: ['#22334f', '#131e31'],
  aim: 'A phone stores your voice as numbers. How do the number of bits change the quality of the copy?',
  steps: ['Choose how often to sample.', 'Change the number of bits.', 'Compare the steps with the smooth wave.'],
  words: [[/sampl(e|ing)/, 6], [/analogue|analog\b/, 8], [/\badc\b|digiti[sz]e|digital signal/, 10], [/how many bits|number of bits|quanti[sz]/, 9]],
  set: { n: { label: 'Samples in one wave', of: { 4: '4', 8: '8', 16: '16', 32: '32' }, start: '16' }, b: { label: 'Bits for each sample', min: 1, max: 8, step: 1, unit: '', start: 3 } }, hold: ['n'], button: 'Sample the wave', time: 1300, curve: true,
  tip: 'The wave goes from 0 V to 8 V.',
  model: v => ({ L: 2 ** v.b, d: 8 / 2 ** v.b }), read: (v, m) => ({ b: v.b, L: m.L, d: round(m.d, 3), z: v.b * v.n }), cols: [['b', 'Bits'], ['L', 'Levels'], ['d', 'Size of a step, V', 3], ['z', 'Bits for one wave']],
  x: { k: 'b', label: 'Bits for each sample', name: 'bits', max: 9, step: 1 }, y: { k: 'L', label: 'Levels', max: 280, step: 40 }, sweep: () => [1, 2, 3, 4, 5, 6, 7, 8].map(b => ({ b })),
  found: () => 'Each extra bit <strong>doubles the number of levels</strong> and halves the size of a step.',
  ask: { title: 'How big is the file?', q: v => `One second of sound has 440 waves. With ${v.n} samples in each wave and 8 bits for each sample, how many <strong>bytes</strong> are stored? (1 byte = 8 bits)`, unit: 'bytes', tol: .001, right: (f, v) => 440 * v.n, well: () => 'A music CD takes 44 100 samples each second with 16 bits each.', work: (f, v) => `<p>Samples = 440 × ${v.n} = ${440 * v.n}</p><p>Each sample is 8 bits, or 1 byte, so the file is <strong>${440 * v.n} bytes</strong>.</p>`, slips: [[(f, v) => 440 * v.n * 8, 'That is the number of bits. Divide by 8.']] },
  exact: v => 440 * v.n, close: .001,
  limits: 'The wave is a pure tone. Real sound holds many tones at once and must be sampled more than twice as fast as its highest one.',
  scene: (v, m, u, last) => { const t = last ? 1 : u, X = 60, W = 480, Y = 330, H = 230, f = q => 4 + 3.6 * Math.sin(2 * Math.PI * q), y = z => Y - z / 8 * H; let a = '', b = '', d = ''; for (let i = 0; i <= 100; i++) a += `${i ? 'L' : 'M'}${X + W * i / 100} ${y(f(i / 50))}`; const N = v.n * 2, up = Math.floor(N * t); for (let i = 0; i < up; i++) { const z = (Math.min(m.L - 1, Math.floor(f(i / v.n) / m.d)) + .5) * m.d; b += `${i ? 'L' : 'M'}${X + W * i / N} ${y(z)}H${X + W * (i + 1) / N}`; d += `<circle cx="${X + W * i / N}" cy="${y(f(i / v.n))}" r="${v.n > 16 ? 3 : 5}" fill="#ffd34d"/>`; } let s = `<rect x="40" y="80" width="520" height="270" rx="12" fill="#0d1520" stroke="#6b7a90" stroke-width="3"/>`; if (v.b < 5) for (let i = 0; i <= m.L; i++) s += `<path d="M${X} ${y(i * m.d)}h${W}" stroke="#fff" stroke-opacity=".18"/>`; return s + `<path d="${a}" fill="none" stroke="#7de8ff" stroke-width="3" stroke-opacity=".8"/>` + (b ? `<path d="${b}" fill="none" stroke="#ff8fb8" stroke-width="4"/>` : '') + d + art.text(40, 40, `${v.b} bit${v.b > 1 ? 's' : ''} gives ${m.L} levels`, 21) + art.text(40, 66, `Each step is ${m.d.toFixed(3)} V`, 16) + art.text(40, 384, 'Blue: the real wave. Pink: the copy made from numbers.', 16) + art.text(40, 410, `Bits stored for one wave: ${v.b * v.n}`, 16); },
  quiz: () => [
    [1, 'What is an analogue signal?', 'One that can have any value in a range', ['One that is only 0 or 1', 'One made of letters', 'One with no voltage'], 'Your voice is an analogue signal.', {}],
    [2, 'How many levels can 4 bits show?', '16', ['4', '8', '32'], '2⁴', { b: 4 }],
    [2, 'What does an analogue-to-digital converter do?', 'It turns a voltage into a number', ['It turns a number into a sound', 'It makes a signal louder', 'It removes all bits'], 'It measures the voltage many times each second.', {}],
    [3, 'What is the binary number 1011 in decimal?', '11', ['13', '7', '1011'], '8 + 2 + 1', {}],
    [4, 'Why can a digital signal be copied many times without getting worse?', 'Small noise does not change a 0 into a 1', ['It has no voltage', 'It is always faster', 'Noise cannot enter a wire'], 'The receiver only has to tell high from low.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
