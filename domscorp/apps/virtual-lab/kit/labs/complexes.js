(function (Kit) {
const { round, slip, art } = Kit;
const CX = { aqua: ['Copper(II) in water', '[Cu(H₂O)₆]²⁺', 12, '#5db8ea', 'Pale blue'], amm: ['Copper(II) with ammonia', '[Cu(NH₃)₄(H₂O)₂]²⁺', 50, '#1f3fc4', 'Deep blue'], edta: ['Copper(II) with EDTA', '[Cu(EDTA)]²⁻', 90, '#2a86d8', 'Bright blue'] }, UN = .0126;
Kit.add({
  id: 'complexes', name: 'Colour of copper complexes', subject: 'Chemistry', year: 3, code: '3.2.1.CS1', from: 'Chemistry learner material, SHS 3, Activity 5.2 (the colorimeter activity is our own)',
  finds: 'Use a colorimeter to find an unknown concentration.', wall: ['#253a66', '#142241'],
  aim: 'The same copper ion looks different with different molecules around it. Can the depth of colour tell you how much copper is there?',
  steps: ['Choose a complex.', 'Measure solutions you know.', 'Use the graph to find an unknown solution.'],
  words: [[/colorimet|colou?rimet/, 10], [/complex(es)?\b/, 6], [/\bligands?\b/, 10], [/transition (metals?|elements?)/, 8], [/beer.?s? ?lambert|absorbance/, 10], [/copper.*ammonia|ammonia.*copper/, 9]],
  set: { x: { label: 'Complex', of: Object.fromEntries(Object.entries(CX).map(([k, x]) => [k, x[0]])), start: 'amm' }, c: { label: 'Concentration', min: 1, max: 20, step: 1, unit: ' mmol/dm³', start: 10 } }, hold: ['x'], button: 'Read the colorimeter', time: 900,
  tip: 'Absorbance shows how much of the light the solution takes in.',
  model: v => ({ A: CX[v.x][2] * v.c / 1000 }), read: (v, m) => ({ n: CX[v.x][0], c: v.c, A: Math.max(0, round(m.A + slip(Math.max(.004, .012 * m.A)), 3)) }), cols: [['n', 'Complex'], ['c', 'Concentration, mmol/dm³'], ['A', 'Absorbance', 3]],
  x: { k: 'c', label: 'Concentration, mmol/dm³', name: 'concentration', max: 22, step: 4 }, y: { k: 'A', label: 'Absorbance', least: .25 }, sweep: () => [2, 5, 8, 11, 14, 17, 20].map(c => ({ c })),
  found: f => `Gradient = <strong>${f.m.toFixed(4)}</strong> for each mmol/dm³`,
  ask: { title: 'Find the unknown', q: v => `An unknown solution of ${CX[v.x][0].toLowerCase()} has an absorbance of <strong>${(CX[v.x][2] * UN).toFixed(3)}</strong>. What is its concentration?`, unit: 'mmol/dm³', tol: .06, right: (f, v) => (CX[v.x][2] * UN - f.c) / f.m, well: () => 'This is how laboratories measure metals in water.', work: (f, v) => `<p>Read across from ${(CX[v.x][2] * UN).toFixed(3)} on the line, then down. Or use the gradient:</p><p>${(CX[v.x][2] * UN).toFixed(3)} ÷ ${f.m.toFixed(4)} ≈ <strong>${((CX[v.x][2] * UN - f.c) / f.m).toFixed(1)} mmol/dm³</strong></p>`, slips: [[(f, v) => CX[v.x][2] * UN * f.m, 'Divide by the gradient instead of multiplying.']] },
  exact: () => UN * 1000,
  limits: 'Each complex is measured at the light colour that it takes in best, in a 1 cm cell. The strengths are rounded typical values. The straight line bends at higher concentrations in real solutions.',
  scene: (v, m, u, last) => {
    const x = CX[v.x], t = last ? 1 : u, on = t > 0, out = 10 ** -m.A; let s = art.bench + '<rect x="40" y="180" width="420" height="180" rx="14" fill="#39424c"/><rect x="60" y="200" width="380" height="110" rx="8" fill="#12181d"/>';
    s += `<circle cx="100" cy="255" r="20" fill="${on ? '#fff3b0' : '#5d676d'}"/><rect x="380" y="228" width="34" height="54" rx="4" fill="#8a9097"/>`; if (on) s += `<rect x="122" y="246" width="108" height="18" fill="#ffd98a"/><rect x="284" y="246" width="96" height="18" fill="#ffd98a" fill-opacity="${out.toFixed(3)}"/>`;
    s += `<rect x="230" y="206" width="54" height="98" fill="#eef6fa"/><rect x="230" y="206" width="54" height="98" fill="${x[3]}" fill-opacity="${Math.min(.97, .12 + .85 * v.c / 20).toFixed(2)}"/><path d="M230 192v112h54V192" fill="none" stroke="#fff" stroke-width="4"/>`;
    return s + art.text(100, 298, 'Lamp', 14, 'middle') + art.text(397, 302, 'Sensor', 14, 'middle') + art.text(250, 344, 'Light that gets through: ' + (on ? Math.round(out * 100) + '%' : '?'), 16, 'middle') + art.text(40, 60, x[0], 22) + art.text(40, 90, x[1], 18) + art.text(40, 124, `${v.c} mmol/dm³, ${x[4].toLowerCase()}`, 17) + art.screen(475, 210, 115, last ? last.A.toFixed(3) : on ? '. . .' : '', 'Absorbance');
  },
  quiz: () => [
    [1, 'What is a ligand?', 'A molecule or ion that gives a lone pair to a metal ion', ['A metal atom', 'A type of catalyst', 'A coloured light'], 'Water, ammonia and chloride ions are common ligands.', {}],
    [2, 'What colour is the copper(II) complex with ammonia?', 'Deep blue', ['Green', 'Pink', 'Colourless'], 'It is a well known test for Cu²⁺ ions.', { x: 'amm' }],
    [2, 'The concentration doubles. What happens to the absorbance?', 'It doubles', ['It halves', 'It stays the same', 'It becomes four times larger'], 'The graph is a straight line through zero.', {}],
    [3, 'Why are many transition metal ions coloured?', 'Electrons in d orbitals take in some visible light', ['They are heavy', 'They glow in the dark', 'They have full d orbitals'], 'We see the colours that are not taken in.', {}],
    [4, 'What is the oxidation state of copper in [Cu(NH₃)₄(H₂O)₂]²⁺?', '+2', ['0', '+4', '+6'], 'Ammonia and water are neutral, so copper carries the whole charge.', { x: 'amm' }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
