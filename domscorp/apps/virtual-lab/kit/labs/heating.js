(function (Kit) {
const { round, slip, art } = Kit;
const times = v => { const m = v.m / 1000, P = +v.P; return [m * 2100 * 20 / P, m * 334000 / P, m * 4200 * 100 / P]; };
const temp = v => { const [a, b, c] = times(v), t = v.t; return t < a ? -20 + 20 * t / a : t < a + b ? 0 : t < a + b + c ? 100 * (t - a - b) / c : 100; };
Kit.add({
  id: 'heating', name: 'Melting ice', subject: 'Physics', year: 1, code: '1.1.2.CS1', from: 'Physics learner material, SHS 1, Activities 1.27 and 1.28',
  finds: 'Heat ice until it boils and watch the temperature.', wall: ['#24689a', '#154263'],
  aim: 'Heat ice from −20 °C with a steady heater. When does the temperature stop rising?',
  steps: ['Set how long the heater has been on.', 'Record the temperature and the state.', 'Find the flat parts of the graph.'],
  words: [[/melt/, 5], [/heating curve|cooling curve|change of state|states? of matter/, 7], [/\bice\b/, 3], [/\bboil/, 3], [/solid.*liquid|liquid.*gas/, 4], [/temperature/, 1]],
  set: { t: { label: 'Heater on for', min: 0, max: 480, step: 10, unit: ' s', start: 120 }, m: { label: 'Mass of ice', of: { 100: '100 g', 150: '150 g' }, start: '100' }, P: { label: 'Heater power', of: { 200: '200 W', 300: '300 W' }, start: '200' } }, hold: ['m', 'P'], curve: true, need: 10,
  tip: 'The ice is stirred so that it warms evenly. Watch what happens to the thermometer while the ice melts.',
  model: v => { const [a, b] = times(v); return { T: temp(v), melted: Math.min(1, Math.max(0, (v.t - a) / b)) }; },
  read: (v, m) => ({ t: v.t, T: round(m.T + (m.T > 0 && m.T < 100 ? slip(.6) : 0), 0), st: m.melted <= 0 ? 'Solid' : m.melted < 1 ? 'Solid and liquid' : m.T < 100 ? 'Liquid' : 'Liquid and gas' }),
  cols: [['t', 'Time, s'], ['T', 'Temperature, °C'], ['st', 'State']],
  x: { k: 't', label: 'Time, s', name: 'time', max: 500, step: 100 }, y: { k: 'T', label: 'Temperature, °C', min: -20, max: 120, step: 20 },
  sweep: () => Array.from({ length: 17 }, (_, i) => ({ t: i * 30 })),
  found: () => 'The flat part at <strong>0 °C</strong> is melting. The heater still gives energy, but the energy separates the particles and does not raise the temperature. If there is a second flat part, at 100 °C, it is boiling.',
  ask: { title: 'Find the latent heat', q: v => { const [a, b] = times(v); return `With this heater, the ice starts to melt at about ${Math.round(a)} s and is all liquid at about ${Math.round(a + b)} s. Use energy = power × time to find the specific latent heat of fusion of ice, in <strong>kJ/kg</strong>.`; }, unit: 'kJ/kg', tol: .03,
    right: () => 334, well: () => 'The accepted value is 334 kJ/kg.',
    work: (f, v) => { const [a, b] = times(v), d = Math.round(a + b) - Math.round(a); return `<p>Energy = ${v.P} W × ${d} s = ${+v.P * d} J = ${(+v.P * d / 1000).toFixed(1)} kJ</p><p>Latent heat = ${(+v.P * d / 1000).toFixed(1)} kJ ÷ ${v.m / 1000} kg = <strong>${(+v.P * d / +v.m).toFixed(0)} kJ/kg</strong></p>`; },
    slips: [[(f, v) => 334 * v.m / 1000, 'That is the energy for this mass. Divide by the mass in kilograms.']] },
  exact: () => 334,
  limits: 'All the heat from the heater goes into the ice and water. In a real beaker some heat escapes, and some comes in from the room. Steam and boiling water burn badly.',
  scene: (v, m) => {
    const T = m.T, lev = 200, w = 250; let s = art.bench + `<path d="M70 400h300v16H70z" fill="#8a9097"/>`, rn = i => { const q = Math.sin(i * 127.1 + 3) * 43758.5453; return q - Math.floor(q); };
    s += `<rect x="97" y="${390 - lev * m.melted}" width="${w - 4}" height="${lev * m.melted}" fill="#9ad4ee" fill-opacity=".85"/>`;
    const n = Math.ceil(20 * (1 - m.melted)); for (let i = 0; i < n; i++) { const z = 44, col = i % 5, row = Math.floor(i / 5); s += `<rect x="${102 + col * 48}" y="${(m.melted > .05 ? 390 - lev * m.melted + 8 - Math.min(row * 40, lev * m.melted) + row * 34 - 20 : 346 - row * 46)}" width="${z}" height="${z - 4}" rx="6" fill="#f2fbff" fill-opacity=".9" stroke="#a9d8ea" stroke-width="2" transform="rotate(${rn(i) * 16 - 8} ${124 + col * 48} ${330})"/>`; }
    if (T >= 100) for (let i = 0; i < 24; i++) s += `<circle cx="${108 + rn(i) * 224}" cy="${200 + rn(i + 50) * 170}" r="${4 + rn(i + 90) * 7}" fill="#fff" fill-opacity=".7"/>`;
    s += `<path d="M95 160v222q0 10 10 10h230q10 0 10-10V160" fill="none" stroke="#fff" stroke-width="5"/><path d="M140 130v226h160V130" fill="none" stroke="#ff8a4c" stroke-width="7"/><rect x="214" y="70" width="14" height="250" rx="7" fill="#fff" stroke="#9fb0b8"/><rect x="218" y="${290 - (T + 20) * 1.6}" width="6" height="${20 + (T + 20) * 1.6}" fill="#d8381f"/><circle cx="221" cy="312" r="10" fill="#d8381f"/>`;
    return s + art.screen(410, 70, 160, `${T.toFixed(0).replace('-', '−')} °C`, 'Thermometer') + art.screen(410, 180, 160, `${v.t} s`, 'Heater on for') + art.text(490, 310, m.melted <= 0 ? 'All ice' : m.melted < 1 ? `${Math.round(m.melted * 100)}% melted` : T < 100 ? 'All liquid' : 'Boiling', 20, 'middle');
  },
  quiz: pick => { const m = pick([.2, .5, 2]); return [
    [1, 'What happens to the temperature while pure ice melts?', 'It stays at 0 °C', ['It rises steadily', 'It falls slowly', 'It jumps to 100 °C'], 'The energy goes into breaking the arrangement of the particles.', { t: 100 }],
    [2, `How much energy melts ${m} kg of ice at 0 °C? (latent heat of fusion = 334 kJ/kg)`, `${334 * m} kJ`, [`${(334 / m).toFixed(0)} kJ`, `${334 * m * 2} kJ`, `${334 + m} kJ`], 'Energy = mass × specific latent heat.', {}],
    [2, 'Which part of the heating curve is steepest here: ice warming or water warming?', 'Ice warming, because ice has a lower specific heat capacity', ['Water warming, because water is hotter', 'Both are equally steep', 'Water warming, because water has more mass'], 'Ice needs about half as much energy as water for each degree.', { t: 20 }],
    [3, 'What happens to the particles when ice melts?', 'They leave fixed positions and can move past each other', ['They get bigger', 'They stop moving', 'They break into hydrogen and oxygen'], 'The particles stay the same. Only their arrangement and motion change.', { t: 180 }],
    [4, 'The boiling part takes much longer than the melting part for the same mass and heater. What does this tell you?', 'The latent heat of vaporisation is larger than that of fusion', ['Steam is hotter than water at 100 °C', 'The heater gets weaker', 'Water has a smaller mass than ice'], 'Particles must be pulled completely apart to form a gas.', { t: 480 }]
  ]; }
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
