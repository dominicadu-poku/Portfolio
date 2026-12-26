(function (Kit) {
const { round, slip, art } = Kit;
const SP = { deep: 24, shallow: 15 };
Kit.add({
  id: 'ripple', name: 'Ripple tank', subject: 'Physics', year: 2, code: '2.2.2.CS1', from: 'Physics learner material, SHS 2, Activities 7.12 and 7.13',
  finds: 'Make water waves and find their speed.', wall: ['#1a4f63', '#0f303d'],
  aim: 'Make waves in a ripple tank. How are frequency and wavelength linked?',
  steps: ['Choose deep or shallow water.', 'Set the frequency and measure the wavelength.', 'Use the graph to find the wave speed.'],
  words: [[/ripple/, 9], [/wave ?length/, 7], [/wave (speed|equation)|speed of (a |the )?waves?/, 8], [/water waves?/, 7], [/\bwaves?\b/, 3], [/frequency/, 2]],
  set: { d: { label: 'Water', of: { deep: 'Deep', shallow: 'Shallow' }, start: 'deep' }, f: { label: 'Frequency', min: 4, max: 20, step: 1, unit: ' Hz', start: 8 } }, hold: ['d'],
  tip: 'The picture is frozen by a flashing lamp. The bright lines are wave crests, and the wavelength is the gap between two of them.',
  model: v => ({ l: SP[v.d] / v.f }), read: (v, m) => ({ f: v.f, T: round(1 / v.f, 4), l: round(m.l + slip(.05), 2) }), cols: [['f', 'Frequency, Hz'], ['T', '1/frequency, s', 4], ['l', 'Wavelength, cm', 2]],
  x: { k: 'T', label: '1/frequency, s', name: 'frequency', max: .28, step: .04, dp: 2 }, y: { k: 'l', label: 'Wavelength, cm', max: 7, step: 1 },
  sweep: () => [4, 5, 6, 8, 10, 14, 20].map(f => ({ f })),
  found: f => `Gradient = <strong>${f.m.toFixed(1)} cm/s</strong>. Speed = frequency × wavelength, so the gradient is the wave speed.`,
  ask: { title: 'Predict a wavelength', q: 'What wavelength does your speed give at <strong>12 Hz</strong>?', unit: 'cm', tol: .03, right: f => f.m / 12, well: () => 'Set the frequency to 12 Hz to check it.', work: f => `<p>Speed = ${f.m.toFixed(1)} cm/s</p><p>Wavelength = ${f.m.toFixed(1)} ÷ 12 = <strong>${(f.m / 12).toFixed(2)} cm</strong></p>`, slips: [[f => f.m * 12, 'Divide the speed by the frequency.']] },
  exact: v => SP[v.d] / 12,
  limits: 'The model gives each depth one speed. In a real tank, the speed also changes a little with the frequency.',
  scene: (v, m) => {
    const k = 26, L = m.l * k; let s = `${art.bench}<rect x="40" y="70" width="520" height="290" rx="8" fill="${v.d === 'deep' ? '#2f8fb5' : '#7cc7dd'}"/><clipPath id="rt"><rect x="40" y="70" width="520" height="290"/></clipPath><g clip-path="url(#rt)">`;
    for (let x = 84; x < 560 + L; x += L) s += `<rect x="${x - L * .16}" y="70" width="${L * .32}" height="290" fill="#fff" fill-opacity=".6"/>`; s += `</g><rect x="60" y="80" width="12" height="270" fill="#1d2529"/><path d="M66 80V46h60" fill="none" stroke="#1d2529" stroke-width="6"/><g transform="translate(84 372)">${art.rule(0, 0, 18, k, false, 1)}</g>`;
    return s + `<path d="M84 220h${L}" stroke="#d1341f" stroke-width="4"/><path d="M84 208v24M${84 + L} 208v24" stroke="#d1341f" stroke-width="4"/>` + art.text(140, 52, `Vibrating bar, ${v.f} Hz`, 18) + art.text(560, 52, `Wavelength ${m.l.toFixed(2)} cm`, 18, 'end');
  },
  quiz: pick => { const f = pick([5, 10, 20]), l = pick([2, 3, 4]); return [
    [1, 'What is the wavelength of a wave?', 'The distance between two neighbouring crests', ['The height of a crest', 'The time for one wave', 'The number of waves each second'], 'It can also be measured between two troughs.', {}],
    [2, `Waves have a frequency of ${f} Hz and a wavelength of ${l} m. What is their speed?`, `${f * l} m/s`, [`${(f / l).toFixed(1)} m/s`, `${f + l} m/s`, `${f * l * 10} m/s`], 'Speed = frequency × wavelength.', {}],
    [2, 'The frequency doubles in the same water. What happens to the wavelength?', 'It halves', ['It doubles', 'It stays the same', 'It becomes four times longer'], 'The speed stays the same.', { f: 16 }],
    [3, 'Waves pass from deep water into shallow water. What does not change?', 'The frequency', ['The speed', 'The wavelength', 'The direction in every case'], 'The number of waves each second is set by the source.', { d: 'shallow' }],
    [4, 'Which waves can be polarised?', 'Transverse waves only', ['Longitudinal waves only', 'All waves', 'Sound waves only'], 'Polarisation picks one direction of vibration across the wave.', {}]
  ]; }
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
