(function (Kit) {
const { round, slip, art } = Kit;
// Corners in cm on a 14 by 10 grid, and three holes near the edge.
const SHAPES = {
  tri: { name: 'Triangle', p: [[1, 9], [13, 9], [4, 1]], h: [[1.8, 8.6], [12, 8.7], [4.1, 1.7]] },
  ell: { name: 'L shape', p: [[1, 1], [4, 1], [4, 6], [12, 6], [12, 9], [1, 9]], h: [[1.6, 1.6], [11.4, 6.6], [1.6, 8.4]] },
  blob: { name: 'Odd shape', p: [[2, 3], [5, 1], [8, 2], [12, 1.5], [13, 5], [10, 6], [9, 9], [5, 8], [1, 7]], h: [[2.4, 3.3], [12.3, 4.6], [5.2, 7.5]] },
  rect: { name: 'Rectangle', p: [[2, 2], [12, 2], [12, 8], [2, 8]], h: [[2.6, 2.6], [11.4, 2.6], [2.6, 7.4]] }
};
function centre(p) { let a = 0, x = 0, y = 0; p.forEach(([x1, y1], i) => { const [x2, y2] = p[(i + 1) % p.length], c = x1 * y2 - x2 * y1; a += c; x += (x1 + x2) * c; y += (y1 + y2) * c; }); return [x / (3 * a), y / (3 * a)]; }
Kit.add({
  id: 'lamina', name: 'Centre of gravity of a card', subject: 'Physics', year: 3, code: '3.1.1.CS1', from: 'Physics learner material, SHS 3, Activity 1.3',
  finds: 'Hang an odd shape and find its balance point.', wall: ['#7b4a12', '#4d2d08'],
  aim: 'Hang a card from a pin with a plumb line. Its centre of gravity is always straight below the pin.',
  steps: ['Hang the card from one hole.', 'Draw along the plumb line.', 'Use another hole. The lines cross at the centre of gravity.'],
  words: [[/lamina|plumb/, 9], [/cent(re|er) of (gravity|mass).*(shape|card|irregular|lamina|object)|(shape|card|irregular).*cent(re|er) of (gravity|mass)/, 9], [/cent(re|er) of (gravity|mass)/, 3], [/stab(le|ility)/, 3]],
  set: { s: { label: 'Card', of: Object.fromEntries(Object.entries(SHAPES).map(([k, x]) => [k, x.name])), start: 'blob' }, h: { label: 'Hang it from', of: { 0: 'Hole A', 1: 'Hole B', 2: 'Hole C' }, start: '0' } }, hold: ['s'], button: 'Draw along the plumb line', need: 2,
  tip: 'Draw a line for each hole. The small picture shows the card laid flat on squared paper, with all your lines.',
  model: v => ({ c: centre(SHAPES[v.s].p) }),
  read: (v, m) => { const h = SHAPES[v.s].h[v.h], a = Math.atan2(m.c[1] - h[1], m.c[0] - h[0]) + slip(.012); return { hole: 'ABC'[v.h], a, x: `${h[0].toFixed(1)}, ${(10 - h[1]).toFixed(1)}`, to: `${Math.round(Math.abs(a * 180 / Math.PI))}°` }; },
  cols: [['hole', 'Hole'], ['x', 'Hole position (across, up), cm'], ['to', 'Angle of the line on the card']],
  sweep: () => ['0', '1', '2'].map(h => ({ h })),
  ask: { title: 'Read the centre of gravity', q: 'Look at the squared paper. How far is the crossing point from the <strong>left edge of the paper</strong>? Each square is 1 cm.', unit: 'cm across', tol: .05,
    right: (f, v) => centre(SHAPES[v.s].p)[0], well: () => 'If you put a finger under this point, the card balances.',
    work: (f, v) => { const c = centre(SHAPES[v.s].p); return `<p>The lines cross <strong>${c[0].toFixed(1)} cm</strong> across and ${(10 - c[1]).toFixed(1)} cm up.</p>`; },
    slips: [[(f, v) => 10 - centre(SHAPES[v.s].p)[1], 'That is the height above the bottom edge. The question asks for the distance across.']] },
  exact: v => centre(SHAPES[v.s].p)[0],
  limits: 'The card has the same thickness everywhere and hangs without friction at the pin.',
  scene: (v, m, u, last, rows) => {
    const S = SHAPES[v.s], h = S.h[v.h], k = 21, turn = 90 - Math.atan2(m.c[1] - h[1], m.c[0] - h[0]) * 180 / Math.PI, pts = (q, z) => q.map(([x, y]) => `${x * z},${y * z}`).join(' ');
    const lines = z => rows.map(r => { const o = S.h['ABC'.indexOf(r.hole)]; return `<path d="M${o[0] * z} ${o[1] * z}L${(o[0] + Math.cos(r.a) * 13) * z} ${(o[1] + Math.sin(r.a) * 13) * z}" stroke="#c22a1b" stroke-width="2"/>`; }).join(''), clip = (id, z) => `<clipPath id="${id}"><polygon points="${pts(S.p, z)}"/></clipPath>`;
    let s = art.bench + '<path d="M20 404h120v12H20zM40 70h10v340H40z" fill="#8a9097"/><path d="M40 70h140v10H40z" fill="#8a9097"/>';
    s += `<g transform="translate(176 76) rotate(${turn}) translate(${-h[0] * k} ${-h[1] * k})">${clip('la', k)}<polygon points="${pts(S.p, k)}" fill="#f2d79c" stroke="#8a6320" stroke-width="2"/><g clip-path="url(#la)">${lines(k)}</g>${S.h.map(o => `<circle cx="${o[0] * k}" cy="${o[1] * k}" r="4" fill="#4a3410"/>`).join('')}</g>`;
    s += '<path d="M176 76V384" stroke="#1c1c1c" stroke-width="2"/><path d="M168 380h16l-8 24z" fill="#444"/><circle cx="176" cy="76" r="6" fill="#d6dbde" stroke="#333"/>';
    const z = 15; s += `<g transform="translate(366 90)"><rect width="${14 * z}" height="${10 * z}" fill="#fdfdf8"/>`; for (let i = 0; i <= 14; i++) s += `<path d="M${i * z} 0v${10 * z}" stroke="#7fb0c9" stroke-width="${i % 5 ? .6 : 1.4}"/>`; for (let i = 0; i <= 10; i++) s += `<path d="M0 ${i * z}h${14 * z}" stroke="#7fb0c9" stroke-width="${i % 5 ? .6 : 1.4}"/>`;
    s += `${clip('lb', z)}<polygon points="${pts(S.p, z)}" fill="#f2d79c" fill-opacity=".6" stroke="#8a6320" stroke-width="2"/><g clip-path="url(#lb)">${lines(z)}</g>${S.h.map((o, i) => art.text(o[0] * z, o[1] * z + 4, 'ABC'[i], 13, 'middle', '#111', 800)).join('')}</g>`;
    for (const i of [0, 5, 10]) s += art.text(366 + i * z, 262, i, 15, 'middle');
    return s + art.text(366, 76, 'Card on squared paper, cm', 15) + art.text(366, 300, `Lines drawn: ${new Set(rows.map(r => r.hole)).size} of 3`, 17);
  },
  quiz: pick => { const w = pick([10, 14, 16]); return [
    [1, 'What is the centre of gravity of an object?', 'The point where its whole weight seems to act', ['The point where it is thickest', 'The highest point of the object', 'The point where it is hung'], 'We can treat the whole weight as one force at this point.', {}],
    [2, `A uniform rectangular card is ${w} cm by 6 cm. How far is its centre of gravity from a short edge?`, `${w / 2} cm`, [`${w} cm`, `${w / 4} cm`, '3 cm'], 'For a uniform rectangle it is in the middle, where the diagonals cross.', { s: 'rect' }],
    [2, 'Why does the plumb line pass through the centre of gravity when the card is at rest?', 'The weight then has no moment about the pin', ['The string pulls the card there', 'The card is lightest there', 'Friction holds it there'], 'If the centre of gravity were to one side, its weight would turn the card until it hung below the pin.', {}],
    [3, 'Why is a third line useful when two lines already cross?', 'It checks the first two lines', ['It is needed because two lines never cross', 'It moves the centre of gravity', 'It makes the card heavier'], 'If all three lines meet at one point, the drawing is probably correct.', { h: '2' }],
    [4, 'Where can the centre of gravity of an L-shaped card be?', 'Outside the card itself', ['Only at a corner of the card', 'Only at a hole in the card', 'Only on the longest edge'], 'The balance point of an L or a ring can lie in empty space.', { s: 'ell' }]
  ]; }
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
