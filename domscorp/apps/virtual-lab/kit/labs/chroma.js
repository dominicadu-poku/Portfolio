(function (Kit) {
const { round, slip, art } = Kit;
const DY = { yellow: ['Yellow', .82, '#e8c31a'], red: ['Red', .55, '#d8322a'], blue: ['Blue', .3, '#2f5fd0'] };
Kit.add({
  id: 'chroma', name: 'Paper chromatography', subject: 'Chemistry', year: 1, code: '1.3.1.CS1', from: 'Chemistry learner material, SHS 1, Activity 9.3',
  finds: 'Separate the dyes in ink and find their Rf values.', wall: ['#6a3a4d', '#432430'],
  aim: 'Let a solvent climb a paper with a spot of black ink. What is in the ink?',
  steps: ['Choose a dye to follow.', 'Let the solvent climb and measure.', 'Plot the dye distance against the solvent distance.'],
  words: [[/chromatograph/, 10], [/\brf\b/, 9], [/separat.*(ink|dye|colou?r|pigment)/, 9], [/\bdyes?\b|\bink\b/, 6], [/distill|purif/, 4]],
  set: { d: { label: 'Dye to measure', of: Object.fromEntries(Object.entries(DY).map(([k, x]) => [k, x[0]])), start: 'red' }, L: { label: 'Solvent has climbed', min: 2, max: 16, step: 1, unit: ' cm', start: 10 } }, hold: ['d'], button: 'Measure the dye', time: 900,
  tip: 'All distances are measured from the pencil line, where the spot started.',
  model: v => ({ x: DY[v.d][1] * v.L }), read: (v, m) => { const x = round(m.x + slip(.12), 1); return { d: DY[v.d][0], L: v.L, x, rf: round(x / v.L, 2) }; }, cols: [['d', 'Dye'], ['L', 'Solvent, cm'], ['x', 'Dye, cm', 1], ['rf', 'Dye ÷ solvent', 2]],
  x: { k: 'L', label: 'Solvent distance, cm', name: 'solvent distance', max: 17, step: 3 }, y: { k: 'x', label: 'Dye distance, cm', max: 15, step: 3 }, sweep: () => [2, 5, 8, 11, 14, 16].map(L => ({ L })),
  found: f => `Gradient = <strong>${f.m.toFixed(2)}</strong>. This is the Rf value. It is the same however far the solvent climbs.`,
  ask: { title: 'Name an unknown spot', q: 'On another paper with the same solvent, the solvent climbs 12.0 cm. How far should <strong>your dye</strong> travel?', unit: 'cm', tol: .04, right: f => 12 * f.m, well: () => 'Matching Rf values is how an unknown spot is named.', work: f => `<p>Distance = Rf × solvent distance</p><p>= ${f.m.toFixed(3)} × 12.0 = <strong>${(12 * f.m).toFixed(1)} cm</strong></p>` },
  exact: v => 12 * DY[v.d][1],
  limits: 'The spots here stay round. Real spots spread out, and Rf values change with the paper, the solvent and the temperature.',
  scene: (v, m, u, last) => {
    const k = 16, X = 170, base = 356, L = v.L * (last || !u ? 1 : u), f = base - L * k; let s = art.bench + art.beaker(120, 60, 240, 340, .1, '#bfe3ec', .8) + `<rect x="${X}" y="72" width="140" height="308" fill="#fbf8ef"/><rect x="${X}" y="${f}" width="140" height="${380 - f}" fill="#cfe6ea"/><path d="M${X} ${f}h140" stroke="#59646b" stroke-width="1.500" stroke-dasharray="5 4"/><path d="M${X} ${base}h140" stroke="#59646b" stroke-width="2"/>`;
    for (const [k2, d] of Object.entries(DY)) s += `<ellipse cx="${X + 70}" cy="${base - d[1] * L * k}" rx="13" ry="9" fill="${d[2]}" fill-opacity=".9"${k2 === v.d ? ' stroke="#1d2529" stroke-width="3"' : ''}/>`; s += '<path d="M100 66h280" stroke="#a5672f" stroke-width="10"/>';
    s += `<path d="M388 ${base}V${f}M382 ${base}h12M382 ${f}h12" stroke="#fff" stroke-width="3"/>` + art.text(402, (base + f) / 2 + 6, `Solvent ${L.toFixed(1)} cm`, 17) + `<path d="M${X + 108} ${base}V${base - DY[v.d][1] * L * k}" stroke="#1d2529" stroke-width="2.500"/>`; return s + art.text(402, 372, 'Pencil line', 14) + art.text(402, 90, last ? `${DY[v.d][0]} ${last.x.toFixed(1)} cm` : `Follow the ${DY[v.d][0].toLowerCase()} dye`, 19);
  },
  quiz: () => [
    [1, 'Why is the start line drawn in pencil?', 'Pencil does not dissolve in the solvent', ['Pencil is cheaper', 'Ink would dry too slowly', 'Pencil makes the solvent climb'], 'An ink line would separate as well.', {}],
    [2, 'A spot moves 6 cm while the solvent moves 8 cm. What is its Rf?', '0.75', ['1.33', '48', '2'], 'Rf = 6 ÷ 8.', {}],
    [2, 'Which dye travels furthest?', 'The one that dissolves best in the solvent', ['The heaviest one', 'The darkest one', 'The one put on first'], 'Dyes that stick to the paper move slowly.', { d: 'yellow' }],
    [3, 'Can an Rf value be larger than 1?', 'No, a spot cannot pass the solvent front', ['Yes, for light dyes', 'Yes, on long paper', 'Only for black ink'], 'The solvent carries the dye.', {}],
    [4, 'Two spots have the same Rf in one solvent. How can you check that they are the same substance?', 'Run them again in a different solvent', ['Use a wider paper', 'Use a darker pencil', 'Wait longer'], 'Different substances rarely match in two solvents.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
