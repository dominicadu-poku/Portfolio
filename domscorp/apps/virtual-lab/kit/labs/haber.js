(function (Kit) {
const { round, slip, art } = Kit;
/* Larson and Dodge (1923): Kp for 1/2 N2 + 3/2 H2 = NH3, in 1/atm. */
const kp = T => 10 ** (2074.8 / T - 2.4943 * Math.log10(T) - 1.256e-4 * T + 1.8564e-7 * T * T + 2.1), amount = (C, P) => { const a = .32476 * kp(C + 273) * P; return 100 * (2 * a + 1 - Math.sqrt(4 * a + 1)) / (2 * a); }, SP = { 350: 'Very slow', 400: 'Slow', 450: 'Fairly fast', 500: 'Fast', 550: 'Very fast' };
Kit.add({
  id: 'haber', name: 'Make ammonia', subject: 'Chemistry', year: 2, code: '2.1.2.CS1', from: 'Chemistry learner material, SHS 2, chemical equilibrium (the activity is our own)',
  finds: 'Change pressure and temperature to shift an equilibrium.', wall: ['#24485a', '#152c38'],
  aim: 'Nitrogen and hydrogen make ammonia, but the reaction also goes backwards. Which conditions give the most?',
  steps: ['Set the temperature.', 'Raise the pressure and read the yield.', 'Repeat at another temperature.'],
  words: [[/haber/, 10], [/ammonia.*(yield|make|made|manufactur|industr)|(yield|make|manufactur|industr).*ammonia/, 10], [/le ?chatelier/, 8], [/equilibrium/, 6], [/pressure.*(equilibrium|yield)|(equilibrium|yield).*pressure/, 8], [/reversible/, 6]],
  set: { T: { label: 'Temperature', min: 350, max: 550, step: 50, unit: ' °C', start: 450 }, P: { label: 'Pressure', min: 25, max: 400, step: 25, unit: ' atm', start: 200 } }, hold: ['T'], curve: true, need: 5, button: 'Run the reactor', time: 1300,
  tip: 'N₂ + 3H₂ ⇌ 2NH₃. Four gas molecules become two, and heat is given out.',
  model: v => ({ y: amount(v.T, v.P) }), read: (v, m) => ({ T: v.T, P: v.P, y: Math.max(0, round(m.y + slip(.4), 1)), s: SP[v.T] }), cols: [['T', 'Temperature, °C'], ['P', 'Pressure, atm'], ['y', 'Ammonia, %', 1], ['s', 'Speed']],
  x: { k: 'P', label: 'Pressure, atm', name: 'pressure', max: 425, step: 50 }, y: { k: 'y', label: 'Ammonia at equilibrium, %', max: 80, step: 10 }, sweep: () => [25, 50, 100, 150, 200, 300, 400].map(P => ({ P })),
  found: () => 'More pressure gives <strong>more ammonia</strong>, but each extra step helps less. Now try another temperature.',
  decide: { title: 'Choose factory conditions', q: 'A lower temperature gives more ammonia. Why do factories still run at about 450 °C?', options: ['The reaction is far too slow when it is cool', 'Ammonia burns below 450 °C', 'The catalyst melts below 450 °C', 'The yield is highest at 450 °C'], right: 0, why: 'At 450 °C the yield is modest but it is reached quickly. The unused gases go round again.' },
  limits: 'The yields come from a published equation for this equilibrium with a 1 to 3 mixture, treated as ideal. It is less exact at the highest pressures. The speeds are only a rough guide, with an iron catalyst.',
  scene: (v, m, u, last) => {
    const y = last ? last.y : m.y * u, N = 40, k = Math.round(N * y / 100), hot = (v.T - 350) / 200; let s = art.bench + `<rect x="50" y="70" width="330" height="310" rx="40" fill="#0f1c22" stroke="#aab4b9" stroke-width="12"/><path d="M90 416v-40M340 416v-40" stroke="#aab4b9" stroke-width="16"/><path d="M70 392h290" stroke="rgb(255,${Math.round(150 - 90 * hot)},60)" stroke-width="8" stroke-dasharray="16 8"/>`;
    for (let i = 0; i < N; i++) { const X = 90 + (i * 97 + u * 60 * (i % 3 + 1)) % 250, Y = 105 + (i * 61 + u * 50 * (i % 4 + 1)) % 235, am = (i * 7) % N < k; s += am ? `<circle cx="${X}" cy="${Y}" r="8" fill="#4d8dff"/><circle cx="${X - 8}" cy="${Y + 6}" r="4.500" fill="#fff"/><circle cx="${X + 8}" cy="${Y + 6}" r="4.500" fill="#fff"/><circle cx="${X}" cy="${Y - 9}" r="4.500" fill="#fff"/>` : i % 4 ? `<circle cx="${X - 3}" cy="${Y}" r="4.500" fill="#cfd6d9"/><circle cx="${X + 4}" cy="${Y}" r="4.500" fill="#cfd6d9"/>` : `<circle cx="${X - 5}" cy="${Y}" r="7.500" fill="#4d8dff"/><circle cx="${X + 6}" cy="${Y}" r="7.500" fill="#4d8dff"/>`; }
    return s + art.dial(490, 100, 58, v.P / 400, v.P, 'atm') + art.screen(415, 210, 150, y.toFixed(1) + ' %', 'Ammonia') + art.text(490, 325, `${v.T} °C`, 22, 'middle') + art.text(490, 352, SP[v.T] + ' reaction', 16, 'middle') + art.text(215, 50, 'Iron catalyst inside', 16, 'middle');
  },
  quiz: () => [
    [1, 'What does the sign ⇌ mean?', 'The reaction goes both ways', ['The reaction has stopped', 'The reaction is very fast', 'Heat is needed'], 'At equilibrium both directions go at the same speed.', {}],
    [2, 'Why does high pressure favour ammonia?', 'There are fewer gas molecules on the ammonia side', ['Ammonia is heavier', 'Pressure makes the catalyst hotter', 'Nitrogen turns into a liquid'], 'The equilibrium shifts to the side with fewer molecules.', { P: 400 }],
    [2, 'What does a catalyst do to the yield at equilibrium?', 'Nothing. It only helps equilibrium come sooner', ['It increases it', 'It decreases it', 'It makes it 100%'], 'It speeds up both directions equally.', {}],
    [3, 'Making ammonia gives out heat. What does heating do to the equilibrium?', 'It shifts towards nitrogen and hydrogen', ['It shifts towards ammonia', 'It does not move', 'It removes the hydrogen'], 'The system moves in the direction that takes in heat.', { T: 550 }],
    [4, 'What changes the value of the equilibrium constant?', 'Only the temperature', ['Only the pressure', 'The catalyst', 'The amount of nitrogen'], 'The other changes can move the position but not the constant.', { T: 350 }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
