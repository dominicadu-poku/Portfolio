(function (Kit) {
const { round, slip, art } = Kit;
Kit.add({
  id: 'newton2', name: 'Force and acceleration', subject: 'Physics', year: 1, code: '1.1.4.CS1', from: 'Physics learner material, SHS 1, Activities 2.8 and 2.9',
  finds: "Pull a glider harder and test Newton's second law.", wall: ['#7a1f3d', '#4c1125'],
  aim: 'Pull a glider with a steady force. How does its acceleration change with the force?',
  steps: ['Choose the total mass.', 'Set the pulling force and release.', 'Use the graph to find the mass.'],
  words: [[/newton'?s? second|second law of motion/, 9], [/force.*accelerat|accelerat.*force/, 7], [/f ?= ?ma\b/, 8], [/newton'?s? (first|third)?.*law/, 4], [/\bforce\b/, 1.5], [/accelerat/, 2]],
  set: { M: { label: 'Total moving mass', of: { 0.4: '0.40 kg', 0.6: '0.60 kg', 0.8: '0.80 kg' }, start: '0.6' }, F: { label: 'Pulling force', min: .1, max: 1, step: .1, unit: ' N', dp: 1, start: .5 } }, hold: ['M'], button: 'Release the glider', time: 1500,
  tip: 'The hanging mass pulls the string. Mass is moved from the glider to the hanger, so the total moving mass stays the same.',
  model: v => ({ a: v.F / v.M }), read: (v, m) => ({ F: v.F, a: round(m.a * (1 + slip(.02)) + slip(.01), 2) }),
  cols: [['F', 'Force, N', 1], ['a', 'Acceleration, m/s²', 2]],
  x: { k: 'F', label: 'Force, N', name: 'force', max: 1.1, step: .2, dp: 1 }, y: { k: 'a', label: 'Acceleration, m/s²', least: 1 },
  sweep: () => [.1, .2, .4, .5, .6, .8, 1].map(F => ({ F })),
  found: f => `Gradient = <strong>${f.m.toFixed(2)} (m/s²)/N</strong>. Acceleration is proportional to force when the mass stays the same.`,
  ask: { title: 'Find the mass from the graph', q: 'Newton\'s second law says force = mass × acceleration. What total mass does your gradient give?', unit: 'kg', tol: .03,
    right: f => 1 / f.m, well: (w, v) => `The balance says ${(+v.M).toFixed(2)} kg.`, work: f => `<p>Acceleration ÷ force = 1 ÷ mass = gradient</p><p>Mass = 1 ÷ ${f.m.toFixed(2)} = <strong>${(1 / f.m).toFixed(2)} kg</strong></p>`,
    slips: [[f => f.m, 'That is the gradient. The mass is 1 ÷ gradient.']] },
  exact: v => +v.M,
  limits: 'The model has no friction. In a real test, friction makes the line miss zero, unless the track is tilted slightly to balance it.',
  scene: (v, m, u, last) => {
    const x = 90 + (last ? 1 : u) ** 2 * 210, y = 250 + (last ? 1 : u) ** 2 * 110, n = Math.round(v.F * 10), g = Math.round((v.M - .3) * 10); let s = art.bench + '<path d="M50 236h430v14H50z" fill="#e3e7ea"/><path d="M70 250h22v166H70zM420 250h22v166h-22z" fill="#8a9097"/><circle cx="494" cy="232" r="16" fill="#fff" stroke="#59646b" stroke-width="5"/>';
    s += `<path d="M${x + 80} 214H494" stroke="#fff" stroke-width="2"/><path d="M510 232V${y}" stroke="#fff" stroke-width="2"/><rect x="${x}" y="206" width="80" height="26" rx="4" fill="#ffd34d"/>`;
    for (let i = 0; i < g; i++) s += `<rect x="${x + 18}" y="${194 - i * 13}" width="44" height="11" rx="2" fill="#c98a2b"/>`;
    for (let i = 0; i < n; i++) s += `<rect x="494" y="${y + i * 4.500}" width="32" height="4" fill="#f0b54a"/>`; s += `<path d="M494 ${y + n * 4.5}h32v5h-32z" fill="#ddd"/>`;
    return s + `<path d="M${x + 90} 150h${30 + v.F * 90}" stroke="#7fe0a8" stroke-width="7"/><path d="M${x + 118 + v.F * 90} 138l20 12-20 12z" fill="#7fe0a8"/>` + art.text(x + 90, 134, `Force ${v.F.toFixed(1)} N`, 17) + art.screen(40, 30, 180, last ? `${last.a.toFixed(2)} m/s²` : '–', 'Motion sensor');
  },
  quiz: pick => { const m = pick([2, 4, 5]), a = pick([3, 6, 7]); return [
    [1, "What does Newton's second law say?", 'Resultant force = mass × acceleration', ['Every action has an equal and opposite reaction', 'Moving objects always slow down', 'Force = mass ÷ acceleration'], 'The acceleration is in the direction of the resultant force.', {}],
    [2, `What resultant force gives a ${m} kg object an acceleration of ${a} m/s²?`, `${m * a} N`, [`${(m / a).toFixed(1)} N`, `${m + a} N`, `${m * a * 10} N`], `F = ma = ${m} × ${a}.`, {}],
    [2, 'The same force pulls twice the mass. What happens to the acceleration?', 'It halves', ['It doubles', 'It stays the same', 'It becomes a quarter'], 'Acceleration = force ÷ mass.', { M: '0.8' }],
    [3, 'Why is mass moved from the glider to the hanger when the force is increased?', 'To keep the total moving mass the same', ['To make the string longer', 'To remove friction', 'To keep the force the same'], 'Only the force should change. The hanger also accelerates, so its mass counts.', {}],
    [4, 'A graph of acceleration against force is straight but crosses the force axis at 0.1 N. What does this show?', 'Friction of 0.1 N acts on the glider', ['The mass is 0.1 kg', 'Gravity is weaker than expected', 'The force meter is broken for large forces'], 'A pull of 0.1 N is needed just to balance friction, so only the rest causes acceleration.', {}]
  ]; }
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
