(function (Kit) {
const { round, slip, art } = Kit;
const vs = v => 331.4 + .6 * v.T;
Kit.add({
  id: 'resonance', name: 'Resonance tube', subject: 'Physics', year: 2, code: '2.2.2.CS2', from: 'Physics learner material, SHS 2, Activity 7.21',
  finds: 'Use a tuning fork and a tube to find the speed of sound.', wall: ['#4a3a6b', '#2d2343'],
  aim: 'Hold a tuning fork over a tube of air. At what length does the air sing loudest?',
  steps: ['Choose a tuning fork.', 'Move the water down to the first loud sound.', 'Plot length against 1/frequency.'],
  words: [[/resonan/, 9], [/tuning fork/, 9], [/speed of sound/, 7], [/air column|closed (pipe|tube)|organ pipe/, 9], [/\bsound\b/, 3]],
  set: { f: { label: 'Tuning fork', of: { 256: '256 Hz', 288: '288 Hz', 320: '320 Hz', 384: '384 Hz', 426: '426 Hz', 512: '512 Hz' }, start: '320' }, T: { label: 'Air temperature', of: { 20: '20 °C', 30: '30 °C' }, start: '30' } }, hold: ['T'], button: 'Find the first loud sound', time: 1600,
  tip: 'The water starts high in the tube and is lowered slowly until the sound is loudest.',
  model: v => ({ l: vs(v) / 4 / v.f * 100 - 1 }), read: (v, m) => ({ fq: +v.f, q: round(1000 / v.f, 3), l: round(m.l + slip(.25), 1) }), cols: [['fq', 'Frequency, Hz'], ['q', '1/frequency, ms', 3], ['l', 'Air length, cm', 1]],
  x: { k: 'q', label: '1/frequency, ms', name: 'fork', max: 4.5, step: .5, dp: 1 }, y: { k: 'l', label: 'Air length, cm', max: 40, step: 5 },
  sweep: () => ['256', '288', '320', '384', '426', '512'].map(f => ({ f })),
  found: f => `Gradient = <strong>${f.m.toFixed(2)} cm/ms</strong>. The line misses zero by about ${Math.abs(f.c).toFixed(1)} cm, because the moving air reaches a little above the tube. This is the end correction.`,
  ask: { title: 'Find the speed of sound', q: 'At the first loud sound, the tube holds a quarter of a wave. So speed = 4 × gradient. Give your answer in <strong>m/s</strong> (1 cm/ms = 10 m/s).', unit: 'm/s', tol: .02, right: f => 40 * f.m, well: (w, v) => `The accepted value at ${v.T} °C is about ${vs(v).toFixed(0)} m/s.`, work: f => `<p>Gradient = ${f.m.toFixed(2)} cm/ms = ${(f.m * 10).toFixed(1)} m/s</p><p>Speed = 4 × ${(f.m * 10).toFixed(1)} = <strong>${(40 * f.m).toFixed(0)} m/s</strong></p>`, slips: [[f => 10 * f.m, 'The tube holds only a quarter of a wave. Multiply by 4.'], [f => 4 * f.m, 'Change cm/ms to m/s. Multiply by 10.']] },
  exact: v => vs(v), close: .06,
  limits: 'The end correction is set to 1 cm. In a real tube it depends on the width. Loudness is judged by ear, so repeat each reading.',
  scene: (v, m, u, last) => {
    const l = last ? m.l : 4 + (m.l - 4) * u, k = 7.4, X = 210, y = 100, loud = last ? 1 : Math.max(0, 1 - Math.abs(m.l - l) / 5); let s = art.bench + `<path d="M${X} ${y + l * k}h60V400h-60z" fill="#6cc0e0"/><path d="M${X - 3} ${y}V404h66V${y}" fill="none" stroke="#fff" stroke-width="5"/><path d="M${X + 63} 396h90V${y + l * k}" fill="none" stroke="#c9a25a" stroke-width="9"/><path d="M${X + 123} ${y + l * k - 40}h60v70h-60z" fill="#6cc0e0" stroke="#fff" stroke-width="4"/>`;
    s += `<path d="M${X + 20} 70h70M${X + 20} 86h70M${X + 90} 70v16M${X + 90} 78h60" stroke="#d5dade" stroke-width="6" fill="none"/>`; for (let i = 1; i < 4; i++) s += `<path d="M${X + 30 - i * 24} ${70 - i * 6}q-14 14 0 32" fill="none" stroke="#ffe27a" stroke-opacity="${loud}" stroke-width="5"/>`;
    if (last) s += `<path d="M${X + 6} ${y}Q${X + 16} ${y + l * k * .6} ${X + 30} ${y + l * k}Q${X + 44} ${y + l * k * .6} ${X + 54} ${y}" fill="none" stroke="#ffe27a" stroke-width="3" stroke-dasharray="6 5"/>`; s += `<g transform="translate(150 ${y})">${art.rule(0, 0, 40, k, true, 1)}</g>`;
    return s + art.screen(430, 80, 140, v.f + ' Hz', 'Fork') + art.screen(430, 200, 140, l.toFixed(1) + ' cm', 'Air length') + art.text(500, 320, loud > .8 ? 'Loud' : 'Quiet', 22, 'middle');
  },
  quiz: pick => { const l = pick([15, 20, 25]); return [
    [1, 'What is resonance?', 'A large vibration when the driving frequency matches the natural frequency', ['The reflection of sound', 'The end of a vibration', 'A sound that has no frequency'], 'The air in the tube is driven by the fork.', {}],
    [2, `The first resonance is at ${l} cm in a tube closed at one end. What is the wavelength? (ignore the end correction)`, `${4 * l} cm`, [`${2 * l} cm`, `${l} cm`, `${l / 4} cm`], 'The tube holds a quarter of a wave.', {}],
    [2, 'A fork of higher frequency is used. What happens to the first resonance length?', 'It gets shorter', ['It gets longer', 'It stays the same', 'It doubles'], 'A higher frequency has a shorter wavelength.', { f: '512' }],
    [3, 'In which of these does sound travel fastest?', 'Steel', ['Air', 'Water', 'A vacuum'], 'The particles in a solid are close together and strongly linked. Sound cannot cross a vacuum.', {}],
    [4, 'Resonances are found at 16 cm and 50 cm with a 500 Hz fork. What is the speed of sound?', '340 m/s', ['170 m/s', '320 m/s', '500 m/s'], 'The gap of 34 cm is half a wave, so the wavelength is 0.68 m. 0.68 × 500 = 340 m/s.', {}]
  ]; }
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
