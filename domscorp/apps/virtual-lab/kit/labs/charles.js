(function (Kit) {
const { round, slip, art } = Kit;
Kit.add({
  id: 'charles', name: "Charles's law", subject: 'Chemistry', year: 1, code: '1.1.1.CS3', from: 'Chemistry learner material, SHS 1, Activity 4.7; Physics learner material, SHS 1, Activity 3.11',
  finds: 'Warm a gas and find absolute zero.', wall: ['#8a4a1c', '#582d0f'],
  aim: 'Warm a thread of trapped air. How does its volume change, and where does the line lead?',
  steps: ['Set the temperature of the water bath.', 'Read the length of the trapped air.', 'Follow the line back to find absolute zero.'],
  words: [[/charles/, 8], [/absolute zero/, 7], [/volume.*temperature|temperature.*volume/, 5], [/\bgas(es)?\b/, 1.5], [/gas laws?/, 4], [/kelvin/, 3]],
  set: { T: { label: 'Water bath', min: 0, max: 100, step: 5, unit: ' °C', start: 20 }, L0: { label: 'Tube', of: { 60: 'Tube A, longer air column', 45: 'Tube B, shorter air column' }, start: '60' } }, hold: ['L0'],
  tip: 'The tube is narrow and even, so the length of the air column shows its volume. Wait for the bath, then read the bottom of the drop.',
  model: v => ({ L: +v.L0 * (v.T + 273) / 273 }),
  read: (v, m) => ({ T: v.T, L: round(m.L + slip(.5), 1) }),
  cols: [['T', 'Temperature, °C'], ['L', 'Air column, mm', 1]],
  x: { k: 'T', label: 'Temperature, °C', name: 'temperature', min: -300, max: 100, step: 100 }, y: { k: 'L', label: 'Air column, mm', max: 100, step: 20 },
  sweep: () => [0, 20, 40, 60, 80, 100].map(T => ({ T })),
  found: f => `The line is straight: length = ${f.m.toFixed(3)} × temperature + ${f.c.toFixed(1)}. It reaches zero far to the left, at a very low temperature.`,
  ask: { title: 'Find absolute zero', q: 'Follow your line back to where the air column would have <strong>no length</strong>. What temperature is that?', unit: '°C', tol: .03,
    right: f => -f.c / f.m, well: w => `Your line gives −${Math.abs(w).toFixed(0)} °C. The accepted value of absolute zero is −273 °C.`,
    work: f => `<p>Length = 0 when temperature = −(length at 0 °C) ÷ gradient</p><p>= −${f.c.toFixed(1)} ÷ ${f.m.toFixed(3)} = <strong>−${(f.c / f.m).toFixed(0)} °C</strong></p>`,
    slips: [[f => f.c / f.m, 'The size is right, but the temperature is below 0 °C, so it needs a minus sign.']] },
  exact: () => -273,
  limits: 'The model treats air as an ideal gas at constant pressure. Real air turns to liquid long before absolute zero. Water at 100 °C burns badly.',
  scene: (v, m) => {
    let s = art.bench, y = 370 - m.L * 3;
    s += `<rect x="150" y="70" width="210" height="330" rx="8" fill="#bfe3ee" fill-opacity=".5" stroke="#fff" stroke-width="4"/><path d="M130 402h250" stroke="#b9b2a8" stroke-width="8"/>` + (v.T > 30 ? `<path d="M255 414q-${10 + v.T * .1}-8 0-10q${10 + v.T * .1} 2 0 10" fill="#ffb03a"/>` : '');
    s += `<g transform="translate(192 70)">${art.rule(0, 0, 100, 3, true, 1, 14, true)}</g>`;
    s += `<rect x="238" y="60" width="16" height="312" rx="6" fill="#f3fbfd" stroke="#fff" stroke-width="3"/><rect x="241" y="${y}" width="10" height="${370 - y}" fill="#ffd9a8"/><rect x="241" y="${y - 18}" width="10" height="18" fill="#c2342b"/><path d="M256 ${y}h36" stroke="#fff" stroke-width="2" stroke-dasharray="4 3"/>`;
    s += `<rect x="312" y="40" width="14" height="330" rx="7" fill="#fff"/><rect x="316" y="${340 - v.T * 2.6}" width="6" height="${24 + v.T * 2.6}" fill="#d8381f"/><circle cx="319" cy="366" r="11" fill="#d8381f"/>`;
    return s + art.screen(410, 80, 150, `${v.T} °C`, 'Water bath') + art.screen(410, 200, 150, `${m.L.toFixed(1)} mm`, 'Trapped air') + art.text(410, 320, 'The red drop seals', 15) + art.text(410, 340, 'the air below it.', 15);
  },
  quiz: pick => {
    const a = pick([27, 47, 77]), V = pick([30, 60, 90]), b = 2 * (a + 273) - 273;
    return [
      [1, 'What is 27 °C in kelvin?', '300 K', ['246 K', '327 K', '270 K'], 'Add 273 to change degrees Celsius to kelvin.', { T: 25 }],
      [2, `A gas has a volume of ${V} cm³ at ${a} °C. It is heated to ${b} °C at the same pressure. What is its new volume?`, `${V * 2} cm³`, [`${(V * b / a).toFixed(0)} cm³`, `${V} cm³`, `${V * 3} cm³`], `Change to kelvin first: ${a + 273} K to ${b + 273} K. The kelvin temperature doubles, so the volume doubles.`, {}],
      [2, 'Why is a small drop of liquid placed above the air?', 'It seals the air in and can move freely', ['It heats the air evenly', 'It dissolves the air', 'It keeps the volume the same'], 'The drop can move, so the pressure stays the same while the volume changes.', {}],
      [3, 'Why does the volume rise when the temperature rises?', 'Faster particles push the drop out until the pressure is the same as before', ['The particles themselves get bigger', 'New particles form', 'The particles stick together'], 'Faster particles hit harder and more often. The gas spreads out until the pressures balance again.', { T: 100 }],
      [4, 'A student uses degrees Celsius and says the volume doubles from 20 °C to 40 °C. What is the real change?', 'About 7% bigger', ['Exactly 100% bigger', 'About 50% bigger', 'No change'], 'In kelvin the change is from 293 K to 313 K. 313 ÷ 293 = 1.07.', { T: 40 }]
    ];
  }
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
