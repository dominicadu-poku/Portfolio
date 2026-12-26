(function (Kit) {
const { round, slip, art } = Kit;
const q = Math.PI / 180, ring = (n, y, r, off = 0) => Array.from({ length: n }, (_, i) => [r * Math.cos((off + 360 * i / n) * q), y, r * Math.sin((off + 360 * i / n) * q)]), tet = [[0, 1, 0], ...ring(3, -.333, .943)], legs = [0, 120, 240].map(a => [Math.sin(68 * q) * Math.cos(a * q), -Math.cos(68 * q), Math.sin(68 * q) * Math.sin(a * q)]), bent = a => [[Math.sin(a / 2 * q), -Math.cos(a / 2 * q), 0], [-Math.sin(a / 2 * q), -Math.cos(a / 2 * q), 0]];
/* name, centre, outer atom, bond directions, lone pair directions, angle, shape, hybridisation, colours, double bonds */
const MO = {
  becl2: ['BeCl₂', 'Be', 'Cl', [[1, 0, 0], [-1, 0, 0]], [], '180°', 'Linear', 'sp', '#c9d96b', '#59c36a'], co2: ['CO₂', 'C', 'O', [[1, 0, 0], [-1, 0, 0]], [], '180°', 'Linear', 'sp', '#4b5359', '#e5483b', 1],
  bf3: ['BF₃', 'B', 'F', ring(3, 0, 1, 90), [], '120°', 'Trigonal planar', 'sp²', '#f0a98c', '#9be05a'], ch4: ['CH₄', 'C', 'H', tet, [], '109.5°', 'Tetrahedral', 'sp³', '#4b5359', '#f4f6f7'],
  nh3: ['NH₃', 'N', 'H', legs, [[0, 1, 0]], '107°', 'Trigonal pyramidal', 'sp³', '#4d7dff', '#f4f6f7'], h2o: ['H₂O', 'O', 'H', bent(104.5), [[0, .6, .8], [0, .6, -.8]], '104.5°', 'Bent', 'sp³', '#e5483b', '#f4f6f7'],
  pcl5: ['PCl₅', 'P', 'Cl', [[0, 1, 0], [0, -1, 0], ...ring(3, 0, 1)], [], '90° and 120°', 'Trigonal bipyramidal', 'sp³d', '#f08a2c', '#59c36a'], sf6: ['SF₆', 'S', 'F', [[0, 1, 0], [0, -1, 0], ...ring(4, 0, 1)], [], '90°', 'Octahedral', 'sp³d²', '#f0d13c', '#9be05a']
};
Kit.add({
  id: 'shapes', name: 'Shapes of molecules', subject: 'Chemistry', year: 2, code: '2.2.2.CS1', from: 'Chemistry learner material, SHS 2, Activity 7.1',
  finds: 'Turn molecules around and see how electron pairs set the shape.', wall: ['#2b3a67', '#172142'],
  aim: 'Pairs of electrons around an atom push each other as far apart as they can. What shapes does this make?',
  steps: ['Choose a molecule.', 'Turn it with the slider.', 'Record the pairs, the angle and the shape.'],
  words: [[/shapes? of|molecular shape|shape.*molecule/, 10], [/vsepr/, 10], [/hybridi[sz]/, 10], [/bond angle/, 10], [/lone pair/, 8], [/tetrahedral|octahedral|trigonal|pyramidal|\bbent\b/, 8]],
  set: { m: { label: 'Molecule', of: Object.fromEntries(Object.entries(MO).map(([k, x]) => [k, x[0]])), start: 'ch4' }, a: { label: 'Turn it', min: 0, max: 360, step: 5, unit: '°', start: 30 } }, button: 'Record this molecule', need: 5,
  tip: 'Count bonding directions and lone pairs. A double bond counts as one direction.',
  model: v => ({ b: MO[v.m][3].length, l: MO[v.m][4].length }), read: (v, m) => { const x = MO[v.m]; return { m: x[0], b: m.b, l: m.l, an: x[5], sh: x[6], h: x[7] }; }, said: r => `${r.m} is ${r.sh.toLowerCase()}, with bond angles of ${r.an}.`, cols: [['m', 'Molecule'], ['b', 'Bonding directions'], ['l', 'Lone pairs'], ['an', 'Bond angle'], ['sh', 'Shape'], ['h', 'Hybridisation']], sweep: () => Object.keys(MO).map(m => ({ m })),
  decide: { title: 'Explain the angles', q: 'CH₄, NH₃ and H₂O all have four pairs of electrons, but their angles are 109.5°, 107° and 104.5°. Why?', options: ['Lone pairs push harder than bonding pairs', 'Oxygen is heavier than carbon', 'Hydrogen atoms attract each other', 'Water is a liquid'], right: 0, why: 'A lone pair is held closer to the central atom and takes up more room. Each lone pair squeezes the bonds together a little more.' },
  limits: 'Balls and sticks show directions only. Real electron clouds overlap and atoms vibrate. The d-orbital labels sp³d and sp³d² follow the usual school model, which many chemists no longer use for PCl₅ and SF₆.',
  scene: (v, m) => {
    const x = MO[v.m], th = v.a * q, ti = 16 * q, turn = ([a, b, c]) => { const X = a * Math.cos(th) + c * Math.sin(th), Z = -a * Math.sin(th) + c * Math.cos(th); return [X, b * Math.cos(ti) - Z * Math.sin(ti), b * Math.sin(ti) + Z * Math.cos(ti)]; }, R = 118, cx = 230, cy = 215, parts = [{ z: 0, s: `<circle cx="${cx}" cy="${cy}" r="34" fill="${x[8]}" stroke="#0e1530" stroke-width="2"/>` + art.text(cx, cy + 7, x[1], 21, 'middle', x[8] === '#4b5359' || x[8] === '#e5483b' || x[8] === '#4d7dff' ? '#fff' : '#1d2529', 800) }];
    for (const d of x[3]) { const [X, Y, Z] = turn(d), k = 1 + .16 * Z, ex = cx + X * R * k, ey = cy - Y * R * k, L = Math.hypot(ex - cx, ey - cy) || 1, nx = -(ey - cy) / L * 7, ny = (ex - cx) / L * 7; parts.push({ z: Z * .5, s: (x[10] ? [-1, 1] : [0]).map(i => `<path d="M${cx + X * 31 + nx * i} ${cy - Y * 31 + ny * i}L${ex - X * 22 + nx * i} ${ey + Y * 22 + ny * i}" stroke="#cfd6e6" stroke-width="${x[10] ? 6 : 10 * k}"/>`).join('') }, { z: Z, s: `<circle cx="${ex}" cy="${ey}" r="${25 * k}" fill="${x[9]}" stroke="#0e1530" stroke-width="2"/>` + art.text(ex, ey + 6, x[2], 17, 'middle', x[9] === '#e5483b' ? '#fff' : '#1d2529', 800) }); }
    for (const d of x[4]) { const [X, Y, Z] = turn(d), ex = cx + X * 66, ey = cy - Y * 66, an = Math.atan2(-Y, X) / q; parts.push({ z: Z * .9, s: `<g transform="translate(${ex} ${ey}) rotate(${an})"><ellipse rx="34" ry="21" fill="#ffe27a" fill-opacity=".55" stroke="#ffe27a" stroke-width="2"/><circle cx="6" cy="-6" r="4" fill="#fff"/><circle cx="6" cy="6" r="4" fill="#fff"/></g>` }); }
    return art.bench + parts.sort((a, b) => a.z - b.z).map(p => p.s).join('') + art.text(420, 90, x[0], 32) + art.text(420, 140, `Bonds: ${m.b} directions`, 16) + art.text(420, 168, `Lone pairs: ${m.l}`, 16) + (m.l ? '<ellipse cx="432" cy="186" rx="12" ry="7" fill="#ffe27a" fill-opacity=".7"/>' + art.text(452, 192, 'lone pair', 14) : '') + art.text(420, 236, x[5], 22) + art.text(420, 264, x[6], 16);
  },
  quiz: () => [
    [1, 'What shape is a methane molecule?', 'Tetrahedral', ['Linear', 'Trigonal planar', 'Octahedral'], 'Four bonding pairs spread out in three dimensions.', { m: 'ch4' }],
    [2, 'How many lone pairs are on the oxygen atom in water?', '2', ['0', '1', '4'], 'Oxygen has six outer electrons and shares two of them.', { m: 'h2o' }],
    [2, 'What is the bond angle in BF₃?', '120°', ['90°', '109.5°', '180°'], 'Three pairs lie flat, evenly spaced.', { m: 'bf3', a: 0 }],
    [3, 'What is the hybridisation of carbon in CO₂?', 'sp', ['sp²', 'sp³', 'sp³d'], 'Two directions need two hybrid orbitals.', { m: 'co2' }],
    [4, 'Why is CO₂ non-polar although each C=O bond is polar?', 'It is linear, so the two pulls cancel', ['Its atoms are the same', 'It has lone pairs on carbon', 'It is a gas'], 'In bent H₂O the pulls do not cancel, so water is polar.', { m: 'co2', a: 0 }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
