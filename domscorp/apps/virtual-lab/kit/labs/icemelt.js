(function (Kit) {
const { round, slip, art } = Kit;
Kit.add({
  id: 'icemelt', name: 'Latent heat of ice', subject: 'Physics', year: 2, code: '2.2.1.CS1', from: 'Physics learner material, SHS 2, Activity 2.10',
  finds: 'Melt ice with a heater and weigh the water.', wall: ['#1f5470', '#113344'],
  aim: 'Put a heater in a funnel of ice at 0 °C. How much energy melts each gram?',
  steps: ['Choose the heater.', 'Change the heating time.', 'Use the gradient to find the latent heat.'],
  words: [[/latent heat/, 8], [/melt(ing)? ice|ice.*melt/, 7], [/heat of fusion|fusion of ice/, 10]],
  set: { P: { label: 'Heater', of: { 30: '30 W', 50: '50 W', 80: '80 W' }, start: '50' }, t: { label: 'Time', min: 1, max: 12, step: 1, unit: ' min', start: 5 } }, hold: ['P'], button: 'Collect the water', time: 1400,
  tip: 'The water that melts in the warm room by itself has been measured and taken away.',
  model: v => ({ E: v.P * v.t * 60 / 1000, M: v.P * v.t * 60 / 334 }), read: (v, m) => ({ t: v.t, E: round(m.E, 1), M: round(m.M + slip(.03 * m.M + .4), 1) }), cols: [['t', 'Time, min'], ['E', 'Energy, kJ', 1], ['M', 'Ice melted, g', 1]],
  x: { k: 'M', label: 'Ice melted, g', name: 'time', least: 40 }, y: { k: 'E', label: 'Energy, kJ', least: 10 }, sweep: () => [1, 3, 5, 7, 9, 12].map(t => ({ t })),
  found: f => `Gradient = <strong>${f.m.toFixed(3)} kJ per gram</strong>`,
  ask: { title: 'Find the latent heat', q: 'What is the specific latent heat of fusion of ice, in <strong>kJ/kg</strong>?', unit: 'kJ/kg', tol: .05, right: f => 1000 * f.m, well: () => 'The accepted value is 334 kJ/kg. This energy breaks the solid apart without warming it.', work: f => `<p>${f.m.toFixed(3)} kJ melts 1 g, so 1 kg needs ${f.m.toFixed(3)} × 1000 = <strong>${(1000 * f.m).toFixed(0)} kJ</strong></p>`, slips: [[f => f.m, 'That is for one gram. Multiply by 1000 for one kilogram.']] },
  exact: () => 334,
  limits: 'All the energy of the heater goes into the ice, and the ice is exactly at 0 °C and dry at the start.',
  scene: (v, m, u, last) => { const t = last ? 1 : u, w = (last ? last.M : m.M) * t; let s = art.bench + '<path d="M60 416V60M40 412h110M60 150h70" stroke="#8a9097" stroke-width="9" fill="none"/>' + `<path d="M130 90L205 240v50h30v-50L310 90z" fill="#e8f3f7" fill-opacity=".35" stroke="#fff" stroke-width="4"/>`; const rows = [[216, 1], [190, 3], [164, 4], [138, 5], [112, 6]], N = 19 - Math.round(9 * t * v.t / 12); let c = 0; for (const [y, n] of rows) for (let i = 0; i < n && c < N; i++, c++) s += `<rect x="${220 - n * 13 + i * 26 + 1}" y="${y}" width="24" height="24" rx="4" fill="#d6f0fa" stroke="#8fbccd"/>`; return s + `<path d="M220 40v160" stroke="${t && !last ? '#ff7a45' : '#8a9097'}" stroke-width="16" stroke-linecap="round"/>` + (t > 0 && t < 1 ? `<circle cx="220" cy="${300 + (t * 400) % 40}" r="5" fill="#7fc3de"/>` : '') + art.beaker(165, 320, 110, 90, Math.min(.92, w / 180), '#7fc3de') + art.screen(380, 80, 170, w.toFixed(1) + ' g', 'Melted ice') + art.text(380, 200, `${v.P} W heater`, 19) + art.text(380, 228, `${(v.t * t).toFixed(1)} minutes`, 19) + art.text(380, 256, `${(m.E * t).toFixed(1)} kJ`, 19); },
  quiz: () => [
    [1, 'What does specific latent heat of fusion mean?', 'The energy that melts 1 kg with no change of temperature', ['The energy that warms 1 kg by 1 K', 'The energy that boils 1 kg', 'The temperature of melting'], 'Its unit is J/kg.', {}],
    [2, 'A 60 W heater melts ice for 100 s. How much energy does it give?', '6000 J', ['600 J', '1.7 J', '160 J'], '60 × 100', {}],
    [2, 'Why does ice cool a drink better than water at 0 °C?', 'It takes in latent heat as it melts', ['Ice is colder than 0 °C always', 'Ice is lighter', 'Water has no heat capacity'], 'Each gram takes in 334 J before it warms at all.', {}],
    [3, 'How much ice at 0 °C can 66.8 kJ melt? (L = 334 kJ/kg)', '0.20 kg', ['5.0 kg', '0.50 kg', '2.0 kg'], '66.8 ÷ 334', {}],
    [4, 'The room also melts some ice. If you forget this, what happens to your value of L?', 'It is too small', ['It is too large', 'It does not change', 'It is negative'], 'You would divide the energy by too large a mass.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
