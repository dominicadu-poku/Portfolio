(function (Kit) {
const { round, slip, art } = Kit;
Kit.add({
  id: 'growth', name: 'Slow start in a coil', subject: 'Physics', year: 3, code: '3.3.3.CS2', from: 'Physics learner material, SHS 3, inductance (the activity is our own)',
  finds: 'Watch a current grow in a coil and find its inductance.', wall: ['#4a2f2a', '#2d1b18'],
  aim: 'When you switch on a large coil, the lamp lights late. How long does the current take to grow?',
  steps: ['Choose the coil.', 'Read the current at different times.', 'Find the time to reach 63%.'],
  words: [[/(growth|rise|decay|grow).*(current|inductor|coil)|current.*(grow|rise)/, 10], [/\br-?l circuit|time constant.*(coil|induct)|back e\.?m\.?f/, 11], [/self.?induct/, 9], [/inductance/, 6]],
  set: { L: { label: 'Coil', of: { 1: '1 H', 2: '2 H', 5: '5 H' }, start: '2' }, t: { label: 'Time after switching on', min: 0, max: 1000, step: 50, unit: ' ms', start: 200 } }, hold: ['L'], button: 'Switch on', time: 1000, curve: true,
  tip: 'The supply is 10 V and the whole circuit has 10 Ω.',
  model: v => ({ I: 1000 * (1 - Math.exp(-v.t / (100 * v.L))) }), read: (v, m) => ({ t: v.t, I: Math.max(0, Math.round(m.I + (v.t ? slip(8) : 0))) }), cols: [['t', 'Time, ms'], ['I', 'Current, mA']],
  x: { k: 't', label: 'Time, ms', name: 'time', max: 1100, step: 200 }, y: { k: 'I', label: 'Current, mA', max: 1100, step: 200 }, sweep: () => [0, 50, 100, 200, 300, 500, 700, 1000].map(t => ({ t })),
  found: () => 'The current rises quickly at first and then levels off at <strong>1000 mA</strong>, which is V ÷ R. The coil opposes the change.',
  ask: { title: 'Read the time constant', q: 'After one time constant (τ = L ÷ R) the current is <strong>632 mA</strong>. Read τ from your curve or work it out, in milliseconds.', unit: 'ms', tol: .1, right: (f, v) => 100 * v.L, well: (w, v) => `L = τR = ${(w / 1000).toFixed(2)} s × 10 Ω = ${(w / 100).toFixed(1)} H. The coil is labelled ${v.L} H.`, work: (f, v) => `<p>τ = L ÷ R = ${v.L} ÷ 10 = ${v.L / 10} s = <strong>${100 * v.L} ms</strong></p><p>The curve reaches 632 mA at this time.</p>`, slips: [[(f, v) => 10 * v.L * 1000, 'Divide L by R. Do not multiply.']] },
  exact: v => 100 * v.L,
  limits: 'The coil keeps the same inductance at every current. The iron core of a real coil can saturate.',
  scene: (v, m, u, last) => { const t = last ? 1 : u, i = 1000 * (1 - Math.exp(-v.t * t / (100 * v.L))), B = i / 1000; let c = 'M250 120h20'; for (let k = 0; k < 6; k++) c += 'a14 14 0 0 1 28 0'; let g = ''; for (let k = 0; k <= 60; k++) { const q = v.t * t * k / 60; g += `${k ? 'L' : 'M'}${70 + q * .22} ${380 - 80 * (1 - Math.exp(-q / (100 * v.L)))}`; } return `<path d="M90 160V120H140M185 120H250M438 120H510V230H90V200" fill="none" stroke="#c98a4a" stroke-width="6"/><path d="M140 120L185 ${t ? 120 : 92}" stroke="#fff" stroke-width="6"/><circle cx="140" cy="120" r="6" fill="#fff"/><circle cx="185" cy="120" r="6" fill="#fff"/><path d="${c}" fill="none" stroke="#ffb51e" stroke-width="7"/><path d="M270 134h168M270 142h168" stroke="#8a9097" stroke-width="4"/><path d="M66 172h48M76 190h28" stroke="#fff" stroke-width="6"/>` + art.text(354, 90, `Coil ${v.L} H`, 19, 'middle') + art.text(54, 187, '10 V', 16, 'end') + `<circle cx="300" cy="230" r="${20 + 30 * B}" fill="#ffd34d" fill-opacity="${.5 * B}"/><circle cx="300" cy="230" r="20" fill="#ffe9a0" fill-opacity="${.15 + .85 * B}" stroke="#fff" stroke-width="3"/><rect x="50" y="284" width="270" height="116" rx="8" fill="#0d1520"/><path d="M70 300h230" stroke="#ffd34d" stroke-dasharray="5 5"/><path d="${g}" fill="none" stroke="#7de8ff" stroke-width="3"/>` + art.text(310, 392, '1 s', 14, 'end') + art.screen(390, 296, 160, Math.round(last ? last.I : i) + ' mA', `Current after ${Math.round(v.t * t)} ms`); },
  quiz: () => [
    [1, 'What does a coil do when its current starts to rise?', 'It makes a voltage that opposes the rise', ['It makes the current rise faster', 'It stores charge', 'It cuts the wire'], "This follows from Lenz's law.", {}],
    [2, 'What is the time constant of a 3 H coil in a 6 Ω circuit?', '0.5 s', ['2 s', '18 s', '9 s'], 'L ÷ R', {}],
    [2, 'A 10 V supply drives a coil circuit of 10 Ω. What is the final current?', '1 A', ['0.63 A', '100 A', '0 A'], 'A steady current feels only the resistance.', { t: 1000, L: '1' }],
    [3, 'A current in a 2 H coil changes by 3 A in 0.1 s. What voltage is induced?', '60 V', ['6 V', '0.6 V', '15 V'], 'L × ΔI ÷ Δt', {}],
    [4, 'Why is there a spark when the switch of a large coil is opened?', 'The current falls very fast, so a large voltage is induced', ['The coil stores charge', 'The battery explodes', 'The resistance becomes zero'], 'The energy stored in the field must go somewhere.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
