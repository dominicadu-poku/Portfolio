(function (Kit) {
const { round, slip, art } = Kit;
const N = { water: ['Water', 1.33, '#8fd3ea'], glycerol: ['Glycerol', 1.47, '#d9e7c8'], paraffin: ['Paraffin oil', 1.44, '#f1dfa0'] };
Kit.add({
  id: 'depth', name: 'Real and apparent depth', subject: 'Physics', year: 1, code: '1.2.2.CS3', from: 'Physics learner material, SHS 1, Activity 5.3',
  finds: 'See why a pool looks shallower than it is.', wall: ['#0f5f73', '#0a3c49'],
  aim: 'Look straight down at a coin under a liquid. How deep does it seem to be?',
  steps: ['Choose the liquid and set its real depth.', 'Move the marker pin level with the image and read it.', 'Plot real depth against apparent depth.'],
  words: [[/apparent depth|real depth|real and apparent/, 9], [/shallow|look(s)? (closer|nearer|raised)/, 5], [/\bcoin\b/, 3], [/\bpool\b|\bpond\b/, 3], [/refractive index/, 2]],
  set: { q: { label: 'Liquid', of: Object.fromEntries(Object.entries(N).map(([k, l]) => [k, l[0]])), start: 'water' }, D: { label: 'Real depth', min: 4, max: 24, step: 1, unit: ' cm', start: 16 } }, hold: ['q'],
  tip: 'The coin looks raised because light bends as it leaves the liquid. The pin outside the tank is moved until it seems level with the coin.',
  model: v => ({ a: v.D / N[v.q][1] }), read: (v, m) => ({ a: round(m.a + slip(.2), 1), D: v.D }),
  cols: [['D', 'Real depth, cm', 1], ['a', 'Apparent depth, cm', 1]],
  x: { k: 'a', label: 'Apparent depth, cm', name: 'real depth', max: 20, step: 5 }, y: { k: 'D', label: 'Real depth, cm', max: 25, step: 5 },
  sweep: () => [4, 8, 12, 16, 20, 24].map(D => ({ D })),
  found: (f, v) => `Gradient = <strong>${f.m.toFixed(2)}</strong>. Real depth ÷ apparent depth is the same for every reading. It is the refractive index of ${N[v.q][0].toLowerCase()}.`,
  ask: { title: 'Find the speed of light in the liquid', q: v => `Light travels at 3.00 × 10⁸ m/s in air. Use your refractive index to find its speed in ${N[v.q][0].toLowerCase()}, in <strong>units of 10⁸ m/s</strong>.`, unit: '× 10⁸ m/s', tol: .02,
    right: f => 3 / f.m, well: w => `Light slows to ${w.toFixed(2)} × 10⁸ m/s in this liquid.`,
    work: f => `<p>Refractive index = speed in air ÷ speed in liquid</p><p>Speed = 3.00 ÷ ${f.m.toFixed(2)} = <strong>${(3 / f.m).toFixed(2)} × 10⁸ m/s</strong></p>`,
    slips: [[f => 3 * f.m, 'You multiplied. Light is slower in a liquid, so divide by the refractive index.']] },
  exact: v => 3 / N[v.q][1],
  limits: 'The model is for looking straight down. From the side, the coin looks even higher. Never judge the depth of real water by eye before you enter it.',
  scene: (v, m) => {
    const top = 60, b = 396, s1 = b - v.D * 12, img = s1 + m.a * 12, c = N[v.q][2]; let s = art.bench;
    s += `<rect x="150" y="${s1}" width="230" height="${b - s1}" fill="${c}" fill-opacity=".75"/><path d="M150 ${top + 30}V${b}h230V${top + 30}" fill="none" stroke="#fff" stroke-width="5"/><path d="M150 ${s1}h230" stroke="#fff" stroke-width="2"/>`;
    s += `<g transform="translate(100 ${b - 288})">${art.rule(0, 0, 24, 12, true, 1, 14, true)}</g>`;
    const X = 265, e = 34, k = 46; s += `<path d="M${X - 6} ${b - 6}L${X - e} ${s1}L${X - k - 14} ${top}M${X + 6} ${b - 6}L${X + e} ${s1}L${X + k + 14} ${top}" fill="none" stroke="#ffe14d" stroke-width="3"/><path d="M${X - e} ${s1}L${X} ${img}L${X + e} ${s1}" fill="none" stroke="#ffe14d" stroke-width="2" stroke-dasharray="5 5"/>`;
    s += `<ellipse cx="${X}" cy="${b - 6}" rx="26" ry="7" fill="#c98d2b" stroke="#7a5212"/><ellipse cx="${X}" cy="${img}" rx="26" ry="7" fill="#ffd97a" fill-opacity=".55" stroke="#fff" stroke-dasharray="4 3"/>`;
    s += `<path d="M236 40q29-30 58 0q-29 22-58 0z" fill="#fff"/><circle cx="265" cy="36" r="9" fill="#33424a"/><path d="M400 ${img}h40" stroke="#ff7a66" stroke-width="5"/><path d="M440 ${top + 30}V410" stroke="#d6dbde" stroke-width="8"/>`;
    return s + art.text(456, img + 6, 'Marker pin', 16) + art.text(456, s1 - 8 < 90 ? 90 : s1 - 8, 'Surface', 15) + art.screen(446, 150, 140, `${m.a.toFixed(1)} cm`, '') + art.text(516, 222, 'Apparent depth', 15, 'middle');
  },
  quiz: pick => { const D = pick([1.6, 2.4, 3.2]), n = 4 / 3; return [
    [1, 'Why does a coin in water look closer to the surface?', 'Light bends as it leaves the water', ['Water makes the coin float up', 'Water makes the coin bigger', 'Light travels faster in water'], 'The bent rays seem to come from a point above the coin.', {}],
    [2, `A pool is ${D.toFixed(1)} m deep. The refractive index of water is 4/3. How deep does it look from above?`, `${(D / n).toFixed(1)} m`, [`${(D * n).toFixed(1)} m`, `${D.toFixed(1)} m`, `${(D / 2).toFixed(1)} m`], `Apparent depth = real depth ÷ refractive index = ${D.toFixed(1)} × 3/4.`, { q: 'water' }],
    [2, 'Which liquid makes a coin look the shallowest at the same real depth?', 'The one with the largest refractive index', ['The one with the smallest refractive index', 'The one with the lowest density', 'They all look the same'], 'Apparent depth = real depth ÷ refractive index, so a larger index gives a smaller apparent depth.', { q: 'glycerol' }],
    [3, 'On a graph of real depth (up) against apparent depth (across), what does the gradient show?', 'The refractive index', ['The speed of light', 'The critical angle', 'The density of the liquid'], 'Gradient = real depth ÷ apparent depth.', {}],
    [4, 'A fisher aims a spear from above at a fish that is off to one side. Where should they aim?', 'Below where the fish seems to be', ['Above where the fish seems to be', 'Exactly where the fish seems to be', 'At the surface above the fish'], 'The fish looks higher than it really is, so the real fish is below its image.', {}]
  ]; }
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
