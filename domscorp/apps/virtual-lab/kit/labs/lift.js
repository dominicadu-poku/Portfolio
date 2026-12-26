(function (Kit) {
const { round, slip, art } = Kit;
const PE = { ama: ['Ama', 52], kofi: ['Kofi', 68], bag: ['Bag of rice', 25] };
Kit.add({
  id: 'lift', name: 'Scales in a lift', subject: 'Physics', year: 1, code: '1.1.4.CS1', from: "Physics learner material, SHS 1, Newton's laws (the activity is our own)",
  finds: 'Ride a lift on bathroom scales and feel heavier or lighter.', wall: ['#4a3b2c', '#2c2319'],
  aim: 'Your weight does not change in a lift, but the scales under your feet do. Why?',
  steps: ['Choose who rides.', 'Change the acceleration of the lift.', 'Use the graph to find the mass.'],
  words: [[/\b(lift|elevator)\b/, 9], [/apparent weight|weightless/, 10], [/third law|action and reaction|normal (force|reaction)/, 7], [/bathroom scale/, 9]],
  set: { p: { label: 'Rider', of: Object.fromEntries(Object.entries(PE).map(([k, x]) => [k, x[0]])), start: 'ama' }, a: { label: 'Acceleration (up is +)', min: -10, max: 5, step: .5, unit: ' m/s²', dp: 1, start: 0 } }, hold: ['p'], button: 'Read the scales', time: 900,
  tip: 'g is 10 m/s² here. At −10 m/s² the cable has been cut.',
  model: v => ({ N: PE[v.p][1] * (10 + v.a) }), read: (v, m) => ({ p: PE[v.p][0], a: v.a, N: Math.max(0, round(m.N + (m.N ? slip(6) : 0), 0)) }), cols: [['p', 'Rider'], ['a', 'Acceleration, m/s²', 1], ['N', 'Scales, N']],
  x: { k: 'a', label: 'Acceleration, m/s²', name: 'acceleration', min: -10, max: 6, step: 2 }, y: { k: 'N', label: 'Scale reading, N', max: 1100, step: 100 }, sweep: () => [-10, -7, -4, -2, 0, 2, 4, 5].map(a => ({ a })),
  found: f => `Gradient = <strong>${f.m.toFixed(1)}</strong>. The reading at zero acceleration is the weight, <strong>${f.c.toFixed(0)} N</strong>.`,
  ask: { title: 'Find the mass', q: 'Newton says: scale reading − weight = mass × acceleration. What is the <strong>mass</strong> of the rider?', unit: 'kg', tol: .04, right: f => f.m, well: () => 'The gradient of a force against acceleration graph is the mass.', work: f => `<p>Reading = m × a + m × g, so the gradient is the mass.</p><p>Mass = <strong>${f.m.toFixed(1)} kg</strong></p>`, slips: [[f => f.c, 'That is the weight in newtons. Divide by 10 for the mass.']] },
  exact: v => PE[v.p][1],
  limits: 'The lift keeps one steady acceleration. A real lift accelerates only at the start and end of a trip, and moves at constant speed in between.',
  scene: (v, m, u, last) => {
    const y = 150 - (u && !last ? v.a * 6 * u * u : 0), up = v.a > 0, L = Math.abs(v.a) * 11; return art.bench + `<path d="M120 0v416M400 0v416" stroke="#8a9097" stroke-width="8"/>${v.a > -10 ? `<path d="M260 0V${y - 50}" stroke="#d9dde0" stroke-width="5"/>` : ''}<rect x="140" y="${y - 50}" width="240" height="250" rx="6" fill="#d9c7a3" stroke="#6b4a2a" stroke-width="6"/><rect x="205" y="${y + 172}" width="110" height="20" rx="4" fill="#39424c"/>` + (v.p === 'bag' ? `<path d="M222 ${y + 172}q-14-50 8-86h60q22 36 8 86z" fill="#b98a4a"/>` + art.text(260, y + 140, 'RICE', 18, 'middle') : `<circle cx="260" cy="${y - 4}" r="22" fill="#6b4226"/><path d="M234 ${y + 100}V${y + 40}q0-18 26-18t26 18v60zM238 ${y + 96}h18v76h-18zM264 ${y + 96}h18v76h-18z" fill="${v.p === 'ama' ? '#b8155f' : '#2456d6'}"/>`) + (L ? `<path d="M430 220v${up ? -L : L}" stroke="#7fe0a8" stroke-width="8"/><path d="M430 ${220 + (up ? -L - 14 : L + 14)}l-13 ${up ? 18 : -18}h26z" fill="#7fe0a8"/>` : '') + art.text(455, 226, `${v.a > 0 ? '+' : v.a < 0 ? '−' : ''}${Math.abs(v.a).toFixed(1)} m/s²`, 18) + art.screen(440, 60, 140, (last ? last.N : u ? '. . .' : '?') + (last ? ' N' : ''), 'Scales') + art.text(456, 350, PE[v.p][0], 20) + (v.a === -10 ? art.text(456, 376, 'Free fall', 16) : '');
  },
  quiz: () => [
    [1, 'A lift moves up at constant speed. What do the scales read?', 'The normal weight', ['More than the weight', 'Less than the weight', 'Zero'], 'There is no acceleration, so the forces balance.', { a: 0 }],
    [2, 'When do you feel heavier in a lift?', 'When it accelerates upwards', ['When it falls freely', 'When it stands still', 'When it moves at steady speed'], 'The floor must push harder than your weight.', { a: 3 }],
    [2, 'What do the scales read in free fall?', 'Zero', ['Double the weight', 'The normal weight', 'Half the weight'], 'You and the scales fall together.', { a: -10 }],
    [3, 'A 50 kg person rides a lift that accelerates down at 2 m/s². What do the scales read? (g = 10 m/s²)', '400 N', ['500 N', '600 N', '100 N'], '50 × (10 − 2)', { a: -2 }],
    [4, 'A lift going up slows down at 3 m/s². What does a 60 kg rider read? (g = 10 m/s²)', '420 N', ['780 N', '600 N', '180 N'], 'Slowing while going up is a downward acceleration: 60 × 7.', { a: -3 }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
