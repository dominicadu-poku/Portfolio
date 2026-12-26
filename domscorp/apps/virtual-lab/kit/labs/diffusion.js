(function (Kit) {
const { round, slip, art } = Kit;
const GAS = { hcl: ['HCl', 36.5], hbr: ['HBr', 81], x: ['acid gas X', 128] }, spot = v => { const r = Math.sqrt(GAS[v.g][1] / 17); return v.L * r / (1 + r); };
Kit.add({
  id: 'diffusion', name: 'Diffusion of gases', subject: 'Chemistry', year: 1, code: '1.1.1.CS3', from: 'Chemistry learner material, SHS 1, Activity 4.11',
  finds: 'Race two gases and compare their speeds.', wall: ['#4a4f8f', '#2c2f5e'],
  aim: 'Ammonia starts at one end of a tube and an acid gas at the other. Where do they meet?',
  steps: ['Choose the acid gas and the tube length.', 'Let both gases go at the same time.', 'Measure from each end to the white ring.'],
  words: [[/diffus|effus/, 7], [/graham/, 8], [/ammonia.*(hydrogen chloride|hcl)|white ring/, 5], [/spread.*(smell|gas)|smell/, 4], [/molar mass|molecular mass/, 1.5]],
  set: { g: { label: 'Acid gas', of: { hcl: 'Hydrogen chloride, HCl', hbr: 'Hydrogen bromide, HBr', x: 'Unknown acid gas X' }, start: 'hcl' }, L: { label: 'Tube length', min: 40, max: 100, step: 10, unit: ' cm', start: 80 } }, hold: ['g'], button: 'Let the gases go', time: 3000,
  tip: 'A white solid forms where the gases meet. The lighter gas travels further in the same time.',
  model: v => ({ a: spot(v) }),
  read: (v, m) => { const a = round(m.a + slip(.35), 1); return { L: v.L, a, b: round(v.L - a, 1) }; },
  cols: [['L', 'Tube, cm'], ['a', 'Ammonia went, cm', 1], ['b', 'Acid gas went, cm', 1]],
  x: { k: 'b', label: 'Acid gas distance, cm', name: 'tube length', least: 40 }, y: { k: 'a', label: 'Ammonia distance, cm', least: 60 },
  sweep: () => [40, 50, 60, 70, 80, 90, 100].map(L => ({ L })),
  found: f => `Gradient = <strong>${f.m.toFixed(2)}</strong>. In the same time ammonia travels ${f.m.toFixed(2)} times as far, so it diffuses ${f.m.toFixed(2)} times as fast.`,
  ask: { title: 'Find the molar mass', q: v => `Use Graham's law to find the molar mass of ${GAS[v.g][0]} from your gradient. The molar mass of ammonia is 17 g/mol.`, unit: 'g/mol', tol: .05,
    right: f => 17 * f.m ** 2, well: (w, v) => v.g === 'x' ? `Your value is ${w.toFixed(0)} g/mol. Hydrogen iodide, HI, is 128 g/mol, so X is probably HI.` : `The accepted value is ${GAS[v.g][1]} g/mol.`,
    work: f => `<p>Ratio of speeds = √(M of acid gas ÷ M of ammonia)</p><p>M = 17 × ${f.m.toFixed(2)}² = <strong>${(17 * f.m ** 2).toFixed(1)} g/mol</strong></p>`,
    slips: [[f => 17 * f.m, 'Square the ratio first. Graham\'s law uses the square root of the molar mass.'], [f => 17 / f.m ** 2, 'You divided. The acid gas is slower, so it must be heavier than ammonia.']] },
  exact: v => GAS[v.g][1],
  limits: 'The model uses the ideal ratio from Graham\'s law. In a real tube, air currents and collisions with air make the ratio smaller, and the ring takes minutes to form. Ammonia and the acid gases burn eyes and lungs, so this needs a fume hood and a teacher.',
  scene: (v, m, u, last) => {
    const px = 5, x0 = 300 - v.L * px / 2, L = v.L * px, ring = x0 + (last ? last.a : m.a) * px, on = u > 0; let s = art.bench + `<path d="M${x0 + 30} 416V250h20v166zM${x0 + L - 50} 416V250h20v166z" fill="#b98a55"/>`;
    s += `<rect x="${x0}" y="180" width="${L}" height="64" rx="10" fill="#eef6fb" fill-opacity=".3"/>`;
    for (let i = 0; i < 40; i++) { const f = ((i * 37) % 40) / 40, y = 189 + (i * 13) % 47; s += `<circle cx="${x0 + 8 + (m.a * px - 14) * u * (.35 + .65 * f)}" cy="${y}" r="3.500" fill="#8fd0ff"/><circle cx="${x0 + L - 8 - ((v.L - m.a) * px - 14) * u * (.35 + .65 * f)}" cy="${y}" r="4.500" fill="#ffb27a"/>`; }
    s += `<rect x="${x0}" y="180" width="${L}" height="64" rx="10" fill="none" stroke="#fff" stroke-width="4"/><circle cx="${x0 + 8}" cy="212" r="20" fill="#d6ecfa"/><circle cx="${x0 + L - 8}" cy="212" r="20" fill="#ffe0c6"/><rect x="${x0 - 22}" y="188" width="18" height="48" rx="3" fill="#a5672f"/><rect x="${x0 + L + 4}" y="188" width="18" height="48" rx="3" fill="#a5672f"/>`;
    if (last) s += `<rect x="${ring - 6}" y="183" width="12" height="58" fill="#fff"/><path d="M${ring - 13} 186v52M${ring + 13} 186v52" stroke="#fff" stroke-opacity=".6" stroke-width="6"/><path d="M${x0} 160H${ring}M${ring} 160H${x0 + L}" stroke="#fff" stroke-width="2"/><path d="M${x0} 150v20M${ring} 150v20M${x0 + L} 150v20" stroke="#fff" stroke-width="2"/>` + art.text((x0 + ring) / 2, 148, `${last.a.toFixed(1)} cm`, 20, 'middle') + art.text((x0 + L + ring) / 2, 148, `${last.b.toFixed(1)} cm`, 20, 'middle');
    return s + art.text(x0, 290, 'Ammonia, NH₃', 16) + art.text(x0 + L, 290, GAS[v.g][0], 16, 'end') + art.text(300, 60, last ? 'A white ring has formed' : on ? 'The gases are spreading' : 'Ready', 20, 'middle');
  },
  quiz: pick => {
    const [A, a, B, b, r] = pick([['helium', 4, 'methane', 16, 2], ['hydrogen', 2, 'oxygen', 32, 4], ['methane', 16, 'sulfur dioxide', 64, 2]]);
    return [
      [1, 'What is diffusion?', 'Particles spreading out because they move at random', ['Particles pushed along by a wind', 'Particles sinking because they are heavy', 'Particles joining to make a solid'], 'Each particle moves at random, so a gas spreads from where there is more of it to where there is less.', {}],
      [2, `${A[0].toUpperCase() + A.slice(1)} (${a} g/mol) and ${B} (${b} g/mol) diffuse at the same temperature. How much faster is ${A}?`, `${r} times`, [`${b / a} times`, `${r * 3} times`, 'They have the same speed'], `Ratio = √(${b} ÷ ${a}) = ${r}.`, {}],
      [2, 'Why does the ring form closer to the acid gas?', 'The acid gas has heavier particles, so it is slower', ['The acid gas starts later', 'Ammonia has heavier particles', 'The tube slopes'], 'Both gases travel for the same time. The slower one covers less distance.', { g: 'hbr' }],
      [3, 'What is the white solid in the ring when HCl is used?', 'Ammonium chloride', ['Ammonium hydroxide', 'Sodium chloride', 'Chlorine'], 'NH₃ + HCl → NH₄Cl. It is a white solid.', { g: 'hcl' }],
      [4, 'The whole tube is warmed evenly. What changes?', 'The ring forms sooner, in the same place', ['The ring forms sooner, near the middle', 'The ring forms later, in the same place', 'No ring forms'], 'Both gases speed up by the same factor, so the ratio of distances does not change.', {}]
    ];
  }
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
