(function (Kit) {
const { round, slip, art } = Kit;
const B = { earth: ['Earth', 398600, 6371, 5.97, '#3f8fd0', '#4f9f5a'], mars: ['Mars', 42830, 3390, .642, '#c4613a', '#9a4526'], moon: ['The Moon', 4903, 1737, .0735, '#b9bcc0', '#8d9196'] };
Kit.add({
  id: 'satellite', name: 'Satellites in orbit', subject: 'Physics', year: 3, code: '3.1.1.CS2', from: 'Physics learner material, SHS 3, Activity 1.8',
  finds: 'Put a satellite in orbit and weigh the Earth.', wall: ['#141a33', '#0d1122'],
  aim: 'Put a satellite into orbit at different heights. How long does one orbit take?',
  steps: ['Choose what to orbit.', 'Set the height and time one orbit.', 'Plot time² against radius³ and find the mass of the planet.'],
  words: [[/satellite/, 9], [/\borbit/, 7], [/gravitation(al)?/, 6], [/geostationary|escape velocity/, 9], [/mass of the earth/, 8], [/kepler/, 5]],
  set: { b: { label: 'Orbit around', of: Object.fromEntries(Object.entries(B).map(([k, x]) => [k, x[0]])), start: 'earth' }, h: { label: 'Height above the surface', min: 500, max: 36000, step: 500, unit: ' km', start: 10000 } }, hold: ['b'], button: 'Time one orbit', time: 1800,
  tip: 'The radius of the orbit is measured from the centre, so add the radius of the planet to the height.',
  model: v => { const r = v.h + B[v.b][2]; return { r, T: 2 * Math.PI * Math.sqrt(r ** 3 / B[v.b][1]) / 3600 }; }, read: (v, m) => { const T = round(m.T * (1 + slip(.01)), 2); return { h: v.h, r: m.r, T, r3: round(m.r ** 3 / 1e12, 3), T2: round(T * T, 2) }; },
  cols: [['h', 'Height, km'], ['r', 'Radius, km'], ['T', 'One orbit, h', 2], ['r3', 'Radius³, 10¹² km³', 2], ['T2', 'Time², h²', 1]],
  x: { k: 'r3', label: 'Radius³, 10¹² km³', name: 'height', least: 5 }, y: { k: 'T2', label: 'Time², h²', least: 10 },
  sweep: () => [500, 10000, 16000, 21000, 26000, 31000, 36000].map(h => ({ h })),
  found: f => `Gradient = <strong>${f.m.toPrecision(3)}</strong> h² for each 10¹² km³. Time² is proportional to radius³.`,
  ask: { title: 'Find the mass of the planet', q: 'Newton\'s law gives time² = 4π² × radius³ ÷ (G × mass). In these units, mass = 45.6 ÷ gradient, in <strong>10²⁴ kg</strong>. What do you get?', unit: '× 10²⁴ kg', tol: .03, right: f => 45.64 / f.m, well: (w, v) => `The accepted value is ${B[v.b][3]} × 10²⁴ kg.`, work: f => `<p>45.6 ÷ ${f.m.toPrecision(3)} = <strong>${(45.64 / f.m).toPrecision(3)}</strong> × 10²⁴ kg</p>` },
  exact: v => B[v.b][3],
  limits: 'The orbit is a circle, and the thin air at low heights is left out. The planet and the orbit are not drawn to the same scale.',
  scene: (v, m, u, last) => {
    const X = 270, Y = 210, R = 80 + v.h / 36000 * 110, a = -(last ? 0 : u) * Math.PI * 2 - .7, x = X + R * Math.cos(a), y = Y + R * Math.sin(a), c = B[v.b]; let s = ''; for (let i = 0; i < 40; i++) s += `<circle cx="${(i * 149) % 600}" cy="${(i * 83) % 410}" r="${1 + i % 3 * .6}" fill="#fff" fill-opacity=".6"/>`;
    s += art.bench + `<circle cx="${X}" cy="${Y}" r="${R}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-dasharray="6 6"/><circle cx="${X}" cy="${Y}" r="52" fill="${c[4]}"/><path d="M${X - 34} ${Y - 26}q18-14 32 2t-8 26-24-4zM${X + 8} ${Y + 8}q22-8 26 8t-24 18z" fill="${c[5]}"/>`;
    s += `<path d="M${X} ${Y}L${x} ${y}" stroke="#ffe27a" stroke-width="2"/><g transform="translate(${x} ${y})"><rect x="-8" y="-8" width="16" height="16" fill="#fff"/><path d="M-30-6h18v12h-18zM12-6h18v12H12z" fill="#7fb8ff"/></g>`;
    return s + art.screen(450, 40, 135, last ? last.T.toFixed(1) + ' h' : '–', 'One orbit') + art.text(24, 40, `${v.h} km above ${c[0].replace('The', 'the').replace('Earth', 'the Earth')}`, 18);
  },
  quiz: () => [
    [1, 'What force keeps a satellite in its orbit?', 'Gravity', ['Friction', 'Its engine', 'Magnetism'], 'Gravity pulls it towards the centre of the planet.', {}],
    [2, 'The distance between two masses is doubled. What happens to the gravitational force?', 'It becomes a quarter', ['It halves', 'It doubles', 'It stays the same'], 'The force is proportional to 1/distance².', {}],
    [2, 'How long does a geostationary satellite take for one orbit?', '24 hours', ['12 hours', '90 minutes', '30 days'], 'It stays above the same place on the equator.', { h: 36000 }],
    [3, 'Which satellite moves fastest?', 'The one closest to the planet', ['The one furthest away', 'The heaviest one', 'They all move at the same speed'], 'Gravity is stronger near the planet, so a higher speed is needed.', { h: 500 }],
    [4, 'Why do astronauts float inside a space station?', 'They and the station fall round the Earth together', ['There is no gravity there', 'They have no mass', 'The air holds them up'], 'Gravity at that height is still about 90% of its value on the ground.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
