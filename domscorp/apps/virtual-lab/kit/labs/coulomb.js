(function (Kit) {
const { round, slip, art } = Kit;
Kit.add({
  id: 'coulomb', name: "Coulomb's law", subject: 'Physics', year: 2, code: '2.3.1.CS1', from: 'Physics learner material, SHS 2, Activities 3.6 and 3.8',
  finds: 'Move two charges apart and measure the push.', wall: ['#3a3470', '#231f47'],
  aim: 'Two small spheres carry equal positive charge. How does the force change when they move apart?',
  steps: ['Choose the charge on the spheres.', 'Set the distance and read the force.', 'Plot force against 1/distance².'],
  words: [[/coulomb/, 10], [/force between.*charge|charges?.*force/, 8], [/inverse square/, 6], [/electric (field|force)/, 6], [/point charge/, 8]],
  set: { q: { label: 'Charge on each sphere', of: { 20: '20 nC', 30: '30 nC', 40: '40 nC' }, start: '30' }, r: { label: 'Distance between centres', min: 2, max: 10, step: .5, unit: ' cm', dp: 1, start: 4 } }, hold: ['q'],
  tip: 'One sphere sits on a very sensitive balance. One nanocoulomb (nC) is a billionth of a coulomb.',
  model: v => ({ F: .09 * v.q ** 2 / v.r ** 2 }), read: (v, m) => ({ r: v.r, w: round(1 / v.r ** 2, 4), F: Math.max(0, round(m.F * (1 + slip(.03)) + slip(.05), 2)) }), cols: [['r', 'Distance, cm', 1], ['w', '1/distance²', 4], ['F', 'Force, mN', 2]],
  x: { k: 'w', label: '1/distance², cm⁻²', name: 'distance', max: .28, step: .05, dp: 2 }, y: { k: 'F', label: 'Force, mN', least: 8 },
  sweep: () => [2, 2.5, 3, 4, 5, 7, 10].map(r => ({ r })),
  found: f => `Gradient = <strong>${f.m.toFixed(1)} mN cm²</strong>. The force is proportional to 1/distance². At twice the distance, the force is a quarter.`,
  ask: { title: 'Find the charge', q: 'Force = k × charge² ÷ distance², with k = 9 × 10⁹ N m²/C². In these units, charge² = gradient ÷ 0.09, with the charge in nC. What is the charge on each sphere?', unit: 'nC', tol: .03, right: f => Math.sqrt(f.m / .09), well: (w, v) => `The spheres were given ${v.q} nC each.`, work: f => `<p>Charge² = ${f.m.toFixed(1)} ÷ 0.09 = ${(f.m / .09).toFixed(0)}</p><p>Charge = <strong>${Math.sqrt(f.m / .09).toFixed(1)} nC</strong></p>`, slips: [[f => f.m / .09, 'That is the charge squared. Take the square root.']] },
  exact: v => +v.q,
  limits: 'The model treats each sphere as a point. When real spheres are very close, the charge moves round them and the force is less than this rule gives.',
  scene: (v, m) => {
    const k = 32, y = 200, X = 110, x = X + v.r * k, L = Math.min(110, 14 + m.F * 3); let s = art.bench + `<path d="M${X} ${y}V386M${x} ${y}V386" stroke="#d5dade" stroke-width="7"/><path d="M${X - 34} 386h68v30h-68zM${x - 34} 386h68v30h-68z" fill="#59646b"/>`;
    for (const [q, d] of [[X, -1], [x, 1]]) s += `<circle cx="${q}" cy="${y}" r="21" fill="#e0574a" stroke="#fff" stroke-width="3"/>` + art.text(q, y + 9, '+', 28, 'middle') + `<path d="M${q + d * 26} ${y}h${d * Math.min(L, d < 0 ? 62 : L)}" stroke="#ffe27a" stroke-width="7"/><path d="M${q + d * (26 + Math.min(L, d < 0 ? 62 : L))} ${y - 10}l${d * 16} 10 ${-d * 16} 10z" fill="#ffe27a"/>`;
    s += `<path d="M${X} 262H${x}M${X} 252v20M${x} 252v20" stroke="#fff" stroke-width="3"/>` + art.text((X + x) / 2, 290, v.r.toFixed(1) + ' cm', 18, 'middle');
    return s + art.screen(220, 40, 170, m.F.toFixed(2) + ' mN', 'Force on each sphere') + art.text(570, 60, v.q + ' nC each', 17, 'end');
  },
  quiz: pick => { const F = pick([36, 72, 144]); return [
    [1, 'Two positive charges are close together. What do they do?', 'Repel', ['Attract', 'Nothing', 'Join together'], 'Like charges repel.', {}],
    [2, `The force between two charges is ${F} N. The distance is made 3 times larger. What is the force now?`, `${F / 9} N`, [`${F / 3} N`, `${F * 9} N`, `${F / 6} N`], 'The force falls by 3² = 9 times.', {}],
    [2, 'Both charges are doubled at the same distance. What happens to the force?', 'It becomes 4 times larger', ['It doubles', 'It stays the same', 'It becomes 8 times larger'], 'The force depends on the product of the charges.', { q: '40' }],
    [3, 'What is electric field strength?', 'The force on each coulomb of positive charge', ['The charge on each metre', 'The energy of a battery', 'The number of electrons in a wire'], 'Its unit is N/C.', {}],
    [4, 'Charges of +4 nC and +1 nC are 9 cm apart. Where between them is the electric field zero?', '6 cm from the +4 nC charge', ['4.5 cm from each', '3 cm from the +4 nC charge', 'There is no such point'], '4 ÷ 6² equals 1 ÷ 3².', {}]
  ]; }
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
