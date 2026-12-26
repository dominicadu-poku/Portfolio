(function (Kit) {
const { round, slip, art } = Kit;
const EL = ['', 'Hydrogen H', 'Helium He', 'Lithium Li', 'Beryllium Be', 'Boron B', 'Carbon C', 'Nitrogen N', 'Oxygen O', 'Fluorine F', 'Neon Ne', 'Sodium Na', 'Magnesium Mg', 'Aluminium Al', 'Silicon Si', 'Phosphorus P', 'Sulfur S', 'Chlorine Cl', 'Argon Ar', 'Potassium K', 'Calcium Ca'], shells = e => { const o = []; for (const c of [2, 8, 8, 2]) { if (e <= 0) break; o.push(Math.min(c, e)); e -= c; } return o; }, sup = q => q === 0 ? 'neutral atom' : `${Math.abs(q)}${q > 0 ? '+' : '−'} ion`;
Kit.add({
  id: 'atombuild', name: 'Build an atom', subject: 'Chemistry', year: 1, code: '1.1.1.CS1', from: 'Chemistry learner material, SHS 1, atomic structure (the activity is our own)',
  finds: 'Add protons, neutrons and electrons and see what you make.', wall: ['#2c3558', '#181e36'],
  aim: 'Everything is made from three particles. What does each one change?',
  steps: ['Choose the protons.', 'Add neutrons and electrons.', 'See which one changes the element, the mass or the charge.'],
  words: [[/build.*(atom|ion)|(atom|ion).*build/, 12], [/(number of|how many) (protons|neutrons|electrons)/, 10], [/electron(ic)? (configuration|arrangement|shells?)/, 9], [/isotopes?\b/, 6], [/(atomic|proton|mass|nucleon) number/, 9]],
  set: { p: { label: 'Protons', min: 1, max: 20, step: 1, unit: '', start: 11 }, n: { label: 'Neutrons', min: 0, max: 24, step: 1, unit: '', start: 12 }, e: { label: 'Electrons', min: 0, max: 20, step: 1, unit: '', start: 11 } }, button: 'Name it', need: 4,
  tip: 'Try 11 protons, 12 neutrons and 10 electrons.',
  model: v => ({ A: v.p + v.n, q: v.p - v.e, s: shells(v.e) }), read: (v, m) => ({ x: EL[v.p], A: m.A, c: sup(m.q), s: m.s.join(', ') || 'none' }), cols: [['x', 'Element'], ['A', 'Mass number'], ['c', 'Charge'], ['s', 'Electrons in shells']],
  sweep: () => [{ p: 11, n: 12, e: 11 }, { p: 11, n: 12, e: 10 }, { p: 17, n: 18, e: 18 }, { p: 17, n: 20, e: 17 }, { p: 6, n: 8, e: 6 }],
  decide: { title: 'Which particle does what?', q: 'You change only the number of neutrons in a neutral atom. What have you made?', options: ['An isotope of the same element', 'A different element', 'A positive ion', 'A negative ion'], right: 0, why: 'Protons set the element, neutrons change only the mass, and electrons set the charge.' },
  said: (r, v) => `${r.x}, mass number ${r.A}, ${r.c}. Shells: ${r.s}.`,
  limits: 'You can build any mixture here, even ones that do not exist or that would decay at once. The shells are a simple model; electrons do not move in neat circles.',
  scene: (v, m) => { const X = 215, Y = 215, N = v.p + v.n; let s = ''; m.s.forEach((c, k) => { const R = 78 + k * 33; s += `<circle cx="${X}" cy="${Y}" r="${R}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>`; for (let i = 0; i < c; i++) { const a = 2 * Math.PI * i / c - Math.PI / 2; s += `<circle cx="${X + R * Math.cos(a)}" cy="${Y + R * Math.sin(a)}" r="8" fill="#5aa9ff" stroke="#fff"/>`; } }); let pr = 0; for (let i = N - 1; i >= 0; i--) { const a = i * 2.4, R = 8 * Math.sqrt(i), pp = Math.floor((i + 1) * v.p / N) > Math.floor(i * v.p / N); s += `<circle cx="${X + R * Math.cos(a)}" cy="${Y + R * Math.sin(a)}" r="9" fill="${pp ? '#ff6a52' : '#aeb6bc'}" stroke="#1d2529"/>`; } return s + art.text(420, 90, EL[v.p], 24) + art.text(420, 124, `Mass number ${m.A}`, 18) + art.text(420, 152, sup(m.q)[0].toUpperCase() + sup(m.q).slice(1), 18, 'start', m.q ? '#ffd34d' : '#a5efc0') + art.text(420, 180, `Shells ${m.s.join(', ') || 'none'}`, 18) + `<circle cx="430" cy="262" r="9" fill="#ff6a52"/><circle cx="430" cy="294" r="9" fill="#aeb6bc"/><circle cx="430" cy="326" r="8" fill="#5aa9ff"/>` + art.text(450, 268, `${v.p} protons, +`, 16) + art.text(450, 300, `${v.n} neutrons, 0`, 16) + art.text(450, 332, `${v.e} electrons, −`, 16); },
  quiz: () => [
    [1, 'Which particle decides which element an atom is?', 'The proton', ['The neutron', 'The electron', 'The photon'], 'The number of protons is the atomic number.', {}],
    [2, 'An atom has 17 protons and 20 neutrons. What is its mass number?', '37', ['17', '20', '3'], '17 + 20', { p: 17, n: 20, e: 17 }],
    [2, 'How are the electrons arranged in a calcium atom?', '2, 8, 8, 2', ['2, 8, 10', '2, 18', '8, 8, 4'], 'Calcium has 20 electrons.', { p: 20, n: 20, e: 20 }],
    [3, 'What has 16 protons and 18 electrons?', 'A sulfide ion, S²⁻', ['An argon atom', 'A sulfur atom', 'An S²⁺ ion'], '16 protons make it sulfur, and two extra electrons make it 2−.', { p: 16, n: 16, e: 18 }],
    [4, 'Na⁺, Mg²⁺ and F⁻ all have 10 electrons. Which is the smallest?', 'Mg²⁺', ['Na⁺', 'F⁻', 'All the same'], 'It has the most protons, which pull the electrons closest.', { p: 12, n: 12, e: 10 }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
