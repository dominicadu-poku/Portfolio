(function (Kit) {
const { round, slip, art } = Kit;
const IC = (V, B) => B * .1 * (1 - Math.exp(-V / .15)) * (1 + V / 60); // mA, base current in microamps, gain 100
Kit.add({
  id: 'collector', name: 'Transistor output curves', subject: 'Physics', year: 1, code: '1.3.3.CS3', from: 'Physics learner material, SHS 1, Activity 7.22',
  finds: 'Hold the base current steady and change the collector voltage.', wall: ['#274a4a', '#152c2c'],
  aim: 'Keep the base current the same and raise the collector voltage. When does the collector current stop growing?',
  steps: ['Set the base current.', 'Raise the collector voltage from zero.', 'Repeat with another base current.'],
  words: [[/output (characteristic|curve)/, 14], [/collector (current|voltage)/, 8], [/saturation|active region|cut.?off/, 7], [/current gain|\bbeta\b/, 6]],
  set: { B: { label: 'Base current', of: { 20: '20 µA', 40: '40 µA', 60: '60 µA', 80: '80 µA' }, start: '40' }, V: { label: 'Collector voltage', min: 0, max: 10, step: .1, unit: ' V', dp: 1, start: 5 } }, hold: ['B'], curve: true, need: 7,
  tip: 'Take several readings below 1 V, where the change is fast.',
  model: v => ({ I: IC(v.V, +v.B) }), read: (v, m) => ({ B: +v.B, V: v.V, I: Math.max(0, round(m.I + (v.V ? slip(.04) : 0), 2)), w: v.V < .5 ? 'Saturated' : 'Active' }), cols: [['B', 'Base, µA'], ['V', 'Collector voltage, V', 1], ['I', 'Collector current, mA', 2], ['w', 'Region']],
  x: { k: 'V', label: 'Collector voltage, V', name: 'collector voltage', max: 11, step: 2 }, y: { k: 'I', label: 'Collector current, mA', max: 10, step: 2 }, sweep: () => [0, .1, .2, .3, .5, 1, 2, 4, 6, 8, 10].map(V => ({ V })),
  found: (f, v) => `Above about 0.5 V the current is nearly flat, close to <strong>100 × ${v.B} µA = ${(v.B / 10).toFixed(0)} mA</strong>.`,
  ask: { title: 'Find the collector voltage in a circuit', q: v => `The transistor has this base current and a gain of 100. A <strong>1.0 kΩ</strong> resistor joins the collector to a <strong>9.0 V</strong> supply. What is the collector voltage?`, unit: 'V', tol: .02, right: (f, v) => 9 - v.B / 10, well: () => 'When the base current rises, the collector voltage falls. That is how the transistor amplifies.', work: (f, v) => `<p>Collector current = 100 × ${v.B} µA = ${(v.B / 10).toFixed(1)} mA</p><p>Voltage across 1.0 kΩ = ${(v.B / 10).toFixed(1)} V</p><p>Collector voltage = 9.0 − ${(v.B / 10).toFixed(1)} = <strong>${(9 - v.B / 10).toFixed(1)} V</strong></p>` },
  exact: v => 9 - v.B / 10,
  limits: 'The gain is exactly 100. Two real transistors of the same type can have gains of 100 and 300, and the gain changes with temperature.',
  scene: (v, m, u, last) => art.bench + '<path d="M80 330V220H230M300 170V90H500V330H80M300 270v60" fill="none" stroke="#1d2529" stroke-width="6"/><circle cx="278" cy="220" r="66" fill="#fbf8ef" fill-opacity=".15" stroke="#fff" stroke-width="4"/><path d="M250 180v80" stroke="#fff" stroke-width="9"/><path d="M230 220h20M250 205l50-35M250 235l50 35" stroke="#fff" stroke-width="5"/><path d="M296 267l-20-4 11-14z" fill="#fff"/>' + `<rect x="50" y="256" width="60" height="46" rx="6" fill="#e0b14a"/><rect x="470" y="190" width="60" height="50" rx="6" fill="#e0b14a"/>` + art.text(500, 221, v.V.toFixed(1) + ' V', 17, 'middle', '#1d2529', 800) + art.screen(90, 130, 110, v.B + ' µA', 'Base current') + art.screen(340, 65, 140, (last ? last.I : m.I).toFixed(2) + ' mA', '') + art.text(410, 52, 'Collector current', 15, 'middle') + art.text(312, 190, 'C', 17) + art.text(312, 262, 'E', 17) + art.text(236, 206, 'B', 17, 'end') + art.text(300, 390, v.V < .5 ? 'Saturated: more voltage gives much more current' : 'Active: the base current decides', 18, 'middle'),
  quiz: () => [
    [1, 'Which current controls a transistor?', 'The base current', ['The collector current', 'The mains current', 'The leakage current'], 'A small base current controls a much larger one.', {}],
    [2, 'In the active region, what sets the collector current?', 'The base current', ['The collector voltage', 'The length of the wires', 'The supply frequency'], 'The curves are almost flat there.', { V: 6 }],
    [2, 'In which region does a transistor amplify signals well?', 'Active region', ['Cut-off', 'Saturation', 'Breakdown'], 'Output follows input closely there.', { V: 5 }],
    [3, 'A gain of 150 and a base current of 30 µA give what collector current?', '4.5 mA', ['5.0 mA', '0.2 mA', '45 mA'], '150 × 30 µA', {}],
    [4, 'The supply is 12 V, the load is 2 kΩ and the collector current is 4 mA. What is the collector voltage?', '4 V', ['8 V', '12 V', '6 V'], '12 − 0.004 × 2000', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
