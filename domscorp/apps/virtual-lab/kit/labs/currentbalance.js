(function (Kit) {
const { round, slip, art } = Kit;
Kit.add({
  id: 'currentbalance', name: 'Force on a current', subject: 'Physics', year: 2, code: '2.3.2.CS1', from: 'Physics learner material, SHS 2, Activities 6.3 and 6.7',
  finds: 'Weigh the push of a magnet on a wire.', wall: ['#7a2a3d', '#4b1825'],
  aim: 'Pass a current through a wire between two magnets. How big is the force?',
  steps: ['Choose the length of wire in the field.', 'Set the current and read the balance.', 'Use the graph to find the strength of the field.'],
  words: [[/force on.*(current|conductor|wire)/, 10], [/current.?carrying (conductor|wire)/, 9], [/left.?hand rule|fleming/, 8], [/flux density/, 8], [/\bmotor effect\b/, 9]],
  set: { l: { label: 'Wire in the field', of: { 2: '2 cm', 4: '4 cm', 6: '6 cm' }, start: '4' }, I: { label: 'Current', min: 0, max: 5, step: .5, unit: ' A', dp: 1, start: 3 } }, hold: ['l'],
  tip: 'The magnets sit on the balance. The wire is fixed. The wire pushes the magnets down as hard as they push it up.',
  model: v => ({ F: 1.2 * v.I * v.l }), read: (v, m) => { const M = round(Math.max(0, m.F / 9.8 + (v.I ? slip(.03) : 0)), 2); return { I: v.I, M, F: round(M * 9.8, 1) }; }, cols: [['I', 'Current, A', 1], ['M', 'Balance change, g', 2], ['F', 'Force, mN', 1]],
  x: { k: 'I', label: 'Current, A', name: 'current', max: 5, step: 1 }, y: { k: 'F', label: 'Force, mN', max: 40, step: 8 },
  sweep: () => [0, 1, 2, 3, 4, 5].map(I => ({ I })),
  found: f => `Gradient = <strong>${f.m.toFixed(2)} mN/A</strong>. The force is proportional to the current.`,
  ask: { title: 'Find the strength of the field', q: v => `Force = B × current × length. The length is ${v.l / 100} m. What is the flux density B, in <strong>millitesla</strong>?`, unit: 'mT', tol: .03, right: (f, v) => f.m / (v.l / 100), well: () => 'The magnets give 120 mT.', work: (f, v) => `<p>B = gradient ÷ length</p><p>= ${f.m.toFixed(2)} ÷ ${v.l / 100} = <strong>${(f.m / (v.l / 100)).toFixed(0)} mT</strong></p>`, slips: [[(f, v) => f.m / v.l, 'Change the length to metres.']] },
  exact: () => 120,
  limits: 'The field is taken as even between the magnets and zero outside them. The wire is at right angles to the field.',
  scene: (v, m) => {
    const w = +v.l * 34, X = 250; let s = art.bench + `<rect x="${X - 150}" y="330" width="300" height="70" rx="8" fill="#c3ccd2"/><rect x="${X - 120}" y="318" width="240" height="14" rx="4" fill="#8b969d"/>`;
    s += `<rect x="${X - w / 2}" y="202" width="${w}" height="116" fill="#3f74c9"/>` + art.text(X, 306, 'S', 24, 'middle') + `<path d="M60 120V240H440V120" fill="none" stroke="#e08a3c" stroke-width="7"/><path d="M40 120h40M420 120h40" stroke="#8a9097" stroke-width="10"/><rect x="${X - w / 2}" y="256" width="${w}" height="30" fill="#c4221d"/>` + art.text(X, 278, 'N', 22, 'middle');
    if (m.F) s += `<path d="M${X} 232V${214 - m.F * 2}" stroke="#7fe0a8" stroke-width="8"/><path d="M${X - 13} ${218 - m.F * 2}h26l-13-20z" fill="#7fe0a8"/><path d="M110 226h44" stroke="#ffe27a" stroke-width="5"/><path d="M152 216l16 10-16 10z" fill="#ffe27a"/>`;
    return s + art.text(130, 208, v.I.toFixed(1) + ' A', 17, 'middle') + art.text(X, 372, `+${(m.F / 9.8).toFixed(2)} g`, 26, 'middle', '#1d2529', 800) + art.screen(440, 250, 140, m.F.toFixed(1) + ' mN', 'Force') + art.text(40, 50, 'Front magnet drawn low so that you can see the wire', 15);
  },
  quiz: pick => { const I = pick([2, 3, 5]); return [
    [1, "In Fleming's left-hand rule, what does the thumb show?", 'The force or motion', ['The current', 'The magnetic field', 'The voltage'], 'First finger: field. Second finger: current. Thumb: motion.', {}],
    [2, `A 0.5 m wire carries ${I} A at right angles to a 0.2 T field. What is the force?`, `${(.1 * I).toFixed(1)} N`, [`${I} N`, `${(.4 * I).toFixed(1)} N`, `${(.01 * I).toFixed(2)} N`], 'F = BIl.', {}],
    [2, 'The current is reversed. What happens to the force?', 'It reverses', ['It doubles', 'It becomes zero', 'It stays the same'], 'The force also reverses if the field is reversed.', {}],
    [3, 'When is there no force on a wire in a magnetic field?', 'When the wire is parallel to the field', ['When the wire is at 90° to the field', 'When the current is large', 'When the wire is long'], 'Force = BIl sin θ, and sin 0° = 0.', {}],
    [4, 'Two parallel wires carry currents in the same direction. What do they do?', 'Attract each other', ['Repel each other', 'Nothing', 'Turn round each other'], 'Each wire sits in the field of the other, and the forces point inwards.', {}]
  ]; }
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
