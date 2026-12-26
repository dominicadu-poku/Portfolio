(function (Kit) {
const { round, slip, art } = Kit;
const HV = { 40: 4.5, 60: 9, 80: 13 };
Kit.add({
  id: 'xray', name: 'Hard and soft X-rays', subject: 'Physics', year: 3, code: '3.4.1.CS1', from: 'Physics learner material, SHS 3, Activity 4.4',
  finds: 'Block X-rays with aluminium and compare tubes.', wall: ['#1c2a33', '#121b21'],
  aim: 'Send X-rays through aluminium. How does the tube voltage change how far they get?',
  steps: ['Set the tube voltage.', 'Add aluminium and read the detector.', 'Find the thickness that stops half.'],
  words: [[/x.?rays?/, 10], [/hard and soft/, 7], [/half.?(value|thickness)/, 8], [/radiograph/, 8]],
  set: { V: { label: 'Tube voltage', of: { 40: '40 kV', 60: '60 kV', 80: '80 kV' }, start: '60' }, x: { label: 'Aluminium', min: 0, max: 30, step: 1, unit: ' mm', start: 5 } }, hold: ['V'], curve: true, need: 6,
  tip: 'The detector reads 100 with no aluminium.',
  model: v => ({ I: 100 * .5 ** (v.x / HV[v.V]) }), read: (v, m) => ({ V: +v.V, x: v.x, A: Math.max(0, round(m.I * (1 + slip(.03)), 1)) }), cols: [['V', 'Tube, kV'], ['x', 'Aluminium, mm'], ['A', 'Detector', 1]],
  x: { k: 'x', label: 'Aluminium, mm', name: 'thickness', max: 30, step: 5 }, y: { k: 'A', label: 'Detector', max: 110, step: 20 },
  sweep: () => [0, 2, 4, 6, 8, 10, 13, 16, 20, 25, 30].map(x => ({ x })),
  found: () => 'Each extra millimetre stops the same fraction of what is left, so the curve gets flatter and never quite reaches zero.',
  ask: { title: 'Find the half thickness', q: 'Read from your curve the thickness that brings the detector down to <strong>50</strong>. Check it at 25, which takes twice as much.', unit: 'mm', tol: .1, right: (f, v) => HV[v.V], well: (w, v) => `The value set for ${v.V} kV is ${HV[v.V]} mm.`, work: (f, v) => `<p>50 is reached at about ${HV[v.V]} mm, and 25 at about ${2 * HV[v.V]} mm.</p><p>Half thickness = <strong>${HV[v.V]} mm</strong></p>`, slips: [[(f, v) => 2 * HV[v.V], 'That is the thickness for a quarter.']] },
  exact: v => HV[v.V],
  limits: 'Each voltage is given one penetrating power. A real tube gives a mixture, and the soft part is removed first. X-rays harm living cells, so workers stand behind lead.',
  scene: (v, m, u, last) => {
    const w = v.x * 4; let s = art.bench + '<rect x="24" y="130" width="150" height="150" rx="40" fill="#fff" fill-opacity=".12" stroke="#fff" stroke-width="4"/><path d="M44 196h26v20H44z" fill="#e0b14a"/><path d="M128 170l26 60h-26z" fill="#8b969d"/><path d="M70 206H134" stroke="#7de8ff" stroke-width="3" stroke-dasharray="6 5"/>'; const n = 11, p = Math.round(n * m.I / 100);
    for (let i = 0; i < n; i++) { const y = 160 + i * 9.5, ok = (i * 7) % n < p, end = ok ? 440 : 250 + w * ((i * 3 % 7) + 1) / 9; s += `<path d="M${150} ${206}L250 ${y}H${end}" fill="none" stroke="#b7ff7a" stroke-width="2" stroke-opacity=".85"/>`; }
    if (w) s += `<rect x="250" y="130" width="${w}" height="150" fill="#c3ccd2" fill-opacity=".75" stroke="#fff" stroke-width="2"/>`; s += '<rect x="440" y="140" width="24" height="130" rx="4" fill="#4fbf8a"/>';
    return s + art.screen(470, 176, 115, m.I.toFixed(0), 'Detector') + art.text(98, 112, v.V + ' kV tube', 18, 'middle') + art.text(300, 318, v.x ? `${v.x} mm of aluminium` : 'No aluminium', 18, 'middle');
  },
  quiz: () => [
    [1, 'How are X-rays made?', 'Fast electrons hit a metal target', ['A magnet spins in a coil', 'Light passes through glass', 'A nucleus splits'], 'Most of the energy becomes heat, and a little becomes X-rays.', {}],
    [2, 'What does a higher tube voltage give?', 'Harder X-rays that pass through more material', ['Softer X-rays', 'No X-rays', 'Slower X-rays'], 'The electrons hit the target with more energy.', { V: '80' }],
    [2, 'Why do bones look white on an X-ray picture?', 'Bone absorbs more X-rays than flesh', ['Bone gives out X-rays', 'Bone reflects light', 'Flesh absorbs all the X-rays'], 'Fewer X-rays reach the film behind bone.', {}],
    [3, 'What is the greatest energy of an X-ray photon from a 60 kV tube?', '60 keV', ['30 keV', '60 eV', '120 keV'], 'One electron can give all its energy to one photon.', { V: '60' }],
    [4, 'Three half thicknesses of aluminium are used. What percentage gets through?', '12.5%', ['33%', '25%', '0%'], '100, 50, 25, 12.5.', { V: '40', x: 13 }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
