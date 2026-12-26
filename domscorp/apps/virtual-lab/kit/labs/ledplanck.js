(function (Kit) {
const { round, slip, art } = Kit;
const LD = { red: ['Red', 640, '#ff3b2f'], orange: ['Orange', 605, '#ff8a1e'], yellow: ['Yellow', 585, '#ffd21e'], green: ['Green', 525, '#3fd65a'], blue: ['Blue', 470, '#3b7bff'], violet: ['Violet', 405, '#9a4bff'] };
Kit.add({
  id: 'ledplanck', name: 'Planck constant from LEDs', subject: 'Physics', year: 2, code: '2.4.1.CS1', from: 'Physics learner material, SHS 2, photons (the activity is our own)',
  finds: 'Find the voltage that just lights each colour.', wall: ['#2a2a3a', '#171722'],
  aim: 'Turn up the voltage until an LED just glows. Why does blue need more than red?',
  steps: ['Choose a colour.', 'Find the voltage where it just glows.', 'Plot the voltage against the frequency.'],
  words: [[/planck/, 9], [/\bleds?\b.*(colour|voltage|planck)|(voltage|colour).*\bleds?\b/, 8], [/photon energy|energy of (a )?photon/, 8], [/\bhf\b|e ?= ?hf/, 9]],
  set: { c: { label: 'Colour', of: Object.fromEntries(Object.entries(LD).map(([k, x]) => [k, `${x[0]}, ${x[1]} nm`])), start: 'red' } }, button: 'Turn up the voltage', time: 1300,
  tip: 'Look through a dark tube to see the first faint glow.',
  model: v => { const f = 2998 / LD[v.c][1]; return { f, V: .41357 * f }; }, read: (v, m) => ({ n: LD[v.c][0], f: round(m.f, 2), V: round(m.V + slip(.015), 2) }), cols: [['n', 'Colour'], ['f', 'Frequency, 10¹⁴ Hz', 2], ['V', 'Voltage, V', 2]],
  x: { k: 'f', label: 'Frequency, 10¹⁴ Hz', name: 'colour', max: 8, step: 1 }, y: { k: 'V', label: 'Voltage, V', max: 3.5, step: .5, dp: 1 }, sweep: () => Object.keys(LD).map(c => ({ c })),
  found: f => `Gradient = <strong>${f.m.toFixed(3)} × 10⁻¹⁴ V s</strong>. A photon of higher frequency has more energy.`,
  ask: { title: 'Find the Planck constant', q: 'h = gradient × 1.6 × 10⁻¹⁹ C. What is h, in units of <strong>10⁻³⁴ J s</strong>?', unit: '× 10⁻³⁴ J s', tol: .04, right: f => 16 * f.m, well: () => 'The accepted value is 6.63 × 10⁻³⁴ J s.', work: f => `<p>h = ${f.m.toFixed(3)} × 10⁻¹⁴ × 1.6 × 10⁻¹⁹ = <strong>${(16 * f.m).toFixed(2)} × 10⁻³⁴ J s</strong></p>`, slips: [[f => 1.6 * f.m, 'Check the powers of ten: 10⁻¹⁴ × 10⁻¹⁹ = 10⁻³³.']] },
  exact: () => 6.62,
  limits: 'All the energy eV of an electron goes into one photon. Real LEDs lose a little, so their voltages can be 0.1 V or so off the line.',
  scene: (v, m, u, last) => { const t = last ? 1 : u, on = last || u > .97, C = LD[v.c][2]; return art.bench + `<path d="M150 330V130H300M330 130H470V330" fill="none" stroke="#c4221d" stroke-width="5"/><path d="M110 300h380v100H110z" fill="#5d6a72" stroke="#fff" stroke-width="2"/>` + art.screen(150, 318, 130, (last ? last.V : m.V * t).toFixed(2) + ' V', '') + `<circle cx="420" cy="350" r="26" fill="#23272b" stroke="#c3ccd2" stroke-width="4"/><path d="M420 350l${22 * Math.sin(-2 + 4 * t * m.V / 3.3)} ${-22 * Math.cos(-2 + 4 * t * m.V / 3.3)}" stroke="#fff" stroke-width="4"/>` + (on ? `<circle cx="315" cy="105" r="62" fill="${C}" fill-opacity=".22"/><circle cx="315" cy="105" r="42" fill="${C}" fill-opacity=".3"/>` : '') + `<path d="M291 132V96a24 24 0 0 1 48 0v36z" fill="${C}" fill-opacity="${on ? 1 : .35}" stroke="#fff" stroke-width="2"/>` + art.text(30, 40, `${LD[v.c][0]} LED`, 22) + art.text(30, 68, `${LD[v.c][1]} nm, ${m.f.toFixed(2)} × 10¹⁴ Hz`, 16) + art.text(315, 215, last ? 'It just glows' : 'Dark', 18, 'middle'); },
  quiz: () => [
    [1, 'What does an LED give out each time an electron drops across it?', 'One photon', ['One proton', 'One second of light', 'A new electron'], 'Its energy is hf.', {}],
    [2, 'Which colour has the photons with the most energy?', 'Violet', ['Red', 'Yellow', 'Green'], 'It has the highest frequency.', { c: 'violet' }],
    [2, 'What is the energy of a photon of frequency 5 × 10¹⁴ Hz? (h = 6.6 × 10⁻³⁴ J s)', '3.3 × 10⁻¹⁹ J', ['1.3 × 10⁻⁴⁸ J', '7.6 × 10⁴⁷ J', '3.3 × 10⁻³⁴ J'], 'E = hf', {}],
    [3, 'An LED just glows at 2.0 V. What is the energy of its photons?', '2.0 eV', ['2.0 J', '1.0 eV', '4.0 eV'], 'Each electron gives its energy eV to one photon.', {}],
    [4, 'A red lamp and a blue lamp give out the same power. Which gives more photons each second?', 'The red lamp', ['The blue lamp', 'Both the same', 'Neither gives photons'], 'Each red photon has less energy, so more are needed.', { c: 'red' }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
