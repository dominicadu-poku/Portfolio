(function (Kit) {
const { round, slip, art } = Kit;
const LL = { air: ['No core', .5], iron: ['Iron core', 2] }, ta = v => LL[v.c][1] / v.R * 1000;
Kit.add({
  id: 'inductor', name: 'Switching on a coil', subject: 'Physics', year: 3, code: '3.3.3.CS2', from: 'Physics learner material, SHS 3, inductance (the timing test is our own)',
  finds: 'See why the current in a coil rises slowly.', wall: ['#3a4a5f', '#232e3c'],
  aim: 'Close a switch and watch the current in a coil. Why does it not jump to its full value?',
  steps: ['Choose the core and the resistor.', 'Set the time after switching on.', 'Use the curve to find the time constant.'],
  words: [[/inductance|inductor/, 10], [/self.?induction|back e\.?m\.?f/, 9], [/\bhenry\b/, 5], [/energy (stored )?in (a|the) coil/, 8]],
  set: { c: { label: 'Coil', of: { air: 'No core', iron: 'Iron core' }, start: 'iron' }, R: { label: 'Resistance', of: { 10: '10 Ω', 20: '20 Ω' }, start: '10' }, t: { label: 'Time after switching on', min: 0, max: 1000, step: 20, unit: ' ms', start: 200 } }, hold: ['c', 'R'], curve: true, need: 7,
  tip: 'The battery is 6 V. An iron core makes the inductance 4 times larger here.',
  model: v => { const I = 6000 / v.R * (1 - Math.exp(-v.t / ta(v))); return { I, b: 6 - I * v.R / 1000 }; }, read: (v, m) => ({ t: v.t, A: Math.max(0, round(m.I + (v.t ? slip(3) : 0), 0)), b: round(m.b, 2) }), cols: [['t', 'Time, ms'], ['A', 'Current, mA'], ['b', 'Voltage across coil, V', 2]],
  x: { k: 't', label: 'Time, ms', name: 'time', max: 1000, step: 200 }, y: { k: 'A', label: 'Current, mA', max: 650, step: 100 },
  sweep: () => [0, 20, 40, 60, 100, 160, 240, 320, 440, 600, 800, 1000].map(t => ({ t })),
  found: (f, v) => `The current climbs towards <strong>${6000 / v.R} mA</strong>. While it changes, the coil makes a voltage that opposes the battery.`,
  ask: { title: 'Find the time constant', q: v => `Time constant = inductance ÷ resistance. The coil has ${LL[v.c][1]} H and the circuit has ${v.R} Ω. What is it, in <strong>milliseconds</strong>? Check it on your curve: it is the time to reach 63% of the full current.`, unit: 'ms', tol: .03, right: (f, v) => ta(v), well: () => 'A larger inductance makes the current change more slowly.', work: (f, v) => `<p>${LL[v.c][1]} ÷ ${v.R} = ${ta(v) / 1000} s = <strong>${ta(v)} ms</strong></p>`, slips: [[(f, v) => ta(v) / 1000, 'Change seconds to milliseconds.']] },
  exact: v => ta(v),
  limits: 'The coil is ideal. Real coils also have capacitance and lose some energy in the iron. Opening the switch quickly can make a spark and a painful shock.',
  scene: (v, m) => {
    const w = '#10161d', f = m.I * v.R / 6000; let s = art.bench + `<path d="M90 330V110H500V330z" fill="none" stroke="${w}" stroke-width="5"/><rect x="56" y="190" width="68" height="60" rx="6" fill="#e0b14a"/>` + art.text(90, 227, '6 V', 20, 'middle', w, 800) + `<rect x="150" y="93" width="100" height="34" rx="6" fill="#d9b98a"/>` + art.text(200, 116, v.R + ' Ω', 18, 'middle', w, 800);
    if (v.c === 'iron') s += '<rect x="488" y="146" width="24" height="152" rx="4" fill="#8b969d"/>'; for (let i = 0; i < 9; i++) s += `<path d="M476 ${160 + i * 14}q24 12 48 2" fill="none" stroke="#e08a3c" stroke-width="6"/>`; for (let i = 0; i < 3; i++) s += `<path d="M500 146q${50 + i * 26} 76 0 152" fill="none" stroke="#9fd3ff" stroke-width="2.500" stroke-opacity="${f}"/>`;
    s += `<circle cx="380" cy="110" r="${24 + f * 22}" fill="#ffe27a" fill-opacity="${f * .45}"/><circle cx="380" cy="110" r="22" fill="${f > .5 ? '#fff0a8' : '#5d676d'}" stroke="#fff" stroke-width="4"/><path d="M366 96l28 28M394 96l-28 28" stroke="${w}" stroke-width="3"/>`;
    return s + art.screen(160, 180, 150, m.I.toFixed(0) + ' mA', 'Current') + art.screen(320, 180, 130, m.b.toFixed(1) + ' V', 'Across coil') + art.text(300, 312, v.t + ' ms after switching on', 18, 'middle');
  },
  quiz: () => [
    [1, 'What is the unit of inductance?', 'Henry', ['Farad', 'Tesla', 'Weber'], 'One henry gives 1 V when the current changes by 1 A each second.', {}],
    [2, 'What happens when an iron core is put into a coil?', 'Its inductance rises', ['Its inductance falls', 'Its resistance becomes zero', 'Nothing changes'], 'Iron makes the magnetic field much stronger.', { c: 'iron' }],
    [2, 'The current in a 2 H coil changes by 3 A in 0.5 s. What voltage is induced?', '12 V', ['3 V', '6 V', '1.5 V'], '2 × 3 ÷ 0.5 = 12 V.', {}],
    [3, 'How much energy is stored in a 2 H coil that carries 3 A?', '9 J', ['6 J', '18 J', '3 J'], '½LI² = ½ × 2 × 9.', {}],
    [4, 'Why does a spark jump when the current in a large coil is cut off suddenly?', 'The current changes very fast, so a large voltage is induced', ['The coil gets hot', 'The battery voltage rises', 'The resistance becomes zero'], 'A petrol engine uses this to fire its spark plugs.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
