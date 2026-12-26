(function (Kit) {
const { round, slip, art } = Kit;
const R = T => 10 * Math.exp(3950 * (1 / (T + 273) - 1 / 298));
Kit.add({
  id: 'thermistor', name: 'Thermistor', subject: 'Physics', year: 1, code: '1.3.3.CS2', from: 'Physics learner material, SHS 1, Activity 7.12',
  finds: 'Warm a thermistor and watch its resistance fall.', wall: ['#8a3324', '#551e14'],
  aim: 'Put a thermistor in a water bath. How does its resistance change with temperature?',
  steps: ['Set the temperature of the water.', 'Read the ohmmeter.', 'Use the curve to design a temperature sensor.'],
  words: [[/thermistor/, 10], [/temperature sensor|sense.*temperature/, 8], [/transducer/, 6], [/resistance.*temperature|temperature.*resistance/, 6], [/fire alarm|\bsensors?\b/, 4]],
  set: { T: { label: 'Water temperature', min: 0, max: 100, step: 5, unit: ' °C', start: 25 } }, curve: true, need: 5,
  tip: 'The thermistor is sealed so that the water does not touch its wires.',
  model: v => ({ R: R(v.T) }), read: (v, m) => ({ T: v.T, R: round(m.R * (1 + slip(.02)), 2) }), cols: [['T', 'Temperature, °C'], ['R', 'Resistance, kΩ', 2]],
  x: { k: 'T', label: 'Temperature, °C', name: 'temperature', max: 100, step: 20 }, y: { k: 'R', label: 'Resistance, kΩ', max: 40, step: 10 },
  sweep: () => [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map(T => ({ T })),
  found: () => 'The resistance <strong>falls</strong> as the temperature rises, quickly at first and then more slowly. The graph is a curve, so the thermistor does not follow a straight-line rule.',
  ask: { title: 'Use it as a sensor', q: 'The thermistor is in series with a <strong>10 kΩ</strong> resistor across a 6 V supply. At 50 °C its resistance is about 3.6 kΩ. What is the voltage across the <strong>10 kΩ resistor</strong>?', unit: 'V', tol: .02, right: () => 60 / 13.6, well: () => 'This voltage rises as the water gets hotter, so it can switch on an alarm.', work: () => '<p>Total resistance = 10 + 3.6 = 13.6 kΩ</p><p>Voltage = 6 × 10 ÷ 13.6 = <strong>4.41 V</strong></p>', slips: [[() => 21.6 / 13.6, 'That is the voltage across the thermistor. The larger resistance takes the larger share.'], [() => 3, 'The two resistances are equal only at 25 °C.']] },
  exact: () => 60 / 13.6,
  limits: 'This thermistor has 10 kΩ at 25 °C. Other thermistors have other values, so calibrate each one before you use it. Hot water can scald.',
  scene: (v, m) => art.bench + `<path d="M90 190h220v206H90z" fill="${v.T > 60 ? '#e6a58f' : v.T > 30 ? '#cfc3b8' : '#a9d5e6'}"/><path d="M86 150v236q0 14 14 14h200q14 0 14-14V150" fill="none" stroke="#fff" stroke-width="5"/><path d="M160 300V90H440V150M176 300V108H424V150" fill="none" stroke="#1d2529" stroke-width="4"/><rect x="152" y="290" width="32" height="44" rx="14" fill="#2f7f4a"/><rect x="250" y="90" width="14" height="250" rx="7" fill="#fff"/><rect x="254" y="${320 - v.T * 1.9}" width="6" height="${14 + v.T * 1.9}" fill="#d8381f"/><circle cx="257" cy="342" r="10" fill="#d8381f"/>` + art.screen(350, 150, 180, m.R.toFixed(2) + ' kΩ', 'Ohmmeter') + art.screen(350, 270, 180, v.T + ' °C', 'Water bath') + art.text(200, 366, 'Thermistor', 15, 'middle', '#1d2529', 800),
  quiz: () => [
    [1, 'What happens to the resistance of this thermistor when it gets hotter?', 'It falls', ['It rises', 'It stays the same', 'It becomes negative'], 'Heat frees more charge carriers in the semiconductor.', { T: 80 }],
    [2, 'What is a transducer?', 'A device that changes one form of signal or energy into another', ['A device that stores charge', 'A device that only measures current', 'A type of battery'], 'A microphone, a loudspeaker and a thermistor sensor are all transducers.', {}],
    [2, 'A thermistor is in series with a fixed resistor. It gets hotter. What happens to the voltage across the fixed resistor?', 'It rises', ['It falls', 'It stays the same', 'It becomes zero'], 'The thermistor takes a smaller share of the supply voltage.', { T: 90 }],
    [3, 'In which range is this thermistor most sensitive?', '0 °C to 20 °C', ['80 °C to 100 °C', '60 °C to 80 °C', 'It is the same everywhere'], 'The curve is steepest at low temperatures.', { T: 10 }],
    [4, 'Which device would you use to switch on a fan when a room gets hot?', 'A thermistor in a voltage divider that drives a transistor', ['An LED in series with a cell', 'A Zener diode alone', 'A microphone'], 'The thermistor changes a temperature into a voltage, and the transistor acts as the switch.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
