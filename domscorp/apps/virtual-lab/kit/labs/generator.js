(function (Kit) {
const { round, slip, art } = Kit;
Kit.add({
  id: 'generator', name: 'Turn a generator', subject: 'Physics', year: 3, code: '3.3.3.CS1', from: 'Physics learner material, SHS 3, electromagnetic induction (the activity is our own)',
  finds: 'Spin a coil in a field and make a voltage.', wall: ['#3b4a2a', '#232d18'],
  aim: 'The water at Akosombo turns huge generators. What makes the voltage larger?',
  steps: ['Choose the number of turns.', 'Spin the coil faster.', 'Plot the peak voltage.'],
  words: [[/generator|dynamo|alternator/, 11], [/akosombo|hydro.?(electric|power)/, 8], [/(spin|rotat|turn).*coil|coil.*(spin|rotat)/, 9], [/slip rings?|commutator/, 6]],
  set: { N: { label: 'Turns on the coil', of: { 50: '50', 100: '100', 200: '200' }, start: '100' }, f: { label: 'Turns of the handle each second', min: 1, max: 10, step: 1, unit: '', start: 4 } }, hold: ['N'], button: 'Spin the coil', time: 1500,
  tip: 'The coil has an area of 0.010 m² and the field is 0.20 T.',
  model: v => ({ E: v.N * .2 * .01 * 2 * Math.PI * v.f }), read: (v, m) => ({ f: v.f, E: round(m.E * (1 + slip(.015)), 2) }), cols: [['f', 'Turns each second'], ['E', 'Peak voltage, V', 2]],
  x: { k: 'f', label: 'Turns each second', name: 'speed', max: 11, step: 2 }, y: { k: 'E', label: 'Peak voltage, V', least: 4 }, sweep: () => [1, 3, 5, 7, 9, 10].map(f => ({ f })),
  found: f => `Gradient = <strong>${f.m.toFixed(3)} V</strong> for each turn per second. The peak voltage is proportional to the speed: E = 2πfNBA.`,
  ask: { title: 'Find the magnetic field', q: v => `Use gradient = 2πNBA with N = ${v.N} and A = 0.010 m² to find <strong>B</strong>.`, unit: 'T', tol: .05, right: (f, v) => f.m / (2 * Math.PI * v.N * .01), well: () => 'Power stations in Ghana turn their generators so that the mains is always 50 Hz.', work: (f, v) => `<p>B = ${f.m.toFixed(3)} ÷ (2π × ${v.N} × 0.010) = <strong>${(f.m / (2 * Math.PI * v.N * .01)).toFixed(3)} T</strong></p>`, slips: [[(f, v) => f.m / (v.N * .01), 'Do not forget the 2π.']] },
  exact: () => .2,
  limits: 'Nothing is joined to the generator, so it turns easily. When a lamp is joined, the coil becomes harder to turn, because the energy must come from your hand.',
  scene: (v, m, u, last) => { const a = u && !last ? u * v.f * 3 : .6, w = 74 * Math.cos(a), s = Math.sin(a); let g = ''; for (let i = 0; i <= 150; i++) g += `${i ? 'L' : 'M'}${50 + i * 3.3} ${362 - 34 * (m.E / 25.2) ** .5 * Math.sin(i / 150 * 2 * Math.PI * v.f)}`; return `<path d="M50 90h90v160H50z" fill="#c4221d"/><path d="M340 90h90v160h-90z" fill="#2456d6"/>` + art.text(95, 182, 'N', 34, 'middle') + art.text(385, 182, 'S', 34, 'middle') + `<path d="M150 130h180M150 170h180M150 210h180" stroke="#fff" stroke-opacity=".3" stroke-width="2"/><path d="M${240 - w} ${110 - 14 * s}L${240 + w} ${110 + 14 * s}L${240 + w} ${230 + 14 * s}L${240 - w} ${230 - 14 * s}z" fill="#ffb51e" fill-opacity=".15" stroke="#ffb51e" stroke-width="7" stroke-linejoin="round"/><path d="M240 60v50M240 230v46" stroke="#c3ccd2" stroke-width="7"/><path d="M226 262h28M226 274h28" stroke="#d9a531" stroke-width="7"/>` + art.text(240, 44, `${v.N} turns, ${v.f} times each second`, 19, 'middle') + art.screen(450, 110, 135, (last ? last.E : m.E).toFixed(2) + ' V', 'Peak voltage') + '<rect x="40" y="312" width="520" height="100" rx="10" fill="#0d1520"/><path d="M50 362h500" stroke="#fff" stroke-opacity=".3"/>' + `<path d="${g}" fill="none" stroke="#7de8ff" stroke-width="3"/>` + art.text(550, 330, '1 second', 14, 'end'); },
  quiz: () => [
    [1, 'What energy change happens in a generator?', 'Kinetic to electrical', ['Electrical to kinetic', 'Heat to light', 'Chemical to electrical'], 'A motor does the opposite.', {}],
    [2, 'A generator coil spins three times faster. How does the peak voltage change?', 'It becomes three times larger', ['It stays the same', 'It becomes nine times larger', 'It falls to one third'], 'The field through the coil changes three times faster.', { f: 9 }],
    [2, 'What do the slip rings of an a.c. generator do?', 'They join the turning coil to the fixed wires', ['They make the field', 'They turn a.c. into d.c.', 'They slow the coil'], 'A split ring would give d.c. instead.', {}],
    [3, 'A coil of 100 turns and 0.05 m² spins 10 times a second in 0.1 T. What is the peak voltage?', '31 V', ['5 V', '50 V', '3.1 V'], '2π × 10 × 100 × 0.1 × 0.05', {}],
    [4, 'At which moment is the voltage of a turning coil largest?', 'When the coil lies along the field lines', ['When it faces the field', 'When it stops', 'It is always the same'], 'The field through it is then zero but changing fastest.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
