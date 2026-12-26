(function (Kit) {
const { round, slip, art } = Kit;
Kit.add({
  id: 'boyle', name: "Boyle's law", subject: 'Chemistry', year: 1, code: '1.1.1.CS3', from: 'Chemistry learner material, SHS 1, Activity 4.7',
  finds: 'Squeeze a gas and measure its pressure.', wall: ['#2d5a7b', '#1c3b52'],
  aim: 'Squeeze a fixed amount of air in a sealed syringe. How does the pressure change with the volume?',
  steps: ['Set the volume of the trapped air.', 'Read the pressure gauge.', 'Take readings at several volumes and look at the graph.'],
  words: [[/boyle/, 8], [/pressure.*volume|volume.*pressure/, 6], [/syringe|squeez|compress/, 3], [/\bgas(es)?\b/, 1.5], [/gas laws?/, 4]],
  set: { V: { label: 'Volume of air', min: 15, max: 60, step: 1, unit: ' cm³', start: 40 }, T: { label: 'Temperature', of: { 20: '20 °C', 50: '50 °C', 80: '80 °C' }, start: '20' } }, hold: ['T'],
  tip: 'Move the plunger, then take a reading. Keep the temperature the same for one set.',
  model: v => ({ P: 4000 / v.V * (+v.T + 273) / 293 }),
  read: (v, m) => { const P = round(m.P + slip(1.5), 0); return { V: v.V, P, inv: round(1 / v.V, 4) }; },
  cols: [['V', 'Volume, cm³'], ['P', 'Pressure, kPa'], ['inv', '1/volume, cm⁻³', 4]],
  x: { k: 'inv', label: '1/volume, cm⁻³', name: 'volume', max: .07, step: .01, dp: 2 }, y: { k: 'P', label: 'Pressure, kPa', least: 200 },
  sweep: () => [60, 50, 40, 30, 24, 20, 17].map(V => ({ V })),
  found: f => `The points lie on a straight line that goes almost through zero, with a gradient of <strong>${f.m.toFixed(0)} kPa cm³</strong>. Pressure is proportional to 1/volume, so pressure × volume stays the same. This is Boyle's law.`,
  ask: { title: 'Use your graph', q: v => `The air is squeezed to <strong>10 cm³</strong> at ${v.T} °C. That is smaller than this syringe can go. What will the pressure be? Use the gradient of your graph.`, unit: 'kPa', tol: .04,
    right: f => f.m / 10 + f.c, well: () => 'You used a law to predict something you could not measure here.',
    work: f => `<p>1/volume = 1 ÷ 10 = 0.1 cm⁻³</p><p>Pressure = gradient × 1/volume = ${f.m.toFixed(0)} × 0.1 = <strong>${(f.m * .1).toFixed(0)} kPa</strong></p>`,
    slips: [[f => f.m * 10, 'You multiplied by the volume. Multiply the gradient by 1/volume instead.']] },
  exact: v => 400 * (+v.T + 273) / 293,
  limits: 'The model treats air as an ideal gas and assumes that no air leaks out. It also assumes that the air returns to the same temperature before each reading. Never seal and heat a real syringe.',
  scene: (v, m) => {
    const x = 90 + v.V * 4.6; let s = art.bench + '<path d="M60 416V300h24v116zM330 416V300h24v116z" fill="#b98a55"/>';
    s += `<rect x="90" y="210" width="${v.V * 4.6}" height="92" fill="#dff3fa" fill-opacity=".8"/>`;
    for (let i = 0; i < 46; i++) { const a = Math.sin(i * 127.1) * 43758.5453, b = Math.sin(i * 311.7) * 24634.6345; s += `<circle cx="${98 + (a - Math.floor(a)) * (v.V * 4.6 - 16)}" cy="${218 + (b - Math.floor(b)) * 76}" r="4" fill="#e2673c"/>`; }
    s += `<rect x="${x}" y="208" width="16" height="96" fill="#2c3338"/><rect x="${x + 16}" y="244" width="${430 - x}" height="24" fill="#dfe5e8"/><rect x="${446}" y="206" width="14" height="100" rx="5" fill="#dfe5e8"/><rect x="90" y="206" width="294" height="100" rx="6" fill="none" stroke="#fff" stroke-width="4"/>`;
    for (let k = 0; k <= 60; k += 5) s += `<path d="M${90 + k * 4.6} 306v${k % 10 ? 8 : 14}" stroke="#fff" stroke-width="2"/>${k % 10 || !k ? '' : art.text(90 + k * 4.6, 340, k, 15, 'middle')}`;
    return s + art.text(384, 364, 'cm³', 15, 'end') + `<path d="M90 256H62V170" fill="none" stroke="#c9ced1" stroke-width="8"/>` + art.dial(100, 100, 74, Math.min(1, m.P / 350), `${Math.round(m.P)}`, '') + art.text(190, 80, 'Pressure gauge', 17) + art.text(190, 104, 'kPa', 17) + art.screen(400, 56, 150, `${v.T} °C`, 'Temperature');
  },
  quiz: pick => {
    const V = pick([20, 24, 30]), k = pick([2, 3]), P = pick([100, 120, 150]);
    return [
      [1, "What must stay the same when you test Boyle's law?", 'The temperature and the amount of gas', ['The pressure and the volume', 'Only the pressure', 'Only the volume'], 'If the temperature or the amount of gas changed, you could not tell what caused the pressure to change.', {}],
      [2, `A gas has a volume of ${V * k} cm³ at ${P} kPa. It is squeezed to ${V} cm³ at the same temperature. What is the new pressure?`, `${P * k} kPa`, [`${(P / k).toFixed(0)} kPa`, `${P + V} kPa`, `${P * k * 2} kPa`], `The volume is ${k} times smaller, so the pressure is ${k} times bigger.`, { V }],
      [2, 'Why does the pressure rise when a gas is squeezed?', 'The particles hit the walls more often', ['The particles get bigger', 'The particles get heavier', 'The particles move much faster'], 'The temperature is the same, so the speed is the same. There is less space, so there are more hits each second on each part of the wall.', { V: 15 }],
      [3, 'Which graph gives a straight line through zero?', 'Pressure against 1/volume', ['Pressure against volume', 'Pressure × volume against 1/pressure', 'Volume against pressure'], 'Pressure is proportional to 1/volume. Pressure against volume gives a curve.', {}],
      [4, 'A student forgets that a rubber tube holds 5 cm³ of extra air. How do pressure × volume values change as the air is squeezed?', 'They get smaller', ['They stay the same', 'They get bigger', 'They become zero'], 'The true volume is 5 cm³ more than the reading. The missing 5 cm³ matters more when the volume is small, so pressure × reading falls.', { V: 15 }]
    ];
  }
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
