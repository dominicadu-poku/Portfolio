(function (Kit) {
const { round, slip, art } = Kit;
const M = { cs: ['Caesium', 2.1], na: ['Sodium', 2.3], ca: ['Calcium', 2.9] }, hue = f => f < 4.8 ? '#ff3b30' : f < 5.2 ? '#ffb020' : f < 6 ? '#3ddc5a' : f < 6.7 ? '#4f8bff' : f < 7.9 ? '#8a4dff' : '#d9d2ff';
Kit.add({
  id: 'photoelectric', name: 'Photoelectric effect', subject: 'Physics', year: 2, code: '2.4.1.CS1', from: 'Physics learner material, SHS 2, Activities 4.4 and 4.5',
  finds: 'Knock electrons out of a metal with light.', wall: ['#33254f', '#201733'],
  aim: 'Shine light on a metal. Which light can free electrons, and how much energy do they get?',
  steps: ['Choose a metal and a frequency.', 'Read the voltage that just stops the electrons.', 'Plot stopping voltage against frequency.'],
  words: [[/photo.?electric/, 10], [/threshold frequency/, 10], [/work function/, 10], [/stopping (voltage|potential)/, 10], [/planck/, 7], [/photon/, 4]],
  set: { k: { label: 'Metal', of: Object.fromEntries(Object.entries(M).map(([k, x]) => [k, x[0]])), start: 'na' }, f: { label: 'Frequency of light', min: 4, max: 12, step: .5, unit: ' × 10¹⁴ Hz', dp: 1, start: 8 }, b: { label: 'Brightness', of: { 1: 'Dim', 3: 'Bright' }, start: '1' } }, hold: ['k'],
  tip: 'You can see light from about 4 to 7.9 × 10¹⁴ Hz. Above that it is ultraviolet.',
  model: v => { const E = .4136 * v.f, K = Math.max(0, E - M[v.k][1]); return { E, K, I: K > 0 ? 2 * v.b : 0 }; }, read: (v, m) => ({ f: v.f, V: m.K > 0 ? Math.max(.01, round(m.K + slip(.03), 2)) : 0, I: m.I, w: m.K > 0 ? 'Electrons leave' : 'No electrons', skip: m.K <= 0 }),
  cols: [['f', 'Frequency, 10¹⁴ Hz', 1], ['V', 'Stopping voltage, V', 2], ['I', 'Current, nA'], ['w', 'Result']],
  x: { k: 'f', label: 'Frequency, 10¹⁴ Hz', name: 'frequency', max: 13, step: 2 }, y: { k: 'V', label: 'Stopping voltage, V', max: 3.5, step: .5, dp: 1 },
  sweep: () => [7.5, 8, 9, 10, 11, 12].map(f => ({ f })),
  found: f => `Gradient = <strong>${f.m.toFixed(3)} V per 10¹⁴ Hz</strong>. The line reaches zero at ${(-f.c / f.m).toFixed(1)} × 10¹⁴ Hz, the threshold frequency.`,
  ask: { title: "Find Planck's constant", q: "Planck's constant = gradient × charge of the electron. With this gradient, h = 16 × gradient, in units of 10⁻³⁴ J s. What do you get?", unit: '× 10⁻³⁴ J s', tol: .03, right: f => 16 * f.m, well: () => 'The accepted value is 6.63 × 10⁻³⁴ J s.', work: f => `<p>h = 16 × ${f.m.toFixed(3)} = <strong>${(16 * f.m).toFixed(2)}</strong> × 10⁻³⁴ J s</p>`, slips: [[f => f.m, 'That is the gradient. Multiply it by 16.']] },
  exact: () => 6.62,
  limits: 'The metals are perfectly clean. In a real tube, the two metals inside shift all the voltages by a small fixed amount. Never look at an ultraviolet lamp.',
  scene: (v, m, u, last) => {
    const c = hue(v.f), n = m.K > 0 ? 3 * v.b : 0; let s = art.bench + '<rect x="190" y="120" width="250" height="150" rx="70" fill="#fff" fill-opacity=".1" stroke="#fff" stroke-width="4"/><path d="M230 150q-24 45 0 90" fill="none" stroke="#d5dade" stroke-width="12"/><path d="M400 150v90" stroke="#d5dade" stroke-width="7"/><path d="M220 196H150V350H470V196H404" fill="none" stroke="#1d2529" stroke-width="5"/>';
    for (let i = 0; i < (v.b === '3' ? 5 : 2); i++) { const y = i * 15 - (v.b === '3' ? 30 : 8); let p = `M${400 - y * .3} ${46 + y * .6}`; for (let j = 0; j < 8; j++) p += `q-15 1-10 9t-10 9`.replace('t-10 9', ''); s += `<path d="M${430 + y} ${40}L${234} ${170 + y * .9}" stroke="${c}" stroke-width="4" stroke-opacity=".75" stroke-dasharray="12 6"/>`; }
    s += `<path d="M420 20h70v34h-70z" fill="#59646b"/>` + art.text(500, 44, 'Lamp', 16); for (let i = 0; i < n; i++) s += `<circle cx="${250 + (i * 47) % 135}" cy="${165 + (i * 29) % 66}" r="6" fill="#7de8ff"/><path d="M${258 + (i * 47) % 135} ${165 + (i * 29) % 66}h${6 + m.K * 7}" stroke="#7de8ff" stroke-width="2"/>`;
    return s + art.text(180, 110, M[v.k][0], 17, 'middle') + art.screen(230, 324, 160, m.K.toFixed(2) + ' V', '') + art.text(310, 396, 'Stopping voltage', 15, 'middle') + art.screen(460, 236, 125, m.I + ' nA', 'Current') + art.text(30, 40, v.f > 7.9 ? 'Ultraviolet' : 'Visible light', 17) + art.text(30, 64, `Photon ${m.E.toFixed(2)} eV`, 17);
  },
  quiz: () => [
    [1, 'What is the photoelectric effect?', 'Light frees electrons from a metal surface', ['Electrons make light in a lamp', 'Light bends in glass', 'Metals melt in sunlight'], 'Each photon gives its energy to one electron.', {}],
    [2, 'The light is made brighter at the same frequency. What changes?', 'More electrons leave each second', ['Each electron gets more energy', 'The threshold frequency falls', 'The stopping voltage rises'], 'Brighter light has more photons, but each photon has the same energy.', { b: '3' }],
    [2, 'Red light frees no electrons from a metal. What happens if it is made much brighter?', 'Still no electrons leave', ['Electrons leave after a while', 'Electrons leave at once', 'The metal turns red'], 'Each photon still has too little energy.', { k: 'ca', f: 4.5, b: '3' }],
    [3, 'Photons of 5.0 eV fall on a metal with a work function of 3.2 eV. What is the greatest energy of the electrons?', '1.8 eV', ['8.2 eV', '5.0 eV', '1.6 eV'], 'Energy left = photon energy − work function.', {}],
    [4, 'The metal is changed to one with a larger work function. How does the graph change?', 'It moves to the right but keeps the same gradient', ['It gets steeper', 'It gets less steep', 'It does not change'], 'The gradient depends on Planck\'s constant, which is the same for all metals.', { k: 'ca' }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
