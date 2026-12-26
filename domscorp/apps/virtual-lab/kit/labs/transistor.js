(function (Kit) {
const { round, slip, art } = Kit;
Kit.add({
  id: 'transistor', name: 'Transistor switch', subject: 'Physics', year: 1, code: '1.3.3.CS3', from: 'Physics learner material, SHS 1, Activities 7.21 and 7.22',
  finds: 'Use a tiny current to control a bigger one.', wall: ['#0f5a52', '#093a35'],
  aim: 'Send a very small current into the base. What happens to the current through the lamp?',
  steps: ['Set the base current.', 'Read the collector current.', 'Find how many times larger it is.'],
  words: [[/transistor/, 10], [/collector|emitter|base current/, 9], [/current gain/, 9], [/\bnpn\b|\bpnp\b/, 9], [/electronic switch|amplif/, 4]],
  set: { t: { label: 'Transistor', of: { 100: 'Transistor A', 200: 'Transistor B' }, start: '100' }, B: { label: 'Base current', min: 0, max: 200, step: 10, unit: ' µA', start: 50 } }, hold: ['t'],
  tip: 'One milliamp is 1000 microamps. The lamp needs about 5 mA to glow.',
  model: v => ({ C: Math.min(20, v.B * v.t / 1000), sat: v.B * v.t / 1000 > 20 }), read: (v, m) => ({ B: v.B, C: Math.max(0, round(m.C + (v.B && !m.sat ? slip(.12) : 0), 2)), skip: m.sat, s: v.B === 0 ? 'Off' : m.sat ? 'Fully on' : 'Amplifies' }),
  cols: [['B', 'Base current, µA'], ['C', 'Collector current, mA', 2], ['s', 'State']],
  x: { k: 'B', label: 'Base current, µA', name: 'base current', max: 220, step: 40 }, y: { k: 'C', label: 'Collector current, mA', max: 24, step: 4 },
  sweep: v => (v.t === '100' ? [0, 30, 60, 90, 120, 150, 180] : [0, 15, 30, 45, 60, 75, 90].map(b => Math.round(b / 10) * 10)).map(B => ({ B })),
  found: f => `Gradient = <strong>${f.m.toFixed(3)} mA per µA</strong>. A small base current controls a much larger collector current.`,
  ask: { title: 'Find the current gain', q: 'Current gain = collector current ÷ base current, both in the same unit. What is the gain of this transistor? Use only readings where it amplifies.', unit: 'times', tol: .04, right: f => f.m * 1000, well: (w, v) => `The maker gives a gain of ${v.t}.`, work: f => `<p>Gradient = ${f.m.toFixed(3)} mA per µA</p><p>1 mA = 1000 µA, so gain = ${f.m.toFixed(3)} × 1000 = <strong>${(f.m * 1000).toFixed(0)}</strong></p>`, slips: [[f => f.m, 'Change the milliamps to microamps first. Multiply by 1000.']] },
  exact: v => +v.t,
  limits: 'Above 20 mA the lamp circuit cannot give more current, so the line goes flat. This is called saturation. Those readings are left out of your line. The gain of real transistors varies a lot.',
  scene: (v, m) => {
    const g = Math.min(1, m.C / 20), w = 3 + g * 10, y = '#ffd34d'; let s = art.bench + `<path d="M400 60H140V340H400" fill="none" stroke="#1d2529" stroke-width="5"/><rect x="100" y="170" width="80" height="60" rx="6" fill="#e0b14a"/>` + art.text(140, 207, '6 V', 20, 'middle', '#1d2529', 800);
    s += `<path d="M400 60V170M400 250V340" stroke="${y}" stroke-width="${m.C ? w : 5}"/><path fill="none" d="M206 340V210H352" stroke="${v.B ? '#7fe0a8' : '#1d2529'}" stroke-width="3"/><circle cx="376" cy="210" r="52" fill="#fff" fill-opacity=".14" stroke="#fff" stroke-width="3"/><path d="M352 176V244M352 194L400 170M352 226L400 250" stroke="#fff" stroke-width="6"/><path d="M398 250l-18-2 9-15z" fill="#fff"/>`;
    s += `${m.C > 2 ? `<circle cx="400" cy="106" r="${30 + g * 34}" fill="#ffe27a" fill-opacity="${.12 + g * .4}"/>` : ''}<circle cx="400" cy="106" r="22" fill="${m.C > 4 ? '#fff0a8' : '#5d676d'}" stroke="#fff" stroke-width="4"/><path d="M386 92l28 28M414 92l-28 28" stroke="#1d2529" stroke-width="3"/>`;
    return s + art.text(296, 198, 'Base', 15, 'middle') + art.text(416, 166, 'Collector', 15) + art.text(416, 268, 'Emitter', 15) + art.screen(196, 254, 130, v.B + ' µA', 'Base current') + art.screen(450, 60, 135, m.C.toFixed(1) + ' mA', 'Lamp current') + art.text(400, 386, v.B === 0 ? 'Off' : m.sat ? 'Fully on (saturated)' : 'Amplifies', 18, 'middle');
  },
  quiz: pick => { const g = pick([50, 100, 150]); return [
    [1, 'What are the three terminals of a transistor?', 'Emitter, base and collector', ['Anode, cathode and gate', 'Positive, negative and earth', 'Source, lamp and switch'], 'The base controls the current from the collector to the emitter in an npn transistor.', {}],
    [2, `A transistor has a gain of ${g}. The base current is 0.02 mA. What is the collector current?`, `${g * .02} mA`, [`${g} mA`, `${g * .2} mA`, `${(g / .02).toFixed(0)} mA`], 'Collector current = gain × base current.', {}],
    [2, 'What is the collector current when the base current is zero?', 'Almost zero', ['20 mA', 'Equal to the gain', 'As large as possible'], 'The transistor is off.', { B: 0 }],
    [3, 'How is a transistor used as a switch?', 'It is either off or fully on', ['It is always half on', 'It is turned round to stop the current', 'It is used without a base current'], 'A small base current turns it fully on, and no base current turns it off.', { B: 200 }],
    [4, 'The base current doubles, but the collector current stays at 20 mA. Why?', 'The transistor is saturated', ['The transistor is off', 'The gain has doubled', 'The battery is reversed'], 'The lamp and the battery already set the largest possible current.', { B: 200, t: '200' }]
  ]; }
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
