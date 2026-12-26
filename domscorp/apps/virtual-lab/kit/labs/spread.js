(function (Kit) {
const { round, slip, art } = Kit;
Kit.add({
  id: 'spread', name: 'How far does a beam spread?', subject: 'Physics', year: 3, code: '3.2.2.CS2', from: 'Physics learner material, SHS 3, lasers (the activity is our own)',
  finds: 'Compare the beam of a laser with the beam of a torch.', wall: ['#1b2230', '#0d121b'],
  aim: 'Shine a laser and a torch at a wall and walk back. Which beam stays narrow?',
  steps: ['Choose the light.', 'Move it away from the wall.', 'Use the gradient to find how fast it spreads.'],
  words: [[/(laser|beam|torch).*(spread|diverg|width|narrow|wide)|divergen/, 12], [/collimat|coheren|monochrom/, 9], [/laser.*torch|torch.*laser/, 12]],
  set: { s: { label: 'Light', of: { laser: 'Laser pointer', torch: 'Torch' }, start: 'laser' }, d: { label: 'Distance to the wall', min: 1, max: 20, step: 1, unit: ' m', start: 8 } }, hold: ['s'], button: 'Measure the spot',
  tip: 'Never point a real laser at an eye, and never look into one.',
  model: v => ({ w: v.s === 'laser' ? 1.5 + 1.2 * v.d : 40 + 180 * v.d }), read: (v, m) => ({ d: v.d, w: v.s === 'laser' ? round(m.w + slip(.25), 1) : Math.round(m.w + slip(15)) }), cols: [['d', 'Distance, m'], ['w', 'Width of the spot, mm']],
  x: { k: 'd', label: 'Distance, m', name: 'distance', max: 22, step: 4 }, y: { k: 'w', label: 'Width, mm', least: 5 }, sweep: () => [1, 4, 8, 12, 16, 20].map(d => ({ d })),
  found: (f, v) => `The beam gets <strong>${f.m.toPrecision(3)} mm wider for each metre</strong>. ${v.s === 'laser' ? 'This is a very small angle.' : 'The laser spreads about 150 times less.'}`,
  ask: { title: 'Look further', q: v => `How wide is this beam after <strong>${v.s === 'laser' ? '1 km' : '100 m'}</strong>?`, unit: 'm', tol: .06, right: (f, v) => (v.s === 'laser' ? 1000 * f.m + f.c : 100 * f.m + f.c) / 1000, well: () => 'A laser beam sent to the Moon through a large telescope is only a few kilometres wide when it arrives.', work: (f, v) => { const D = v.s === 'laser' ? 1000 : 100, w = D * f.m + f.c; return `<p>Width = ${f.m.toPrecision(3)} × ${D} ${f.c < 0 ? '−' : '+'} ${Math.abs(f.c).toFixed(1)} = ${w.toFixed(0)} mm = <strong>${(w / 1000).toFixed(2)} m</strong></p>`; }, slips: [[(f, v) => (v.s === 'laser' ? 1000 * f.m + f.c : 100 * f.m + f.c), 'That is in millimetres. Divide by 1000 for metres.']] },
  exact: v => v.s === 'laser' ? 1.2015 : 18.04,
  limits: 'The numbers are typical ones for a cheap pointer and a small torch. The edge of a real spot is soft, so its width is hard to judge.',
  scene: (v, m, u, last) => { const L = v.s === 'laser', X = 90, W = 470, x = X + v.d * 16, h = L ? 2 + v.d * .15 : 20 + v.d * 7, C = L ? '#ff3b2f' : '#ffe9a0', spot = L ? 7 + m.w * 2.1 : 8 + m.w * .021; return art.bench + `<path d="M30 200h60v30H30z" fill="${L ? '#c3ccd2' : '#4d8f5f'}"/>` + (L ? '' : '<path d="M78 192l18-10v66l-18-10z" fill="#4d8f5f"/>') + `<path d="M${X + 6} ${L ? 214 : 200}L${x} ${215 - h / 2}v${h}L${X + 6} ${L ? 216 : 230}z" fill="${C}" fill-opacity="${L ? .95 : .4}"/><path d="M${x} 90h12v306h-12z" fill="#e6eaec"/>` + art.text(X + 100, 380, `${v.d} m`, 18, 'middle') + `<rect x="440" y="110" width="140" height="150" rx="10" fill="#e6eaec"/><circle cx="510" cy="185" r="${Math.min(68, spot)}" fill="${L ? '#ff3b2f' : '#ffd34d'}"/>` + art.text(510, 98, 'Spot on the wall', 15, 'middle') + art.text(510, 290, L ? 'enlarged twice' : 'drawn 40 times smaller', 15, 'middle') + art.screen(440, 310, 140, last ? last.w + ' mm' : '?', 'Width') + art.text(30, 50, L ? 'Laser pointer' : 'Torch', 22); },
  quiz: () => [
    [1, 'What does the L in laser stand for?', 'Light', ['Long', 'Lens', 'Lamp'], 'Light amplification by stimulated emission of radiation.', {}],
    [2, 'What does monochromatic mean?', 'Of one wavelength', ['Very bright', 'Of many colours', 'Moving in one direction'], 'A laser gives one pure colour.', { s: 'laser' }],
    [2, 'A laser spot is 13.5 mm wide at 10 m and 1.5 mm at the laser. How much does it spread in each metre?', '1.2 mm', ['1.35 mm', '12 mm', '0.12 mm'], '12 ÷ 10', { s: 'laser', d: 10 }],
    [3, 'Why is a 1 mW laser more harmful to the eye than a 1 W torch?', 'All its light goes into one tiny spot on the retina', ['It gives more light in all', 'Its light is hot', 'It makes X-rays'], 'The power on each square millimetre is what counts.', {}],
    [4, 'Why can a laser measure the distance to the Moon?', 'Its beam stays narrow enough for some light to return', ['It is faster than other light', 'The Moon makes laser light', 'Air stops other light'], 'Mirrors left by astronauts send the pulse back.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
