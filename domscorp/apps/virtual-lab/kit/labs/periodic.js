(function (Kit) {
const { round, slip, art } = Kit;
const E3 = [['Li', 3, 520, 152], ['Be', 4, 900, 112], ['B', 5, 801, 85], ['C', 6, 1086, 77], ['N', 7, 1402, 75], ['O', 8, 1314, 73], ['F', 9, 1681, 72], ['Na', 11, 496, 186], ['Mg', 12, 738, 160], ['Al', 13, 578, 143], ['Si', 14, 787, 118], ['P', 15, 1012, 110], ['S', 16, 1000, 103], ['Cl', 17, 1251, 99]], NM = { Li: 'Lithium', Be: 'Beryllium', B: 'Boron', C: 'Carbon', N: 'Nitrogen', O: 'Oxygen', F: 'Fluorine', Na: 'Sodium', Mg: 'Magnesium', Al: 'Aluminium', Si: 'Silicon', P: 'Phosphorus', S: 'Sulfur', Cl: 'Chlorine' }, get = v => E3.find(x => x[0] === v.e);
Kit.add({
  id: 'periodic', name: 'Trends in the periodic table', subject: 'Chemistry', year: 1, code: '1.2.1.CS1', from: 'Chemistry learner material, SHS 1, periodicity (the data activity is our own)',
  finds: 'Pick elements and discover the pattern.', wall: ['#4b2c5e', '#2f1b3b'],
  aim: 'Compare elements across a period. What happens to their size and to the energy that removes an electron?',
  steps: ['Choose what to measure.', 'Record the elements one by one.', 'Look for the pattern and for the places that break it.'],
  words: [[/periodic(ity)?( table| trend)?/, 8], [/ioni[sz]ation energy/, 10], [/atomic (radius|size)/, 9], [/electronegativ/, 7], [/across (a|the) period|down (a|the) group/, 9]],
  set: { q: { label: 'Measure', of: { ie: 'First ionisation energy', r: 'Atomic radius' }, start: 'ie' }, e: { label: 'Element', of: NM, start: 'Na' } }, hold: ['q'], curve: true, need: 6, button: 'Record this element',
  tip: 'Li to F are in period 2. Na to Cl are in period 3.',
  model: v => { const x = get(v); return { Z: x[1], y: x[v.q === 'ie' ? 2 : 3] }; }, read: (v, m) => ({ el: NM[v.e], Z: m.Z, y: m.y, w: v.q === 'ie' ? 'kJ/mol' : 'pm' }), cols: [['el', 'Element'], ['Z', 'Atomic number'], ['y', 'Value'], ['w', 'Unit']],
  x: { k: 'Z', label: 'Atomic number', name: 'element', max: 18, step: 3 }, y: { k: 'y', label: 'Value', least: 100 }, sweep: () => E3.map(x => ({ e: x[0] })),
  found: (f, v) => v.q === 'ie' ? 'Ionisation energy <strong>rises</strong> across a period, with small dips, and drops when a new period starts.' : 'The atoms get <strong>smaller</strong> across a period, and jump in size when a new period starts.',
  decide: { title: 'Explain a dip', q: 'Magnesium has a higher first ionisation energy than aluminium, although aluminium comes later. Why?', options: ['The outer electron of aluminium is in a 3p level, which is higher in energy than 3s', 'Aluminium has fewer protons', 'Magnesium is a gas', 'Aluminium has no outer electrons'], right: 0, why: 'A 3p electron is a little further out and is shielded by the 3s electrons, so it is easier to remove.' },
  limits: 'The values are rounded data-book values. An atom has no sharp edge, so different books give slightly different sizes.',
  scene: (v, m) => {
    let s = art.bench; const x = get(v), Z = x[1], sh = Z > 10 ? [2, 8, Z - 10] : [2, Z - 2], R = 40 + x[3] * .62; s += `<circle cx="190" cy="215" r="${R}" fill="#fff" fill-opacity=".1"/><circle cx="190" cy="215" r="17" fill="#ff6a55"/>` + art.text(190, 221, Z + '+', 15, 'middle');
    sh.forEach((n, i) => { const r = R * (i + 1) / sh.length * (i === sh.length - 1 ? .94 : .9); s += `<circle cx="190" cy="215" r="${r}" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2"/>`; for (let j = 0; j < n; j++) { const a = j * 2 * Math.PI / n - 1.57; s += `<circle cx="${190 + r * Math.cos(a)}" cy="${215 + r * Math.sin(a)}" r="7" fill="${i === sh.length - 1 ? '#ffe27a' : '#7de8ff'}"/>`; } });
    return s + art.text(190, 40, NM[v.e], 24, 'middle') + art.screen(390, 70, 180, m.y + (v.q === 'ie' ? ' kJ/mol' : ' pm'), v.q === 'ie' ? 'First ionisation energy' : 'Atomic radius') + art.text(480, 210, `Atomic number ${Z}`, 17, 'middle') + art.text(480, 238, `Electrons ${sh.join(', ')}`, 17, 'middle') + art.text(480, 266, `Period ${sh.length}`, 17, 'middle');
  },
  quiz: () => [
    [1, 'What do elements in the same group have in common?', 'The same number of outer electrons', ['The same mass', 'The same number of shells', 'The same number of protons'], 'This is why they react in similar ways.', {}],
    [2, 'What happens to atomic size down a group?', 'It increases', ['It decreases', 'It stays the same', 'It becomes zero'], 'Each element down has one more shell.', { q: 'r', e: 'Na' }],
    [2, 'Why do atoms get smaller across a period?', 'More protons pull the same shell closer', ['They lose electrons', 'They lose shells', 'The nucleus gets smaller'], 'The extra electrons go into the same shell and shield poorly.', { q: 'r', e: 'Cl' }],
    [3, 'Which has the highest first ionisation energy?', 'Fluorine', ['Lithium', 'Sodium', 'Chlorine'], 'It is a small atom with a strong pull on its outer electrons.', { e: 'F' }],
    [4, 'Why is the first ionisation energy of oxygen lower than that of nitrogen?', 'Two electrons share one 2p orbital in oxygen and repel each other', ['Oxygen has fewer protons', 'Oxygen has an extra shell', 'Nitrogen is a metal'], 'The repulsion makes one of the pair easier to remove.', { e: 'O' }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
