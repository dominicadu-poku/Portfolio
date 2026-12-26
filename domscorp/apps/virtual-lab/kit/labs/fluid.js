(function (Kit) {
const { round, slip, art } = Kit;
const RHO = { water: ['Water', 1000, '#7fc9e8'], brine: ['Salt water', 1150, '#74d1c0'], oil: ['Cooking oil', 920, '#f0cf6a'], spirit: ['Methylated spirit', 800, '#b9a6ea'] };
Kit.add({
  id: 'fluid', name: 'Pressure in a liquid', subject: 'Physics', year: 1, code: '1.1.4.CS2', from: 'Physics learner material, SHS 1, Activities 2.15 and 2.17',
  finds: 'Go deeper and see the pressure grow.', wall: ['#14506e', '#0b3145'],
  aim: 'Lower a pressure sensor into a tall tank. What decides the pressure?',
  steps: ['Choose a liquid and set the depth.', 'Read the pressure sensor.', 'Use the graph to find the density.'],
  words: [[/pressure.*(depth|deep|liquid|water|fluid)|(depth|deep|liquid|water|fluid).*pressure/, 8], [/\bdam\b|diver|manometer/, 5], [/pressure/, 2]],
  set: { q: { label: 'Liquid', of: Object.fromEntries(Object.entries(RHO).map(([k, l]) => [k, l[0]])), start: 'water' }, h: { label: 'Depth', min: 0, max: 100, step: 5, unit: ' cm', start: 40 }, side: { label: 'Sensor faces', of: { down: 'Down', left: 'Sideways', up: 'Up' }, start: 'down' } }, hold: ['q'],
  tip: 'The sensor shows the pressure due to the liquid only. Turn the sensor at one depth. Does the pressure change?',
  model: v => ({ p: RHO[v.q][1] * 9.8 * v.h / 100 / 1000 }), read: (v, m) => ({ h: v.h / 100, p: Math.max(0, round(m.p + (v.h ? slip(.06) : 0), 2)), side: { down: 'Down', left: 'Sideways', up: 'Up' }[v.side] }),
  cols: [['h', 'Depth, m', 2], ['side', 'Faces'], ['p', 'Pressure, kPa', 2]],
  x: { k: 'h', label: 'Depth, m', name: 'depth', max: 1, step: .2, dp: 1 }, y: { k: 'p', label: 'Pressure, kPa', max: 12, step: 2 },
  sweep: () => [0, 20, 40, 60, 80, 100].map(h => ({ h })),
  found: f => `Gradient = <strong>${f.m.toFixed(2)} kPa/m</strong>. Pressure is proportional to depth, and it is the same in every direction.`,
  ask: { title: 'Find the density', q: 'Pressure = density × g × depth, with g = 9.8 m/s². Use the gradient to find the density of the liquid.', unit: 'kg/m³', tol: .02,
    right: f => f.m * 1000 / 9.8, well: (w, v) => `The accepted value is about ${RHO[v.q][1]} kg/m³.`, work: f => `<p>Gradient = ${f.m.toFixed(2)} kPa/m = ${(f.m * 1000).toFixed(0)} Pa/m</p><p>Density = ${(f.m * 1000).toFixed(0)} ÷ 9.8 = <strong>${(f.m * 1000 / 9.8).toFixed(0)} kg/m³</strong></p>`,
    slips: [[f => f.m / 9.8, 'Change kilopascals to pascals first. Multiply by 1000.'], [f => f.m * 1000, 'Now divide by g, 9.8 m/s².']] },
  exact: v => RHO[v.q][1],
  limits: 'The sensor is set to zero in air, so it leaves out the pressure of the atmosphere, which is about 101 kPa.',
  scene: (v, m) => {
    const y = 90 + v.h * 2.9, c = RHO[v.q][2], turn = { down: 0, left: 90, up: 180 }[v.side]; let s = art.bench + `<path d="M130 90h210v316H130z" fill="${c}"/><path d="M130 250h210v156H130z" fill="#00263a" fill-opacity=".22"/>`;
    s += `<path d="M126 50v350q0 8 8 8h202q8 0 8-8V50" fill="none" stroke="#fff" stroke-width="5"/><g transform="translate(84 90)">${art.rule(0, 0, 50, 5.8, true, 2)}</g><path d="M236 ${y - 14}V30H440V80" fill="none" stroke="#1d2529" stroke-width="5"/><g transform="rotate(${turn} 236 ${y})"><path d="M216 ${y - 14}h40v14h-40z" fill="#f2f4f4"/><path d="M212 ${y}h48v6h-48z" fill="#ff7a4c"/></g>`;
    for (let i = -1; i < 2; i++) { const L = 8 + m.p * 3; if (v.h) s += `<g transform="rotate(${turn} 236 ${y})"><path d="M${236 + i * 18} ${y + 12 + L}V${y + 16}" stroke="#fff" stroke-width="3"/><path d="M${231 + i * 18} ${y + 18}l5-9 5 9z" fill="#fff"/></g>`; }
    return s + art.screen(380, 80, 180, `${m.p.toFixed(2)} kPa`, 'Pressure sensor') + art.text(400, 220, `Depth ${v.h} cm`, 20) + art.text(400, 246, RHO[v.q][0], 16);
  },
  quiz: pick => { const h = pick([5, 10, 20]); return [
    [1, 'What does the pressure in a liquid at rest depend on?', 'Depth, density and g', ['Only the shape of the container', 'Only the width of the container', 'The colour and depth of the liquid'], 'Pressure = density × g × depth. The shape does not matter.', {}],
    [2, `What is the pressure due to water at a depth of ${h} m? (density 1000 kg/m³, g = 9.8 m/s²)`, `${h * 9.8} kPa`, [`${h * 98} kPa`, `${h * .98} kPa`, `${h} kPa`], `1000 × 9.8 × ${h} = ${h * 9800} Pa.`, { q: 'water' }],
    [2, 'Three equal holes are made in a bottle of water, one above another. From which one does water come out fastest?', 'The lowest hole', ['The highest hole', 'The middle hole', 'All at the same speed'], 'The pressure is greatest at the bottom.', { h: 100 }],
    [3, 'Why are dams built thicker at the bottom?', 'The water pressure is greater there', ['The water is colder there', 'The water is much denser there', 'The air pressure is greater there'], 'Pressure grows with depth, so the lower wall is pushed harder.', { h: 100 }],
    [4, 'A sensor reads the same pressure at 23 cm in oil and at 21.2 cm in water. What does this show?', 'The oil is less dense than water', ['The oil is denser than water', 'Both liquids have the same density', 'Pressure does not depend on depth'], 'The less dense liquid needs a greater depth to give the same pressure.', { q: 'oil' }]
  ]; }
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
