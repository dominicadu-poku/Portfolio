(function (Kit) {
const { round, slip, art } = Kit;
Kit.add({
  id: 'abszero', name: 'Pressure and absolute zero', subject: 'Physics', year: 1, code: '1.2.1.CS1', from: 'Physics learner material, SHS 1, Activity 3.11',
  finds: 'Cool a sealed gas and predict where its pressure ends.', wall: ['#35407f', '#1f2752'],
  aim: 'Heat and cool air in a sealed flask. At what temperature would its pressure be zero?',
  steps: ['Set the temperature of the bath.', 'Read the pressure gauge.', 'Follow the line back to zero pressure.'],
  words: [[/absolute zero/, 8], [/pressure.*temperature|temperature.*pressure/, 7], [/kelvin/, 5], [/pressure law|gay-?lussac/, 8], [/coldest|lowest (possible )?temperature/, 6]],
  set: { T: { label: 'Bath temperature', min: 0, max: 100, step: 5, unit: ' °C', start: 25 }, P0: { label: 'Air in the flask', of: { 100: 'Normal amount', 75: 'Some air pumped out' }, start: '100' } }, hold: ['P0'],
  tip: 'The flask is sealed, so the volume and the amount of air stay the same.',
  model: v => ({ P: +v.P0 * (v.T + 273) / 273 }), read: (v, m) => ({ T: v.T, P: round(m.P + slip(.6), 1) }),
  cols: [['T', 'Temperature, °C'], ['P', 'Pressure, kPa', 1]],
  x: { k: 'T', label: 'Temperature, °C', name: 'temperature', min: -300, max: 100, step: 100 }, y: { k: 'P', label: 'Pressure, kPa', max: 150, step: 25 },
  sweep: () => [0, 20, 40, 60, 80, 100].map(T => ({ T })),
  found: f => `Gradient = <strong>${f.m.toFixed(3)} kPa/°C</strong>. The pressure at 0 °C is ${f.c.toFixed(1)} kPa.`,
  ask: { title: 'Find absolute zero', q: 'At what temperature would the pressure be <strong>zero</strong>? Follow your line back.', unit: '°C', tol: .03, right: f => -f.c / f.m, well: w => `Your line gives −${Math.abs(w).toFixed(0)} °C. The accepted value is −273 °C, which is 0 K.`,
    work: f => `<p>Pressure = 0 when temperature = −(pressure at 0 °C) ÷ gradient</p><p>= −${f.c.toFixed(1)} ÷ ${f.m.toFixed(3)} = <strong>−${(f.c / f.m).toFixed(0)} °C</strong></p>`, slips: [[f => f.c / f.m, 'The size is right, but it is below 0 °C, so it needs a minus sign.']] },
  exact: () => -273,
  limits: 'The model treats air as an ideal gas. Real air becomes liquid near −190 °C. Never heat a sealed flask without a teacher, because it can burst.',
  scene: (v, m) => {
    const rn = i => { const q = Math.sin(i * 91.7 + 5) * 43758.5453; return q - Math.floor(q); }; let s = art.bench + `<path d="M60 400h300v16H60z" fill="#8a9097"/><path d="M80 200h260v198H80z" fill="#9fd3e6" fill-opacity=".55"/><path d="M80 150v248h260V150" fill="none" stroke="#fff" stroke-width="5"/>`;
    s += `<circle cx="210" cy="300" r="78" fill="#fff" fill-opacity=".85" stroke="#dfe9ec" stroke-width="4"/><path d="M196 226V150h28v76" fill="#fff" fill-opacity=".85" stroke="#dfe9ec" stroke-width="4"/><rect x="192" y="140" width="36" height="22" fill="#a5672f"/><path d="M210 142V90H400" fill="none" stroke="#c9ced1" stroke-width="7"/>`;
    for (let i = 0; i < 26; i++) { const a = rn(i) * 6.28, r = Math.sqrt(rn(i + 40)) * 66, x = 210 + r * Math.cos(a), y = 300 + r * Math.sin(a), l = 6 + (v.T + 273) * .035, b = rn(i + 80) * 6.28; s += `<path d="M${x} ${y}l${-l * Math.cos(b)} ${-l * Math.sin(b)}" stroke="#e2673c" stroke-opacity=".5" stroke-width="3"/><circle cx="${x}" cy="${y}" r="4" fill="#e2673c"/>`; }
    s += `<rect x="306" y="120" width="12" height="230" rx="6" fill="#fff"/><rect x="309" y="${330 - v.T * 1.8}" width="6" height="${12 + v.T * 1.8}" fill="#d8381f"/><circle cx="312" cy="346" r="9" fill="#d8381f"/>`;
    return s + art.dial(470, 110, 80, m.P / 160, m.P.toFixed(0), 'Pressure, kPa') + art.screen(400, 270, 140, `${v.T} °C`, 'Water bath');
  },
  quiz: pick => { const T = pick([27, 127, 227]); return [
    [1, 'What is absolute zero on the Celsius scale?', '−273 °C', ['0 °C', '−100 °C', '−373 °C'], 'It is 0 K, the lowest possible temperature.', {}],
    [2, `What is ${T} °C in kelvin?`, `${T + 273} K`, [`${273 - T} K`, `${T - 273} K`, `${T + 100} K`], 'Add 273.', {}],
    [2, 'A sealed gas at 300 K has a pressure of 100 kPa. It is heated to 450 K. What is the new pressure?', '150 kPa', ['250 kPa', '67 kPa', '100 kPa'], 'Pressure is proportional to the kelvin temperature. 450 ÷ 300 = 1.5.', {}],
    [3, 'Why does the pressure of a sealed gas rise when it is heated?', 'The particles hit the walls harder and more often', ['More particles form', 'The flask gets smaller', 'The particles get heavier'], 'Hotter particles move faster.', { T: 100 }],
    [4, 'Some air is pumped out and the test is repeated. How does the new line compare?', 'It is less steep but meets zero pressure at the same temperature', ['It is steeper and meets zero at a higher temperature', 'It is the same line', 'It is less steep and meets zero at 0 °C'], 'Fewer particles give less pressure at every temperature, but absolute zero is the same for every gas sample.', { P0: '75' }]
  ]; }
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
