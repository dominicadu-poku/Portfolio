(function (Kit) {
const { round, slip, art } = Kit;
const E = v => 13.6 * (1 / v.lo ** 2 - 1 / v.up ** 2), hue = l => l > 700 ? '#b01212' : l > 620 ? '#ff3b30' : l > 565 ? '#ffb020' : l > 495 ? '#3ddc5a' : l > 470 ? '#39d5ff' : l > 440 ? '#4f6bff' : l >= 380 ? '#8a4dff' : '';
Kit.add({
  id: 'spectra', name: 'Hydrogen spectrum', subject: 'Physics', year: 1, code: '1.4.1.CS1', from: 'Physics learner material, SHS 1, Activity 8.6',
  finds: 'Drop an electron between levels and see the colour.', wall: ['#2c1f52', '#1a1233'],
  aim: 'Let an electron fall from one energy level to another in hydrogen. What light does it give out?',
  steps: ['Choose the lower level, then the starting level.', 'Read the energy and wavelength of the light.', 'Use the graph to find the energy needed to free the electron.'],
  words: [[/spectr(um|a|al)/, 8], [/energy levels?/, 9], [/hydrogen (atom|line|spectrum)/, 6], [/photon/, 5], [/electron.*(jump|fall|transition|level)/, 6], [/\bbohr\b|excited state|ground state/, 6]],
  set: { lo: { label: 'Falls to level', of: { 1: 'n = 1', 2: 'n = 2' }, start: '2' }, up: { label: 'Starts from level', min: 3, max: 8, step: 1, unit: '', start: 3 } }, hold: ['lo'], button: 'Let the electron fall', time: 900,
  tip: 'You can see light between about 380 nm and 750 nm. Jumps down to n = 1 give ultraviolet light, which is invisible.',
  model: v => ({ E: E(v), l: 1240 / E(v) }), read: (v, m) => ({ jump: `${v.up} to ${v.lo}`, q: round(1 / v.up ** 2, 4), E: round(m.E * (1 + slip(.004)), 2), l: round(m.l, 0), c: { '#b01212': 'Red', '#ff3b30': 'Red', '#39d5ff': 'Blue-green', '#8a4dff': 'Violet', '#4f6bff': 'Blue' }[hue(m.l)] || 'Ultraviolet' }),
  cols: [['jump', 'Jump'], ['q', '1/n²', 4], ['E', 'Energy, eV', 2], ['l', 'Wavelength, nm'], ['c', 'Colour']],
  x: { k: 'q', label: '1/n² of the starting level', name: 'starting level', max: .12, step: .02, dp: 2 }, y: { k: 'E', label: 'Photon energy, eV', least: 3.5 },
  sweep: () => [3, 4, 5, 6, 7, 8].map(up => ({ up })),
  found: f => `Gradient = <strong>−${Math.abs(f.m).toFixed(1)} eV</strong>. The line meets the energy axis at ${f.c.toFixed(2)} eV.`,
  ask: { title: 'Free the electron', q: v => `A free electron is like one in a level with 1/n² = 0. How much energy frees an electron from <strong>n = ${v.lo}</strong>? Read it from your line.`, unit: 'eV', tol: .02, right: f => f.c, well: (w, v) => v.lo === '1' ? 'This is the ionisation energy of hydrogen, 13.6 eV.' : 'This is a quarter of 13.6 eV, because the electron starts from n = 2.', work: f => `<p>At 1/n² = 0 the line gives the energy.</p><p>Energy = <strong>${f.c.toFixed(2)} eV</strong></p>` },
  exact: v => 13.6 / v.lo ** 2,
  limits: 'The model uses energy = 13.6 eV ÷ n², which works for hydrogen only. The distances between the levels are drawn to be clear and are not to scale.',
  scene: (v, m, u, last) => {
    const y = n => ({ 1: 330, 2: 230, 3: 170, 4: 136, 5: 114, 6: 98, 7: 86, 8: 76 }[n]), c = hue(m.l) || '#d9d2ff', t = last ? 1 : u, at = y(v.up) + (y(v.lo) - y(v.up)) * t; let s = art.bench;
    for (let n = 1; n <= 8; n++) s += `<path d="M60 ${y(n)}H300" stroke="#fff" stroke-width="${n == v.lo || n == v.up ? 5 : 2}" stroke-opacity="${n == v.lo || n == v.up ? 1 : .5}"/>${n < 5 || n == v.up ? art.text(50, y(n) + 5, n, 15, 'end') : ''}`;
    s += art.text(60, 58, 'Energy levels of hydrogen', 16) + `<path d="M180 ${y(v.up)}V${y(v.lo)}" stroke="${c}" stroke-width="3" stroke-dasharray="6 5"/><circle cx="180" cy="${at}" r="11" fill="#7fe0ff" stroke="#fff" stroke-width="3"/>`;
    if (t > .5) { const x = 200 + (t - .5) * 200, yy = (y(v.lo) + y(v.up)) / 2; let p = `M${x} ${yy}`; for (let i = 0; i < 5; i++) p += `q7-16 14 0t14 0`; s += `<path d="${p}" fill="none" stroke="${c}" stroke-width="4"/>`; }
    s += '<rect x="330" y="300" width="250" height="54" fill="#08060f" stroke="#fff" stroke-width="2"/>'; if (v.lo === '2') for (let n = 3; n <= 8; n++) { const l = 1240 / (13.6 * (.25 - 1 / n / n)); s += `<path d="M${330 + (l - 360) * .74} 300v54" stroke="${hue(l) || '#8a4dff'}" stroke-width="${n == v.up ? 5 : 1.5}" stroke-opacity="${n == v.up ? 1 : .55}"/>`; } else s += art.text(455, 333, 'Ultraviolet, invisible', 16, 'middle');
    return s + art.text(455, 378, 'Spectrum', 15, 'middle') + art.screen(470, 60, 115, m.E.toFixed(2) + ' eV') + art.screen(470, 120, 115, m.l.toFixed(0) + ' nm');
  },
  quiz: () => [
    [1, 'When does an atom give out light?', 'When an electron falls to a lower energy level', ['When an electron rises to a higher level', 'When the nucleus splits', 'When it gains a proton'], 'The energy lost by the electron leaves as a photon.', { up: 3 }],
    [2, 'Which jump in hydrogen gives red light?', '3 to 2', ['3 to 1', '6 to 2', '4 to 1'], 'It has the smallest energy of the visible jumps, so it has the longest wavelength.', { lo: '2', up: 3 }],
    [2, 'A photon has more energy. What is true of its wavelength?', 'It is shorter', ['It is longer', 'It is the same', 'It is zero'], 'Energy is inversely proportional to wavelength.', { up: 8 }],
    [3, 'Why does each element have its own line spectrum?', 'Its energy levels are different from those of other elements', ['Its atoms have different sizes of photon', 'Its atoms move at different speeds', 'It is heated to a different temperature'], 'The lines act like a fingerprint of the element.', {}],
    [4, 'What is the energy of the photon for the jump from n = 2 to n = 1? (levels −3.4 eV and −13.6 eV)', '10.2 eV', ['17.0 eV', '3.4 eV', '13.6 eV'], '13.6 − 3.4 = 10.2 eV.', { lo: '1' }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
