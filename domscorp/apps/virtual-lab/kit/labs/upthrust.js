(function (Kit) {
const { round, slip, art } = Kit;
const RHO = { water: ['Fresh water', 1000, '#7fc9e8'], sea: ['Sea water', 1030, '#69c4d0'], oil: ['Cooking oil', 920, '#f0cf6a'], syrup: ['Sugar syrup', 1300, '#d79a4a'] };
Kit.add({
  id: 'upthrust', name: "Archimedes' principle", subject: 'Physics', year: 2, code: '2.1.1.CS1', from: 'Physics learner material, SHS 2, Activity 1.13',
  finds: 'Lower a block into water and measure the upthrust.', wall: ['#1b5876', '#10384c'],
  aim: 'Lower a metal block into a liquid. How is the upthrust linked to the liquid pushed aside?',
  steps: ['Choose a liquid.', 'Lower the block and read the spring balance.', 'Plot upthrust against the volume pushed aside.'],
  words: [[/archimedes/, 10], [/up.?thrust|buoyan/, 9], [/displace/, 6], [/apparent weight|loss in weight|(less|lighter).*water/, 7], [/\bdensity\b/, 3], [/float|sink/, 2]],
  set: { q: { label: 'Liquid', of: Object.fromEntries(Object.entries(RHO).map(([k, l]) => [k, l[0]])), start: 'water' }, V: { label: 'Volume under the liquid', min: 0, max: 100, step: 10, unit: ' cm³', start: 50 } }, hold: ['q'],
  tip: 'The aluminium block weighs 2.65 N in air and has a volume of 100 cm³.',
  model: v => ({ U: RHO[v.q][1] * v.V * 9.8e-6, W: 2.65 - RHO[v.q][1] * v.V * 9.8e-6 }), read: (v, m) => { const W = round(m.W + (v.V ? slip(.012) : 0), 2); return { V: v.V, W, U: round(2.65 - W, 2) }; },
  cols: [['V', 'Volume under, cm³'], ['W', 'Balance, N', 2], ['U', 'Upthrust, N', 2]],
  x: { k: 'V', label: 'Volume of liquid pushed aside, cm³', name: 'volume under the liquid', max: 110, step: 20 }, y: { k: 'U', label: 'Upthrust, N', max: 1.5, step: .3, dp: 1 },
  sweep: () => [0, 20, 40, 60, 80, 100].map(V => ({ V })),
  found: f => `Gradient = <strong>${f.m.toFixed(4)} N/cm³</strong>. This is the weight of 1 cm³ of the liquid, so the upthrust equals the weight of the liquid pushed aside.`,
  ask: { title: 'Find the density of the liquid', q: 'Your gradient is the weight of 1 cm³ of liquid. Take g = 9.8 m/s². What is the density?', unit: 'kg/m³', tol: .02, right: f => f.m * 1e6 / 9.8, well: (w, v) => `The accepted value is about ${RHO[v.q][1]} kg/m³.`,
    work: f => `<p>Weight of 1 m³ = ${f.m.toFixed(5)} × 1 000 000 = ${(f.m * 1e6).toFixed(0)} N</p><p>Density = ${(f.m * 1e6).toFixed(0)} ÷ 9.8 = <strong>${(f.m * 1e6 / 9.8).toFixed(0)} kg/m³</strong></p>`, slips: [[f => f.m * 1e6, 'That is the weight of 1 m³. Divide by g to get the mass.']] },
  exact: v => RHO[v.q][1],
  limits: 'The thread has no weight or volume, and no bubbles stick to the block. The upthrust of the air is left out.',
  scene: (v, m) => {
    const top = 268 - v.V, up = 250 - v.V * .1; let s = art.bench + `<path d="M110 416V40h14v376zM110 44h160v12H110z" fill="#8a9097"/><rect x="236" y="56" width="36" height="110" rx="6" fill="#f4efe0"/>`;
    const y = up + v.V, r = 66 + (m.W / 3) * 88; for (let i = 0; i <= 6; i++) s += `<path d="M236 ${66 + i * 14.7}h${i % 2 ? 9 : 14}" stroke="#1d2529" stroke-width="2"/>${i % 2 ? '' : art.text(262, 71 + i * 14.7, i / 2, 12, 'middle', '#1d2529')}`; s += `<path d="M236 ${r}h36" stroke="#d1341f" stroke-width="3"/><path d="M254 166V${y - 100 + 20}" stroke="#fff" stroke-width="2"/>`;
    const L = 270 - v.V * .1; s += `<path d="M154 ${L - 0}h200v${392 - L}h-200z" fill="${RHO[v.q][2]}" fill-opacity=".75"/><path d="M150 230v158q0 8 8 8h192q8 0 8-8V230" fill="none" stroke="#fff" stroke-width="5"/>`; const by = L + v.V - 100; s = s.replace(`V${y - 80}"`, `V${by}"`);
    s += `<rect x="224" y="${by}" width="60" height="100" fill="#b9c2c8" fill-opacity=".9" stroke="#59646b" stroke-width="2"/>`; for (let i = 1; i < 5; i++) s += `<path d="M224 ${by + i * 20}h14" stroke="#59646b" stroke-width="2"/>`;
    if (v.V) s += `<path d="M310 ${by + 90}v${-20 - m.U * 34}" stroke="#7fe0a8" stroke-width="7"/><path d="M299 ${by + 72 - m.U * 34}h22l-11-18z" fill="#7fe0a8"/>`;
    return s + art.screen(410, 60, 150, m.W.toFixed(2) + ' N', 'Spring balance') + art.screen(410, 180, 150, m.U.toFixed(2) + ' N', 'Upthrust') + art.text(485, 300, RHO[v.q][0], 18, 'middle');
  },
  quiz: pick => { const a = pick([8, 10, 12]), b = pick([3, 5, 6]); return [
    [1, "What does Archimedes' principle say?", 'Upthrust equals the weight of the fluid pushed aside', ['Upthrust equals the weight of the object', 'Upthrust equals the depth of the object', 'All objects float in water'], 'It is true for objects that float and objects that sink.', {}],
    [2, `A stone weighs ${a} N in air and ${b} N in water. What is the upthrust?`, `${a - b} N`, [`${a + b} N`, `${a} N`, `${a * b} N`], 'Upthrust = weight in air − reading in water.', {}],
    [2, 'The block is fully under water and then goes deeper. What happens to the upthrust?', 'It stays the same', ['It increases', 'It decreases', 'It becomes zero'], 'The volume of water pushed aside does not change.', { V: 100 }],
    [3, 'In which liquid does the balance read least with the block fully under?', 'Sugar syrup', ['Fresh water', 'Cooking oil', 'Sea water'], 'The densest liquid gives the largest upthrust.', { q: 'syrup', V: 100 }],
    [4, 'A crown weighs 20 N in air and 18 N in water. What is its relative density?', '10', ['0.9', '1.1', '9'], 'Relative density = weight ÷ upthrust in water = 20 ÷ 2.', {}]
  ]; }
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
