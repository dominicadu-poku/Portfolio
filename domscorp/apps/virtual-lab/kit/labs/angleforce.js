(function (Kit) {
const { round, slip, art } = Kit;
Kit.add({
  id: 'angleforce', name: 'Turn a wire in a field', subject: 'Physics', year: 2, code: '2.3.2.CS1', from: 'Physics learner material, SHS 2, Activity 6.7 (turning the wire is our own)',
  finds: 'See how the force on a wire depends on its angle.', wall: ['#5a2b3a', '#381923'],
  aim: 'Turn a current-carrying wire between two magnets. Where is the force largest, and where does it vanish?',
  steps: ['Set the current.', 'Turn the wire.', 'Plot the force against sin θ.'],
  words: [[/force.*(wire|conductor).*angle|angle.*(wire|conductor|field)/, 10], [/\bbil\b|sin ?(θ|theta)/, 7], [/magnetic (flux density|field strength)/, 7], [/tesla/, 6]],
  set: { I: { label: 'Current', of: { 2: '2 A', 4: '4 A', 6: '6 A' }, start: '4' }, a: { label: 'Angle between wire and field', min: 0, max: 90, step: 5, unit: '°', start: 60 } }, hold: ['I'], button: 'Read the force',
  tip: '0.10 m of the wire is inside the field.',
  model: v => ({ F: 25 * v.I * Math.sin(v.a * Math.PI / 180) }), read: (v, m) => ({ a: v.a, s: round(Math.sin(v.a * Math.PI / 180), 3), F: Math.max(0, round(m.F + (v.a ? slip(1) : 0), 1)) }), cols: [['a', 'Angle, °'], ['s', 'sin θ', 3], ['F', 'Force, mN', 1]],
  x: { k: 's', label: 'sin θ', name: 'angle', max: 1.1, step: .2, dp: 1 }, y: { k: 'F', label: 'Force, mN', least: 50 }, sweep: () => [0, 15, 30, 45, 60, 90].map(a => ({ a })),
  found: f => `Gradient = <strong>${f.m.toFixed(0)} mN</strong>, the largest force. F = BIL sin θ.`,
  ask: { title: 'Find the strength of the field', q: v => `The gradient equals B × I × L, with I = ${v.I} A and L = 0.10 m. What is <strong>B</strong>?`, unit: 'T', tol: .05, right: (f, v) => f.m / 1000 / (v.I * .1), well: () => 'This is a strong pair of magnets. The field of the Earth is about ten thousand times weaker.', work: (f, v) => `<p>B = ${(f.m / 1000).toFixed(4)} N ÷ (${v.I} A × 0.10 m) = <strong>${(f.m / 100 / v.I).toFixed(3)} T</strong></p>`, slips: [[(f, v) => f.m / (v.I * .1), 'The gradient is in millinewtons. Divide by 1000 first.']] },
  exact: () => .25,
  limits: 'The field is the same everywhere between the magnets, and the length of wire inside it stays 0.10 m as it turns.',
  scene: (v, m, u, last) => { const r = v.a * Math.PI / 180, dx = 100 * Math.cos(r), dy = 100 * Math.sin(r); let s = art.bench + '<path d="M40 130h90v180H40z" fill="#c4221d"/><path d="M350 130h90v180h-90z" fill="#2456d6"/>' + art.text(85, 232, 'N', 34, 'middle') + art.text(395, 232, 'S', 34, 'middle'); for (let i = 0; i < 5; i++) s += `<path d="M134 ${150 + i * 35}h206" stroke="#fff" stroke-opacity=".45" stroke-width="2"/><path d="M200 ${143 + i * 35}l12 7-12 7z" fill="#fff" fill-opacity=".7"/>`; const k = m.F / 150; return s + `<path d="M${240 - dx} ${220 + dy}L${240 + dx} ${220 - dy}" stroke="#ff9a3c" stroke-width="10" stroke-linecap="round"/><path d="M${240 + dx * .55} ${220 - dy * .55}l${-16 * Math.cos(r - .5)} ${16 * Math.sin(r - .5)}M${240 + dx * .55} ${220 - dy * .55}l${-16 * Math.cos(r + .5)} ${16 * Math.sin(r + .5)}" stroke="#fff" stroke-width="4"/>` + (m.F > .5 ? `<circle cx="240" cy="220" r="${10 + 16 * k}" fill="#7fe0a8" stroke="#1d2529" stroke-width="2"/><path d="M${240 - 7 - 9 * k} ${220 - 7 - 9 * k}l${14 + 18 * k} ${14 + 18 * k}m0 ${-14 - 18 * k}l${-14 - 18 * k} ${14 + 18 * k}" stroke="#1d2529" stroke-width="3"/>` : '') + art.screen(455, 130, 130, (last ? last.F : m.F).toFixed(1) + ' mN', 'Force') + art.text(240, 60, `Seen from above, ${v.a}° to the field`, 19, 'middle') + art.text(240, 360, m.F > .5 ? 'The green cross shows a force into the page.' : 'No force when the wire lies along the field.', 16, 'middle'); },
  quiz: () => [
    [1, 'At which angle to the field is the force on a wire largest?', '90°', ['0°', '30°', '45°'], 'sin 90° = 1', { a: 90 }],
    [2, 'In Fleming’s left-hand rule, what does the second finger show?', 'Current', ['Force', 'Field', 'Speed'], 'It points in the direction of conventional current.', {}],
    [2, 'A wire feels 8 mN at right angles to a field. What does it feel at 30°?', '4 mN', ['8 mN', '6.9 mN', '0 mN'], '8 × sin 30°', { a: 30 }],
    [3, 'A 0.20 m wire carries 5 A at right angles to a field and feels 0.4 N. How strong is the field?', '0.4 T', ['0.04 T', '4 T', '0.1 T'], '0.4 ÷ (5 × 0.20)', {}],
    [4, 'Both the current and the field are reversed. What happens to the force?', 'It stays in the same direction', ['It reverses', 'It becomes zero', 'It doubles'], 'Two reversals cancel each other.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
