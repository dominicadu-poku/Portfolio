(function (Kit) {
const { round, slip, art } = Kit;
const C = { red: ['Red', 650, '#ff3b30'], green: ['Green', 532, '#3ddc5a'], blue: ['Blue', 450, '#4f7bff'] }, an = v => Math.asin(C[v.c][1] * v.n / 1e6);
Kit.add({
  id: 'grating', name: 'Laser and grating', subject: 'Physics', year: 3, code: '3.2.2.CS2', from: 'Physics learner material, SHS 3, lasers (the grating measurement is our own)',
  finds: 'Measure the wavelength of laser light with a ruler.', wall: ['#1b1b24', '#121218'],
  aim: 'Shine a laser through a grating. How can the spots on a screen tell you the wavelength?',
  steps: ['Choose a laser and a grating.', 'Move the screen and measure the gap between spots.', 'Use the graph to find the wavelength.'],
  words: [[/\blasers?\b/, 9], [/grating/, 9], [/wave ?length of (light|a laser)/, 9], [/interference|fringe/, 6], [/stimulated emission|population inversion/, 8]],
  set: { c: { label: 'Laser', of: Object.fromEntries(Object.entries(C).map(([k, x]) => [k, x[0]])), start: 'red' }, n: { label: 'Grating', of: { 300: '300 lines per mm', 600: '600 lines per mm' }, start: '300' }, L: { label: 'Distance to the screen', min: 20, max: 100, step: 10, unit: ' cm', start: 60 } }, hold: ['c', 'n'],
  tip: 'Measure from the bright middle spot to the first spot on one side.',
  model: v => ({ x: v.L * Math.tan(an(v)), a: an(v) * 180 / Math.PI }), read: (v, m) => ({ L: v.L, x: round(m.x + slip(.12), 1) }), cols: [['L', 'Screen distance, cm'], ['x', 'Middle to first spot, cm', 1]],
  x: { k: 'L', label: 'Screen distance, cm', name: 'distance', max: 100, step: 20 }, y: { k: 'x', label: 'Gap, cm', least: 5 },
  sweep: () => [20, 40, 60, 80, 100].map(L => ({ L })),
  found: f => `Gradient = <strong>${f.m.toFixed(3)}</strong>. This is the tangent of the angle, so the angle is ${(Math.atan(f.m) * 180 / Math.PI).toFixed(1)}°.`,
  ask: { title: 'Find the wavelength', q: v => `For the first spot, wavelength = gap between lines × sin(angle). The lines are ${(1e6 / v.n).toFixed(0)} nm apart. What is the wavelength?`, unit: 'nm', tol: .02, right: (f, v) => 1e6 / v.n * Math.sin(Math.atan(f.m)), well: (w, v) => `The label on this laser says ${C[v.c][1]} nm.`, work: (f, v) => { const a = Math.atan(f.m); return `<p>Angle = ${(a * 180 / Math.PI).toFixed(1)}°, so sin(angle) = ${Math.sin(a).toFixed(4)}</p><p>Wavelength = ${(1e6 / v.n).toFixed(0)} × ${Math.sin(a).toFixed(4)} = <strong>${(1e6 / v.n * Math.sin(a)).toFixed(0)} nm</strong></p>`; } },
  exact: v => C[v.c][1],
  limits: 'Only the middle spot and the first spot on each side are drawn. Never look into a laser, and never point one at a person, a car or an aircraft.',
  scene: (v, m) => {
    const c = C[v.c][2], X = 170, Y = 200, k = 3.4, sx = X + v.L * k, y = m.x * k; let s = art.bench + `<rect x="20" y="${Y - 16}" width="90" height="32" rx="5" fill="#59646b"/><path d="M${X - 3} 130h7v140h-7z" fill="#d8f2f8"/>`; for (let i = 0; i < 14; i++) s += `<path d="M${X - 3} ${134 + i * 10}h7" stroke="#1d2529" stroke-width="1.500"/>`;
    s += `<path d="M110 ${Y}H${sx}M${X} ${Y}L${sx} ${Y - y}M${X} ${Y}L${sx} ${Y + y}" stroke="${c}" stroke-width="3"/><path d="M${sx} 26h12v352h-12z" fill="#f4efe0"/>`; for (const [d, r] of [[0, 9], [-y, 7], [y, 7]]) s += `<circle cx="${sx + 3}" cy="${Y + d}" r="${r + 6}" fill="${c}" fill-opacity=".35"/><circle cx="${sx + 3}" cy="${Y + d}" r="${r}" fill="${c}"/>`;
    s += `<path d="M${sx + 26} ${Y}v${-y}M${sx + 20} ${Y}h12M${sx + 20} ${Y - y}h12" stroke="#ffe27a" stroke-width="2.500"/>` + art.text(sx + 34, Y - y / 2 + 6, m.x.toFixed(1) + ' cm', 16, 'start', '#ffe27a');
    return s + art.text(65, Y + 46, 'Laser', 16, 'middle') + art.text(X, 118, 'Grating', 15, 'middle') + `<path d="M${X} 398H${sx}" stroke="#fff" stroke-width="2.500"/>` + art.text((X + sx) / 2, 392, v.L + ' cm', 16, 'middle');
  },
  quiz: () => [
    [1, 'What is special about laser light?', 'It has one colour and its waves are in step', ['It contains all colours', 'It travels faster than other light', 'It cannot be reflected'], 'It is monochromatic and coherent.', {}],
    [2, 'Which laser gives the widest gap between spots?', 'Red', ['Green', 'Blue', 'They are all the same'], 'Red has the longest wavelength.', { c: 'red' }],
    [2, 'A grating has 500 lines per mm. How far apart are the lines?', '2000 nm', ['500 nm', '200 nm', '5000 nm'], '1 mm ÷ 500 = 0.002 mm.', {}],
    [3, 'What does the word "stimulated" in laser mean?', 'A passing photon makes an atom give out an identical photon', ['The atom is heated by a flame', 'The electron is removed', 'The light is reflected twice'], 'Laser stands for light amplification by stimulated emission of radiation.', {}],
    [4, 'Why does a laser need more atoms in the high energy level than in the low one?', 'Otherwise more photons would be absorbed than given out', ['To keep the tube cool', 'To change the colour', 'To stop reflection'], 'This is called population inversion.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
