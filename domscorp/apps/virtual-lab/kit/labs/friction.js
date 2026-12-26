(function (Kit) {
const { round, slip, art } = Kit;
const MU = { wood: ['Wood on wood', .42, .3, '#a5672f'], rubber: ['Rubber on concrete', .8, .62, '#8a8f92'], steel: ['Oiled steel', .12, .08, '#c3ccd2'], sand: ['Wood on sandpaper', .65, .55, '#c9a25a'] };
const mu = v => MU[v.s][v.k === 'start' ? 1 : 2];
Kit.add({
  id: 'friction', name: 'Friction', subject: 'Physics', year: 2, code: '2.1.4.CS1', from: 'Physics learner material, SHS 2, Activity 5.8',
  finds: 'Drag a loaded block and find the coefficient of friction.', wall: ['#7a4a1c', '#4b2d10'],
  aim: 'Pull a block along a surface. What decides the size of the friction?',
  steps: ['Choose the surfaces.', 'Add load and pull.', 'Compare the force to start with the force to keep moving.'],
  words: [[/friction/, 9], [/coefficient/, 5], [/rough|smooth surface|slip(s|ping|pery)?\b/, 4], [/drag.*block|pull.*block/, 6]],
  set: { s: { label: 'Surfaces', of: Object.fromEntries(Object.entries(MU).map(([k, x]) => [k, x[0]])), start: 'wood' }, k: { label: 'Measure', of: { start: 'Force to start it', keep: 'Force to keep it moving' }, start: 'start' }, m: { label: 'Block and load', min: .5, max: 4, step: .5, unit: ' kg', dp: 1, start: 1.5 } }, hold: ['s', 'k'], button: 'Pull the block', time: 1000,
  tip: 'On a level surface, the surface pushes up with a force equal to the weight. This is the normal force.',
  model: v => ({ N: v.m * 9.8, F: mu(v) * v.m * 9.8 }), read: (v, m) => ({ N: round(m.N, 1), F: round(m.F * (1 + slip(.03)), 1), k: v.k === 'start' ? 'Starting' : 'Moving' }),
  cols: [['k', 'Friction'], ['N', 'Normal force, N', 1], ['F', 'Pull, N', 1]],
  x: { k: 'N', label: 'Normal force, N', name: 'load', max: 40, step: 10 }, y: { k: 'F', label: 'Pull, N', least: 5 },
  sweep: () => [.5, 1, 1.5, 2, 2.5, 3, 3.5, 4].map(m => ({ m })),
  found: f => `Gradient = <strong>${f.m.toFixed(2)}</strong>. Friction is proportional to the normal force. The gradient is the coefficient of friction and has no unit.`,
  ask: { title: 'Use the coefficient', q: 'A box with a normal force of <strong>250 N</strong> rests on the same surfaces. What pull does your line predict?', unit: 'N', tol: .04, right: f => f.m * 250, well: (w, v) => `The coefficient for ${MU[v.s][0].toLowerCase()} here is about ${mu(v)}.`, work: f => `<p>Friction = coefficient × normal force</p><p>= ${f.m.toFixed(3)} × 250 = <strong>${(f.m * 250).toFixed(0)} N</strong></p>` },
  exact: v => mu(v) * 250, close: .1,
  limits: 'Real coefficients change with dust, damp and wear, so tables give only typical values. The model assumes the pull is level.',
  scene: (v, m, u, last) => {
    const mv = v.k === 'keep' ? (last ? 1 : u) * 70 : last ? 6 : 0, x = 120 + mv, F = last ? m.F : v.k === 'keep' ? m.F : m.F * u, n = Math.round(v.m * 2) - 1; let s = art.bench + `<rect x="30" y="300" width="540" height="20" fill="${MU[v.s][3]}"/><path d="M60 320h22v96H60zM520 320h22v96h-22z" fill="#8a9097"/>`; for (let i = 0; i < 54; i++) s += `<path d="M${32 + i * 10} 300l5-4 5 4" fill="${MU[v.s][3]}"/>`;
    s += `<rect x="${x}" y="236" width="120" height="60" rx="3" fill="#d9a066" stroke="#6b3a1a" stroke-width="3"/>`; for (let i = 0; i < n; i++) s += `<rect x="${x + 12 + (i % 2) * 50}" y="${210 - Math.floor(i / 2) * 24}" width="46" height="22" rx="3" fill="#59646b"/>`;
    s += `<path d="M${x + 120} 266h40" stroke="#fff" stroke-width="3"/><rect x="${x + 160}" y="250" width="130" height="32" rx="6" fill="#f4efe0"/><path d="M${x + 170 + F * 3.2} 250v32" stroke="#d1341f" stroke-width="4"/><path d="M${x + 290} 266h40" stroke="#fff" stroke-width="5"/><path d="M${x + 326} 254l20 12-20 12z" fill="#7fe0a8"/>`;
    for (let i = 0; i < 9; i++) s += `<path d="M${x + 170 + i * 13} 250v8" stroke="#1d2529" stroke-width="2"/>`; s += `<path d="M${x - 4} 290h${-20 - m.F * 1.6}" stroke="#ff8a6a" stroke-width="6"/><path d="M${x - 20 - m.F * 1.6} 280l-14 10 14 10z" fill="#ff8a6a"/>`;
    return s + art.screen(400, 60, 160, last ? last.F.toFixed(1) + ' N' : F.toFixed(1) + ' N', 'Pull') + art.text(40, 60, MU[v.s][0], 20) + art.text(40, 86, `${v.m.toFixed(1)} kg in all`, 16);
  },
  quiz: pick => { const c = pick([.2, .3, .5]), N = pick([40, 60, 80]); return [
    [1, 'In which direction does friction act on a sliding object?', 'Opposite to the motion', ['In the direction of motion', 'Upwards', 'Downwards'], 'Friction opposes sliding.', { k: 'keep' }],
    [2, `The coefficient of friction is ${c} and the normal force is ${N} N. What is the friction?`, `${+(c * N).toFixed(0)} N`, [`${(N / c).toFixed(0)} N`, `${N + 1} N`, `${(c * N * 10).toFixed(0)} N`], 'Friction = coefficient × normal force.', {}],
    [2, 'Which is larger for the same surfaces?', 'The force to start sliding', ['The force to keep sliding', 'They are always equal', 'It depends on the colour'], 'Static friction can be larger than sliding friction.', { k: 'start' }],
    [3, 'Why do car tyres have grooves?', 'They let water out so that the rubber grips a wet road', ['They make the tyre lighter', 'They remove all friction', 'They keep the tyre warm'], 'A layer of water under the tyre cuts the friction.', { s: 'rubber' }],
    [4, 'A block just starts to slide when a plank is tilted to 35°. What is the coefficient of static friction?', '0.70', ['0.57', '0.82', '35'], 'The coefficient is tan 35° = 0.70.', {}]
  ]; }
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
