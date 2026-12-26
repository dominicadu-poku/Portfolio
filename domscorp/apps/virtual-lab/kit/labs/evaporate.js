(function (Kit) {
const { round, slip, art } = Kit;
const LQ = { water: ['Water', 'hydrogen bonds', 40.7, 4], ethanol: ['Ethanol', 'hydrogen bonds', 38.6, 9], propanone: ['Propanone', 'dipole forces', 29.1, 17], hexane: ['Hexane', 'dispersion forces', 28.9, 15] };
Kit.add({
  id: 'evaporate', name: 'Cool by evaporation', subject: 'Chemistry', year: 1, code: '1.2.2.CS2', from: 'Chemistry learner material, SHS 1, intermolecular forces (the activity is our own)',
  finds: 'Let four liquids dry on a thermometer and compare them.', wall: ['#315a4a', '#1b352b'],
  aim: 'Hand sanitiser feels cold when it dries. Which liquids cool the most, and why?',
  steps: ['Wrap wet paper round the thermometer.', 'Read it as the liquid dries.', 'Compare the four liquids.'],
  words: [[/evaporat/, 9], [/(feels?|gets?) cold|sanitiser|sweat/, 8], [/(strength|strong|weak).*(intermolecular|forces)/, 8], [/volatil/, 10]],
  set: { l: { label: 'Liquid', of: Object.fromEntries(Object.entries(LQ).map(([k, x]) => [k, x[0]])), start: 'ethanol' }, t: { label: 'Time', min: 0, max: 180, step: 15, unit: ' s', start: 60 } }, hold: ['l'], button: 'Read the thermometer', curve: true,
  tip: 'The room is at 28.0 °C and the air is still.',
  model: v => ({ T: 28 - LQ[v.l][3] * (1 - Math.exp(-v.t / 50)) }), read: (v, m) => ({ t: v.t, T: round(m.T + (v.t ? slip(.12) : 0), 1) }), cols: [['t', 'Time, s'], ['T', 'Temperature, °C', 1]],
  x: { k: 't', label: 'Time, s', name: 'time', max: 200, step: 40 }, y: { k: 'T', label: 'Temperature, °C', max: 32, step: 4 }, sweep: () => [0, 15, 30, 60, 90, 120, 180].map(t => ({ t })),
  found: (f, v) => `${LQ[v.l][0]} cools the thermometer by about <strong>${LQ[v.l][3]} °C</strong>. Its molecules are held by ${LQ[v.l][1]}.`,
  decide: { title: 'Explain the order', q: 'Propanone cools the thermometer much more than water. What is the best reason?', options: ['Its molecules hold each other weakly, so they leave faster', 'Its molecules hold each other strongly, so they leave faster', 'Propanone starts colder than the room', 'Water gives out cold'], right: 0, why: 'Each gram of water needs more energy to evaporate, but water evaporates so slowly that it takes less heat away each second.' },
  limits: 'The size of the cooling depends on wind and damp air, so your own numbers will differ. The order of the four liquids is what matters. Keep these liquids away from flames.',
  scene: (v, m, u, last) => { const T = last ? last.T : m.T, h = (T - 5) * 7.4, n = { water: 3, ethanol: 7, propanone: 13, hexane: 12 }[v.l]; let s = art.bench + '<path d="M90 416V40M60 412h90M90 70h140" stroke="#8a9097" stroke-width="9" fill="none"/>' + `<rect x="216" y="50" width="26" height="250" rx="13" fill="#fff" fill-opacity=".9"/><circle cx="229" cy="318" r="24" fill="#d9302a"/><path d="M224 ${300 - h}h10V310h-10z" fill="#d9302a"/>`; for (let i = 10; i <= 30; i += 5) s += `<path d="M242 ${300 - (i - 5) * 7.4}h10" stroke="#fff" stroke-width="2"/>` + art.text(258, 305 - (i - 5) * 7.4, i, 14); s += `<path d="M200 286h58v62q-29 16-58 0z" fill="#dfeef5" fill-opacity=".85" stroke="#9fc3d3" stroke-width="2"/>`; const q = v.t || u ? 1 : 0; for (let i = 0; i < n * q; i++) { const a = i * 2.4, R = 46 + (i * 29) % 80; s += `<circle cx="${229 + R * Math.cos(a)}" cy="${318 + R * .7 * Math.sin(a)}" r="5" fill="#7de8ff" fill-opacity=".8"/>`; } return s + art.screen(400, 70, 150, T.toFixed(1) + ' °C', `After ${v.t} s`) + art.text(400, 190, LQ[v.l][0], 24) + art.text(400, 220, LQ[v.l][1][0].toUpperCase() + LQ[v.l][1].slice(1), 17) + art.text(400, 246, `${LQ[v.l][2]} kJ to boil 1 mole`, 16); },
  quiz: () => [
    [1, 'Why does sweat cool your skin?', 'It takes heat from the skin as it evaporates', ['It is made of ice', 'It blocks sunlight', 'It is heavier than water'], 'The fastest molecules leave and the slower ones stay.', { l: 'water' }],
    [2, 'Which force is found between all molecules?', 'Dispersion (London) force', ['Hydrogen bond', 'Ionic bond', 'Metallic bond'], 'It is the only force in hexane.', { l: 'hexane' }],
    [2, 'Which of these can form hydrogen bonds with itself?', 'Ethanol', ['Hexane', 'Propanone', 'Methane'], 'It has an O–H group.', { l: 'ethanol' }],
    [3, 'Why does water evaporate more slowly than ethanol?', 'Each water molecule can form more hydrogen bonds', ['Water molecules are heavier', 'Water has no hydrogen bonds', 'Ethanol has ionic bonds'], 'A water molecule has two O–H bonds and two lone pairs.', { l: 'water' }],
    [4, 'A clay pot keeps drinking water cool. What helps it to work best?', 'Dry, moving air round the pot', ['Damp, still air', 'A plastic cover on the pot', 'Hot sunlight'], 'Water evaporates faster into dry, moving air.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
