(function (Kit) {
const { round, slip, art } = Kit;
const SB = { naph: ['Naphthalene', 80, '#dfe9ee', 1.7, 9], stear: ['Stearic acid', 69, '#f2e9c9', 2.1, 8], hypo: ['Sodium thiosulfate crystals', 48, '#d9eef2', 2.4, 8] };
/* Newton cooling to 27 degrees from 95, with a flat part while the liquid freezes. */
const at = v => { const [, F, , k, f] = SB[v.s], c = k / 20, t1 = Math.log(68 / (F - 27)) / c; return v.t < t1 ? [27 + 68 * Math.exp(-c * v.t), 0] : v.t < t1 + f ? [F, (v.t - t1) / f] : [27 + (F - 27) * Math.exp(-c * (v.t - t1 - f)), 1]; };
Kit.add({
  id: 'cooling', name: 'Watch a liquid freeze', subject: 'Physics', year: 1, code: '1.1.2.CS1', from: 'Physics learner material, SHS 1, states of matter (the activity is our own)',
  finds: 'Plot a cooling curve and read a melting point from it.', wall: ['#2f5566', '#1a333f'],
  aim: 'Let a hot liquid cool in air. Why does its temperature stop falling for a while?',
  steps: ['Choose a substance.', 'Read the thermometer every few minutes.', 'Find the flat part of the graph.'],
  words: [[/cooling curve/, 10], [/freez(e|ing)|solidif/, 8], [/melting point/, 8], [/naphthalene|stearic|thiosul/, 8], [/latent heat of fusion/, 5]],
  set: { s: { label: 'Substance', of: Object.fromEntries(Object.entries(SB).map(([k, x]) => [k, x[0]])), start: 'naph' }, t: { label: 'Time', min: 0, max: 30, step: 1, unit: ' min', start: 0 } }, hold: ['s'], curve: true, need: 9, button: 'Read the thermometer',
  tip: 'Take many readings. The room is at 27 °C.',
  model: v => { const [T, z] = at(v); return { T, z }; }, read: (v, m) => ({ t: v.t, T: round(m.T + slip(m.z > 0 && m.z < 1 ? .2 : .4), 1), w: m.z === 0 ? 'Liquid' : m.z === 1 ? 'Solid' : 'Both' }), cols: [['t', 'Time, min'], ['T', 'Temperature, °C', 1], ['w', 'State']],
  x: { k: 't', label: 'Time, min', name: 'time', max: 32, step: 4 }, y: { k: 'T', label: 'Temperature, °C', max: 100, step: 20 }, sweep: () => Array.from({ length: 16 }, (_, i) => ({ t: i * 2 })),
  found: () => 'The temperature stays <strong>steady</strong> while the liquid turns solid, because it gives out latent heat.',
  ask: { title: 'Read the melting point', q: 'Use the flat part of the graph. What is the melting point of <strong>your substance</strong>?', unit: '°C', tol: .015, right: (f, v) => SB[v.s][1], well: () => 'A pure substance has one sharp melting point. Freezing happens at the same temperature.', work: (f, v) => `<p>The graph is flat at <strong>${SB[v.s][1]} °C</strong>. There the substance changes state and its temperature does not change.</p>` },
  exact: v => SB[v.s][1],
  limits: 'The liquid freezes exactly at its melting point. Real liquids often cool a little below it first and then jump back. Impure samples freeze over a range.',
  scene: (v, m) => {
    const [n, , c] = SB[v.s], h = (m.T - 20) * 2.6; return art.bench + '<path d="M80 416V60M60 412h120M80 110h90" stroke="#8a9097" stroke-width="9" fill="none"/>' + art.tube(170, 120, 270, .5, c, 90) + (m.z ? `<path d="M172 ${390 - 128 * m.z}h86V345a43 43 0 0 1-86 0z" fill="#fff" fill-opacity=".9"/>${Array.from({ length: Math.round(12 * m.z) }, (_, i) => `<path d="M${180 + (i * 29) % 68} ${380 - (i * 17) % (120 * m.z)}l8-8 6 9z" fill="#b9c9d1"/>`).join('')}` : '') + `<path d="M215 60v270" stroke="#fff" stroke-width="12" stroke-linecap="round"/><path d="M215 330v${-h}" stroke="#d8322a" stroke-width="6"/><circle cx="215" cy="334" r="10" fill="#d8322a"/>` + art.screen(350, 90, 180, m.T.toFixed(1) + ' °C', 'Thermometer') + art.text(350, 210, n, 20) + art.text(350, 240, `${v.t} minutes`, 18) + art.text(350, 280, m.z === 0 ? 'All liquid' : m.z === 1 ? 'All solid' : `${Math.round(100 * m.z)}% solid`, 20);
  },
  quiz: () => [
    [1, 'What is the change from liquid to solid called?', 'Freezing', ['Melting', 'Condensing', 'Boiling'], 'It is the reverse of melting.', {}],
    [2, 'Why is part of a cooling curve flat?', 'The heat lost is replaced by latent heat', ['The liquid stops losing heat', 'The thermometer is stuck', 'The room gets hotter'], 'Bonds form as the solid grows, and this gives out energy.', { t: 8 }],
    [2, 'A pure substance melts at 69 °C. At what temperature does it freeze?', '69 °C', ['0 °C', '59 °C', '100 °C'], 'Both changes happen at the same temperature.', { s: 'stear' }],
    [3, 'How does adding an impurity to ice change its melting point?', 'It lowers it', ['It raises it', 'It has no effect', 'It makes it 100 °C'], 'Salt on ice makes it melt below 0 °C.', {}],
    [4, 'The liquid loses 40 W while 0.05 kg of it freezes in 200 s. What is its latent heat of fusion?', '160 kJ/kg', ['400 kJ/kg', '8 kJ/kg', '16 kJ/kg'], '40 × 200 ÷ 0.05 = 160 000 J/kg', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
