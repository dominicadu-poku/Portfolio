(function (Kit) {
const { round, slip, art } = Kit;
Kit.add({
  id: 'chain', name: 'Control a chain reaction', subject: 'Physics', year: 3, code: '3.4.2.CS1', from: 'Physics learner material, SHS 3, nuclear energy (the activity is our own)',
  finds: 'Use control rods to keep a reactor steady.', wall: ['#2b4a5c', '#172b37'],
  aim: 'Each fission sets free new neutrons. How do control rods keep the reaction steady?',
  steps: ['Push the control rods in or pull them out.', 'Follow the fissions from one generation to the next.', 'Find the setting where the number stays the same.'],
  words: [[/chain reaction/, 13], [/control rods?|moderator/, 12], [/nuclear (reactor|power)|reactor/, 10], [/critical mass|\bfission\b/, 9]],
  set: { r: { label: 'Control rods pushed in', min: 0, max: 100, step: 10, unit: '%', start: 20 }, n: { label: 'Generation', min: 0, max: 10, step: 1, unit: '', start: 5 } }, hold: ['r'], button: 'Count the fissions', time: 1300, curve: true,
  tip: 'The reaction starts with 100 fissions. k is the number of new fissions that each one causes.',
  model: v => { const k = 1.3 - .006 * v.r; return { k, N: 100 * k ** v.n }; }, read: (v, m) => ({ n: v.n, N: Math.max(0, Math.round(m.N * (1 + (v.n ? slip(.02) : 0)))), s: Math.abs(m.k - 1) < .001 ? 'Steady' : m.k > 1 ? 'Growing' : 'Dying out' }), cols: [['n', 'Generation'], ['N', 'Fissions'], ['s', 'Reaction']],
  x: { k: 'n', label: 'Generation', name: 'generation', max: 11, step: 2 }, y: { k: 'N', label: 'Fissions', least: 200 }, sweep: () => [0, 2, 4, 6, 8, 10].map(n => ({ n })),
  found: (f, v) => { const k = 1.3 - .006 * v.r; return `Here each fission causes <strong>${k.toFixed(2)}</strong> new ones, so the reaction ${Math.abs(k - 1) < .001 ? 'is steady' : k > 1 ? 'grows' : 'dies out'}.`; },
  ask: { title: 'Hold it steady', q: 'k falls from 1.30 with the rods out to 0.70 with the rods fully in, in a straight line. How far in must the rods be for a <strong>steady</strong> reaction?', unit: '%', tol: .02, right: () => 50, well: () => 'A real reactor works at exactly k = 1. Its operators move the rods a little to change the power.', work: () => '<p>A steady reaction needs k = 1.</p><p>k = 1.30 − 0.006 × rods, so rods = 0.30 ÷ 0.006 = <strong>50%</strong></p>' },
  exact: () => 50,
  limits: 'A small model. In a real reactor each generation takes a fraction of a second, and some neutrons come late, which makes control possible.',
  scene: (v, m, u, last) => { const t = last ? 1 : u, d = v.r * 2.1; let s = '<path d="M60 110h330v270q0 20-20 20H80q-20 0-20-20z" fill="#2f7fae" fill-opacity=".6" stroke="#fff" stroke-width="5"/>'; for (let i = 0; i < 5; i++) s += `<path d="M${84 + i * 62} 150h32v230h-32z" fill="#5fae4a" stroke="#cfe9c4" stroke-width="2"/>`; for (let i = 0; i < 4; i++) s += `<path d="M${124 + i * 62} ${20 + d * .47}h14v${130 + d * .53 + (v.r ? 0 : 0)}h-14z" fill="#23272b" stroke="#8a9097" stroke-width="2"/>`; const N = Math.min(60, Math.round(m.N * t / 12)); for (let i = 0; i < N; i++) { const x = 90 + (i * 47) % 270, y = 160 + (i * 71) % 210; s += `<circle cx="${x}" cy="${y}" r="5" fill="#ffe27a"/><circle cx="${x}" cy="${y}" r="10" fill="#ff8a3c" fill-opacity=".35"/>`; } return s + art.bench.slice(0, 0) + art.text(225, 428, 'Green: uranium fuel. Black: control rods.', 15, 'middle') + art.screen(420, 100, 150, last ? String(last.N) : '?', `Fissions, generation ${v.n}`) + art.text(420, 230, `k = ${m.k.toFixed(2)}`, 24) + art.text(420, 264, Math.abs(m.k - 1) < .001 ? 'Steady' : m.k > 1 ? 'Growing' : 'Dying out', 20, 'start', Math.abs(m.k - 1) < .001 ? '#a5efc0' : m.k > 1 ? '#ffb3a0' : '#bfe0ff'); },
  quiz: () => [
    [1, 'What starts the fission of a uranium-235 nucleus?', 'A slow neutron', ['A fast proton', 'A flame', 'A beta particle'], 'The nucleus takes it in and splits.', {}],
    [2, 'What do control rods do?', 'They absorb neutrons', ['They slow neutrons down', 'They make neutrons', 'They cool the fuel'], 'They are made of boron or cadmium.', { r: 100 }],
    [2, 'What does the moderator do?', 'It slows neutrons down', ['It absorbs all neutrons', 'It splits the nuclei', 'It carries electricity'], 'Slow neutrons cause fission more easily.', {}],
    [3, 'Each fission causes 2 more. How many fissions are in the 10th generation, if one starts it?', '1024', ['20', '100', '512'], '2¹⁰', {}],
    [4, 'Why does a small piece of uranium-235 not explode?', 'Too many neutrons escape through its surface', ['It has no neutrons', 'It is too cold', 'Its nuclei are too light'], 'Below the critical mass, k is less than 1.', { r: 80 }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
