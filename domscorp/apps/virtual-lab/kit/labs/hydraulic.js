(function (Kit) {
const { round, slip, art } = Kit;
Kit.add({
  id: 'hydraulic', name: 'Hydraulic press', subject: 'Physics', year: 1, code: '1.1.4.CS2', from: 'Physics learner material, SHS 1, Activities 2.16B and 2.18',
  finds: 'Lift a heavy load with a small push.', wall: ['#5b5a1a', '#38370d'],
  aim: 'Push down on a small piston. How much can the large piston lift?',
  steps: ['Choose the area of the large piston.', 'Set your push on the small piston.', 'Compare the load lifted with your push.'],
  words: [[/hydraulic|pascal'?s (law|principle)/, 9], [/piston|car jack|\bjack\b|brakes?/, 5], [/pressure/, 1.5]],
  set: { A: { label: 'Area of the large piston', of: { 50: '50 cm²', 100: '100 cm²', 200: '200 cm²' }, start: '100' }, F: { label: 'Push on the small piston (5 cm²)', min: 10, max: 100, step: 10, unit: ' N', start: 40 } }, hold: ['A'], button: 'Find the largest load it lifts',
  tip: 'Oil fills the space between the pistons. Oil hardly squeezes, so it passes the pressure on equally everywhere.',
  model: v => ({ p: v.F / 5 * 10, L: v.F * v.A / 5 }), read: (v, m) => ({ F: v.F, p: round(m.p, 0), L: round(m.L * (1 + slip(.015)), 0) }),
  cols: [['F', 'Push, N'], ['p', 'Oil pressure, kPa'], ['L', 'Load lifted, N']],
  x: { k: 'F', label: 'Push, N', name: 'push', max: 110, step: 20 }, y: { k: 'L', label: 'Load lifted, N', least: 400 },
  sweep: () => [10, 20, 40, 60, 80, 100].map(F => ({ F })),
  found: (f, v) => `Gradient = <strong>${f.m.toFixed(1)}</strong>. The press multiplies your push by the ratio of the areas, ${v.A} ÷ 5.`,
  ask: { title: 'What is the price of the bigger force?', q: 'The small piston is pushed down by <strong>30 cm</strong>. The same volume of oil goes under the large piston. How far does the large piston rise?', unit: 'cm', tol: .03,
    right: f => 30 / f.m, well: () => 'You gain force but lose distance. The work you put in equals the work you get out.', work: f => `<p>Force is multiplied by ${f.m.toFixed(1)}, so the distance is divided by ${f.m.toFixed(1)}.</p><p>30 ÷ ${f.m.toFixed(1)} = <strong>${(30 / f.m).toFixed(2)} cm</strong></p>`,
    slips: [[f => 30 * f.m, 'It cannot rise further than you push. You would get energy from nothing.'], [() => 30, 'The large piston has more area, so the same oil lifts it less.']] },
  exact: v => 30 / (v.A / 5),
  limits: 'The pistons have no weight or friction, and the oil does not squeeze at all. A real press lifts a little less.',
  scene: (v, m, u, last) => {
    const W = 50 + v.A * .7, x = 540 - W, oil = '#e8a13a', a = 40 + v.F * .5; let s = art.bench;
    s += `<path d="M90 220h36v130H${x}V230h${W}v170H90z" fill="${oil}"/><path d="M88 130v272h${454}V170M128 130v218H${x - 2}V170" fill="none" stroke="#fff" stroke-width="4"/>`;
    s += `<rect x="91" y="206" width="34" height="16" fill="#39434a"/><path d="M108 206V${100}" stroke="#39434a" stroke-width="10"/><path d="M108 ${92 - a}V84" stroke="#7fe0a8" stroke-width="9"/><path d="M94 80h28l-14 20z" fill="#7fe0a8"/>` + art.text(134, 66, `${v.F} N`, 20);
    const h = Math.min(110, 22 + m.L * .024); s += `<rect x="${x + 1}" y="214" width="${W - 2}" height="18" fill="#39434a"/><rect x="${x + W / 2 - 40}" y="${214 - h}" width="80" height="${h}" rx="5" fill="#a3b0b8"/>` + art.text(x + W / 2, 214 - h - 12, last ? `${last.L} N` : 'Load?', 20, 'middle');
    for (const [px, py] of [[108, 300], [230, 376], [330, 376], [x + W / 2, 300]]) s += `<circle cx="${px}" cy="${py}" r="5" fill="#fff"/><path d="M${px} ${py - 16}v32M${px - 16} ${py}h32" stroke="#fff" stroke-width="2"/>`;
    return s + art.screen(196, 180, 140, `${m.p.toFixed(0)} kPa`, 'Oil pressure') + art.text(80, 200, '5 cm²', 15, 'end') + art.text(x + W / 2, 262, `${v.A} cm²`, 16, 'middle', '#2b1d00', 800);
  },
  quiz: pick => { const r = pick([10, 20, 40]), f = pick([30, 50, 80]); return [
    [1, "What does Pascal's principle say?", 'Pressure on an enclosed liquid is passed on equally in all directions', ['Pressure in a liquid is greatest at the top', 'Liquids can be squeezed easily', 'Force is the same on every piston'], 'The pressure is the same. The force depends on the area.', {}],
    [2, `The large piston has ${r} times the area of the small one. A push of ${f} N is used. What load can it lift?`, `${r * f} N`, [`${(f / r).toFixed(1)} N`, `${r + f} N`, `${f} N`], 'Load = push × ratio of areas.', {}],
    [2, 'Why is oil used and not air?', 'Oil hardly squeezes, so the pressure passes on at once', ['Oil is lighter than air', 'Air has no pressure', 'Oil gives extra energy'], 'With air, most of your push would only squeeze the air.', {}],
    [3, 'A push of 100 N acts on 5 cm². What is the pressure?', '200 kPa', ['20 kPa', '500 kPa', '2 kPa'], '5 cm² = 5 × 10⁻⁴ m². 100 ÷ (5 × 10⁻⁴) = 200 000 Pa.', { F: 100 }],
    [4, 'Air bubbles get into a car\'s brake pipes. What happens?', 'The pedal goes down further and the brakes work poorly', ['The brakes work better', 'Nothing changes', 'The brakes lock on'], 'The bubbles squeeze, so less pressure and less movement reach the brakes.', {}]
  ]; }
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
