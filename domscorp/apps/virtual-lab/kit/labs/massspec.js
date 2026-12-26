(function (Kit) {
const { round, slip, art } = Kit;
const EL = { cl: ['Chlorine', [[35, 75.8], [37, 24.2]]], cu: ['Copper', [[63, 69.2], [65, 30.8]]], mg: ['Magnesium', [[24, 79], [25, 10], [26, 11]]], ne: ['Neon', [[20, 90.5], [21, .3], [22, 9.2]]], b: ['Boron', [[10, 19.9], [11, 80.1]]] }, ram = v => EL[v.e][1].reduce((s, [m, p]) => s + m * p, 0) / 100;
Kit.add({
  id: 'massspec', name: 'Weighing atoms', subject: 'Chemistry', year: 1, code: '1.1.1.CS1', from: 'Chemistry learner material, SHS 1, Activity 1.50',
  finds: 'Sort isotopes and find a relative atomic mass.', wall: ['#2a3a63', '#1a243e'],
  aim: 'A mass spectrometer sorts the atoms of an element by mass. Why is a relative atomic mass often not a whole number?',
  steps: ['Choose an element and run the sample.', 'Read the mass and the percentage of each isotope.', 'Work out the average mass.'],
  words: [[/mass spectr/, 10], [/isotope/, 9], [/relative atomic mass/, 9], [/abundance/, 7], [/average mass/, 6]],
  set: { e: { label: 'Element', of: Object.fromEntries(Object.entries(EL).map(([k, x]) => [k, x[0]])), start: 'cl' } }, hold: ['e'], fresh: true, need: 1, button: 'Run the sample', time: 1300,
  tip: 'Lighter ions bend more in the magnetic field, so each isotope lands in its own place.',
  model: v => ({ list: EL[v.e][1] }), read: (v, m) => ({ el: EL[v.e][0], ms: m.list.map(x => x[0]).join(', '), ps: m.list.map(x => x[1].toFixed(1)).join(', ') }), cols: [['el', 'Element'], ['ms', 'Isotope masses'], ['ps', 'Percentages']], sweep: v => [{ e: v.e }],
  ask: { title: 'Find the relative atomic mass', q: v => `Multiply each mass of ${EL[v.e][0].toLowerCase()} by its percentage, add the answers, and divide by 100. What do you get?`, unit: '', tol: .002, right: (f, v) => ram(v), well: (w, v) => `The periodic table gives a value close to ${ram(v).toFixed(1)}.`,
    work: (f, v) => `<p>${EL[v.e][1].map(([m, p]) => `${m} × ${p}`).join(' + ')} = ${(ram(v) * 100).toFixed(1)}</p><p>÷ 100 = <strong>${ram(v).toFixed(2)}</strong></p>`, slips: [[(f, v) => EL[v.e][1].reduce((s, x) => s + x[0], 0) / EL[v.e][1].length, 'Use the percentages. The isotopes are not equally common.'], [(f, v) => ram(v) * 100, 'Divide by 100.']] },
  exact: v => ram(v),
  limits: 'Mass numbers are used in place of exact isotope masses, so the answer can differ from the periodic table by about 0.1.',
  scene: (v, m, u, last) => {
    const lo = m.list[0][0] - 1, n = m.list[m.list.length - 1][0] - lo + 2, x = q => 70 + (q - lo) * 460 / n, t = last ? 1 : u; let s = art.bench + '<rect x="50" y="60" width="500" height="320" rx="8" fill="#f7f8f6"/><path d="M80 330H530M80 330V96" stroke="#1d2529" stroke-width="3"/>';
    for (let q = lo; q < lo + n; q++) s += art.text(x(q), 354, q, 16, 'middle', '#1d2529'); for (const [q, p] of m.list) s += `<rect x="${x(q) - 13}" y="${330 - p * 2.1 * t}" width="26" height="${p * 2.1 * t}" fill="#c4221d"/>` + (last ? art.text(x(q), 320 - p * 2.1, p + '%', 17, 'middle', '#1d2529', 800) : '');
    return s + art.text(300, 42, EL[v.e][0], 24, 'middle') + art.text(300, 374, 'Mass', 14, 'middle', '#1d2529') + art.text(92, 86, 'Percentage', 14, 'start', '#1d2529');
  },
  quiz: () => [
    [1, 'What are isotopes?', 'Atoms of one element with different numbers of neutrons', ['Atoms with different numbers of protons', 'Atoms with a charge', 'Molecules of one element'], 'They have the same number of protons.', {}],
    [2, 'An element is 50% mass 79 and 50% mass 81. What is its relative atomic mass?', '80', ['79', '81', '160'], 'This is bromine.', {}],
    [2, 'Why do isotopes have the same chemical reactions?', 'They have the same number of electrons', ['They have the same mass', 'They have the same number of neutrons', 'They have the same colour'], 'Reactions depend on the outer electrons.', {}],
    [3, 'Which particle turns atoms into ions in a mass spectrometer?', 'A fast electron', ['A neutron', 'A proton', 'A photon of red light'], 'It knocks an electron out of the atom.', {}],
    [4, 'Copper has isotopes 63 and 65 and a relative atomic mass of 63.5. What percentage is copper-63?', '75%', ['25%', '50%', '63%'], '63x + 65(1 − x) = 63.5 gives x = 0.75.', { e: 'cu' }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
