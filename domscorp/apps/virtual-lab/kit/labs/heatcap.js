(function (Kit) {
const { round, slip, art } = Kit;
const MT = { al: ['Aluminium', 900, '#c3ccd2'], cu: ['Copper', 385, '#c8743a'], fe: ['Iron', 450, '#7d878d'], brass: ['Brass', 380, '#d5b45a'] };
Kit.add({
  id: 'heatcap', name: 'Specific heat capacity', subject: 'Physics', year: 2, code: '2.2.1.CS1', from: 'Physics learner material, SHS 2, Activity 2.4',
  finds: 'Heat a metal block and find its specific heat capacity.', wall: ['#8a2f2f', '#541b1b'],
  aim: 'Heat 1 kg blocks of different metals. How much energy does each need to get 1 °C hotter?',
  steps: ['Choose a metal block.', 'Set the heating time and read the thermometer.', 'Plot energy against temperature rise.'],
  words: [[/specific heat/, 10], [/heat capacity/, 9], [/joulemeter|heat energy|energy.*(heat|warm)/, 5], [/calorimet/, 5], [/heats? up (faster|slower|quick)/, 6]],
  set: { x: { label: 'Block, 1 kg', of: Object.fromEntries(Object.entries(MT).map(([k, m]) => [k, m[0]])), start: 'al' }, t: { label: 'Heating time', min: 60, max: 600, step: 30, unit: ' s', start: 300 } }, hold: ['x'], button: 'Heat the block', time: 1000,
  tip: 'The heater gives 50 J every second. The block starts at 25 °C and is wrapped in foam.',
  model: v => ({ E: 50 * v.t, d: 50 * v.t / MT[v.x][1] }), read: (v, m) => { const T = round(25 + m.d + slip(.3), 1); return { t: v.t, E: m.E / 1000, T, d: round(T - 25, 1) }; }, cols: [['t', 'Time, s'], ['E', 'Energy, kJ', 1], ['T', 'Temperature, °C', 1], ['d', 'Rise, °C', 1]],
  x: { k: 'd', label: 'Temperature rise, °C', name: 'heating time', least: 10 }, y: { k: 'E', label: 'Energy, kJ', max: 32, step: 4 },
  sweep: () => [60, 150, 240, 330, 420, 510, 600].map(t => ({ t })),
  found: f => `Gradient = <strong>${f.m.toFixed(3)} kJ/°C</strong>. This is the energy that makes the 1 kg block 1 °C hotter.`,
  ask: { title: 'Find the specific heat capacity', q: 'Energy = mass × specific heat capacity × temperature rise. The mass is 1 kg. Give your answer in <strong>J/(kg °C)</strong>.', unit: 'J/(kg °C)', tol: .03, right: f => f.m * 1000, well: (w, v) => `The accepted value for ${MT[v.x][0].toLowerCase()} is about ${MT[v.x][1]} J/(kg °C).`, work: f => `<p>Gradient = ${f.m.toFixed(3)} kJ/°C = ${(f.m * 1000).toFixed(0)} J/°C</p><p>Divide by 1 kg: <strong>${(f.m * 1000).toFixed(0)} J/(kg °C)</strong></p>`, slips: [[f => f.m, 'Change kilojoules to joules.']] },
  exact: v => MT[v.x][1],
  limits: 'The model has no heat loss. In a real test some heat escapes, so the measured value comes out too high. The heater is hot, so do not touch it.',
  scene: (v, m, u, last) => {
    const T = 25 + m.d * (last ? 1 : u), g = (T - 25) / 80; let s = art.bench + `<rect x="100" y="180" width="230" height="220" rx="16" fill="#efe6cf"/><rect x="130" y="196" width="170" height="190" rx="4" fill="${MT[v.x][2]}"/><rect x="130" y="196" width="170" height="190" rx="4" fill="#ff4a1c" fill-opacity="${Math.min(.5, g * .5)}"/>`;
    s += `<rect x="164" y="130" width="22" height="220" rx="4" fill="#1d2529"/><rect x="168" y="200" width="14" height="146" fill="#ff8a3c"/><path d="M175 130V70H420V110" fill="none" stroke="#1d2529" stroke-width="5"/><rect x="250" y="90" width="14" height="250" rx="7" fill="#fff"/><rect x="254" y="${330 - T * 1.9}" width="6" height="${T * 1.9}" fill="#d8381f"/><circle cx="257" cy="334" r="9" fill="#d8381f"/>`;
    return s + art.screen(380, 110, 180, (50 * v.t * (last ? 1 : u) / 1000).toFixed(1) + ' kJ', 'Joulemeter') + art.screen(380, 230, 180, T.toFixed(1) + ' °C', 'Thermometer') + art.text(215, 376, MT[v.x][0] + ', 1 kg', 16, 'middle', '#1d2529', 800);
  },
  quiz: pick => { const m = pick([2, 3, 5]), d = pick([10, 20]); return [
    [1, 'What does specific heat capacity mean?', 'The energy that heats 1 kg by 1 °C', ['The energy that melts 1 kg', 'The hottest temperature of a material', 'The energy in 1 kg of fuel'], 'Its unit is J/(kg °C).', {}],
    [2, `How much energy heats ${m} kg of water by ${d} °C? (c = 4200 J/(kg °C))`, `${m * d * 4.2} kJ`, [`${m * d * 42} kJ`, `${(4.2 * d / m).toFixed(1)} kJ`, `${m * d} kJ`], 'Energy = m × c × temperature rise.', {}],
    [2, 'Equal masses of aluminium and copper get the same energy. Which gets hotter?', 'Copper', ['Aluminium', 'Both the same', 'Neither gets hotter'], 'Copper has the smaller specific heat capacity.', { x: 'cu' }],
    [3, 'Why is water used to cool car engines?', 'It takes in a lot of energy for a small temperature rise', ['It boils at a low temperature', 'It is a metal', 'It gives out energy when heated'], 'Water has a high specific heat capacity.', {}],
    [4, 'The foam around the block is taken away. How does the measured value change?', 'It is too high, because some energy escapes', ['It is too low, because some energy escapes', 'It does not change', 'It becomes zero'], 'More energy is supplied for each degree of rise.', {}]
  ]; }
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
