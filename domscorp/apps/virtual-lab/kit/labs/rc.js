(function (Kit) {
const { round, slip, art } = Kit;
const tau = v => +v.R, volts = v => v.w === 'up' ? 6 * (1 - Math.exp(-v.t / tau(v))) : 6 * Math.exp(-v.t / tau(v));
Kit.add({
  id: 'rc', name: 'Charging a capacitor', subject: 'Physics', year: 2, code: '2.3.1.CS2', from: 'Physics learner material, SHS 2, Activity 3.20',
  finds: 'Fill and empty a capacitor through a resistor.', wall: ['#6b4418', '#432a0e'],
  aim: 'Charge a capacitor through a resistor. How does its voltage change with time?',
  steps: ['Choose to charge or discharge.', 'Set the time and read the voltmeter.', 'Use the curve to find the time constant.'],
  words: [[/(charg|discharg)(e|es|ing).*capacitor|capacitor.*(charg|discharg)/, 10], [/time constant/, 9], [/\brc\b|r-c circuit/, 6], [/capacitor/, 5]],
  set: { w: { label: 'Do this', of: { up: 'Charge it', down: 'Discharge it' }, start: 'up' }, R: { label: 'Resistor', of: { 10: '10 kΩ', 22: '22 kΩ' }, start: '10' }, t: { label: 'Time', min: 0, max: 100, step: 5, unit: ' s', start: 10 } }, hold: ['w', 'R'], curve: true, need: 6,
  tip: 'The capacitor is 1000 µF and the battery is 6 V.',
  model: v => ({ V: volts(v), I: (v.w === 'up' ? 6 - volts(v) : volts(v)) / v.R }), read: (v, m) => ({ t: v.t, V: Math.max(0, round(m.V + (v.t ? slip(.04) : 0), 2)), I: round(m.I, 3) }), cols: [['t', 'Time, s'], ['V', 'Voltage, V', 2], ['I', 'Current, mA', 3]],
  x: { k: 't', label: 'Time, s', name: 'time', max: 100, step: 20 }, y: { k: 'V', label: 'Voltage, V', max: 6.5, step: 1 },
  sweep: () => [0, 5, 10, 15, 20, 30, 40, 50, 60, 80, 100].map(t => ({ t })),
  found: (f, v) => v.w === 'up' ? 'The voltage rises quickly at first, and then more and more slowly towards 6 V.' : 'The voltage falls quickly at first, and then more and more slowly towards zero.',
  ask: { title: 'Find the time constant', q: v => `The time constant is resistance × capacitance. Here that is ${v.R} kΩ × 1000 µF. What is it in seconds? Check it on your curve: it is the time to reach ${v.w === 'up' ? '3.8 V, which is 63%' : '2.2 V, which is 37%'} of 6 V.`, unit: 's', tol: .03, right: (f, v) => +v.R, well: () => 'After about 5 time constants, the change is almost complete.', work: (f, v) => `<p>${v.R} 000 Ω × 0.001 F = <strong>${v.R} s</strong></p>`, slips: [[(f, v) => v.R * 1000, 'Change microfarads to farads: 1000 µF = 0.001 F.']] },
  exact: v => +v.R,
  limits: 'The capacitor does not leak and the battery has no internal resistance. Large capacitors at high voltage can give a dangerous shock.',
  scene: (v, m) => {
    const f = m.V / 6, up = v.w === 'up'; let s = art.bench + `<path d="M120 190V90H430V170M430 230V340H120V250" fill="none" stroke="#1d2529" stroke-width="5"/>` + (up ? `<rect x="86" y="186" width="68" height="68" rx="6" fill="#e0b14a"/>` + art.text(120, 227, '6 V', 20, 'middle', '#1d2529', 800) : '<path d="M120 186V254" stroke="#1d2529" stroke-width="5"/>' + art.text(70, 226, 'Wire', 16, 'middle'));
    s += `<rect x="210" y="74" width="120" height="32" rx="6" fill="#d9b98a" stroke="#1d2529" stroke-width="2"/>` + art.text(270, 96, v.R + ' kΩ', 17, 'middle', '#1d2529', 800) + `<path d="M380 172h100v12H380zM380 216h100v12H380z" fill="#fff"/>`;
    const n = Math.round(f * 7); for (let i = 0; i < n; i++) s += art.text(390 + i * 13.5, 166, '+', 18, 'middle', '#ffb0a0') + art.text(390 + i * 13.5, 248, '−', 18, 'middle', '#a9d8ff'); const a = Math.min(56, m.I * 95); if (a > 3) s += `<path d="M270 60h${(up ? 1 : -1) * a}" stroke="#7fe0a8" stroke-width="6"/><path d="M${270 + (up ? 1 : -1) * a} 50l${up ? 16 : -16} 10${up ? -16 : ' 16'} 10z" fill="#7fe0a8"/>`;
    return s + art.screen(190, 160, 140, m.V.toFixed(2) + ' V', 'Voltmeter') + art.screen(190, 260, 140, m.I.toFixed(2) + ' mA', 'Current') + art.text(500, 204, '1000 µF', 17) + art.screen(450, 270, 120, v.t + ' s', 'Time');
  },
  quiz: () => [
    [1, 'What happens to the current while a capacitor charges?', 'It falls towards zero', ['It rises steadily', 'It stays the same', 'It reverses'], 'The charged plates push back more and more.', { t: 60 }],
    [2, 'What is the time constant of 5 kΩ and 200 µF?', '1 s', ['1000 s', '25 s', '0.04 s'], '5000 × 0.0002 = 1 s.', {}],
    [2, 'How do you make the capacitor charge more slowly?', 'Use a larger resistor', ['Use a smaller resistor', 'Use a smaller capacitor', 'Use a battery of higher voltage'], 'The current is smaller, so the charge takes longer to arrive.', { R: '22' }],
    [3, 'What percentage of the full voltage is reached after one time constant?', '63%', ['50%', '100%', '37%'], '1 − 1/e = 0.63.', { t: 10 }],
    [4, 'What energy is stored in a 1000 µF capacitor at 6 V?', '18 mJ', ['36 mJ', '6 mJ', '3 mJ'], '½CV² = ½ × 0.001 × 36 = 0.018 J.', { t: 100 }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
