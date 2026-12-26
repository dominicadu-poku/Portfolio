(function (Kit) {
const { round, slip, art } = Kit;
const im = v => v.u * v.f / (v.u - v.f);
Kit.add({
  id: 'lens', name: 'Converging lens', subject: 'Physics', year: 3, code: '3.2.2.CS1', from: 'Physics learner material, SHS 3, Activities 7.2 and 7.4',
  finds: 'Focus an image and find the focal length of a lens.', wall: ['#2a5b3c', '#193825'],
  aim: 'Move a lit object in front of a lens and catch its image on a screen.',
  steps: ['Choose a lens and set the object distance.', 'Read the image distance.', 'Plot 1/v against 1/u to find the focal length.'],
  words: [[/\blens(es)?\b/, 9], [/converging|convex lens|diverging/, 9], [/focal length/, 5], [/\bcamera\b|magnifying glass|spectacles|short.?sight|long.?sight/, 6], [/real image/, 3]],
  set: { f: { label: 'Lens', of: { 10: 'Lens A', 15: 'Lens B', 20: 'Lens C' }, start: '15' }, u: { label: 'Object distance, u', min: 30, max: 60, step: 2, unit: ' cm', start: 40 } }, hold: ['f'], button: 'Find the sharp image',
  tip: 'Both distances are measured from the lens. The image is upside down.',
  model: v => ({ v: im(v), M: im(v) / v.u }), read: (v, m) => { const d = round(m.v + slip(.3), 1); return { u: v.u, v: d, iu: round(1 / v.u, 4), iv: round(1 / d, 4), M: round(d / v.u, 2) }; }, cols: [['u', 'u, cm'], ['v', 'v, cm', 1], ['iu', '1/u', 4], ['iv', '1/v', 4], ['M', 'v ÷ u', 2]],
  x: { k: 'iu', label: '1/u, cm⁻¹', name: 'u', max: .04, step: .01, dp: 2 }, y: { k: 'iv', label: '1/v, cm⁻¹', max: .1, step: .02, dp: 2 },
  sweep: () => [30, 34, 38, 44, 50, 60].map(u => ({ u })),
  found: f => `The line slopes down, with a gradient of <strong>${f.m.toFixed(2).replace('-', '−')}</strong>. It meets the 1/v axis at ${f.c.toFixed(4)} cm⁻¹.`,
  ask: { title: 'Find the focal length', q: 'The lens formula is 1/f = 1/u + 1/v. Where the line meets the 1/v axis, 1/u is zero. What is the focal length?', unit: 'cm', tol: .03, right: f => 1 / f.c, well: (w, v) => `This lens was made with a focal length of ${v.f} cm.`, work: f => `<p>1/f = ${f.c.toFixed(4)} cm⁻¹</p><p>f = <strong>${(1 / f.c).toFixed(1)} cm</strong></p>`, slips: [[f => f.c, 'That is 1/f. Turn it over.']] },
  exact: v => +v.f, close: .12,
  limits: 'The lens is thin and the rays stay near the axis. A real lens gives slightly coloured edges.',
  scene: (v, m, u, last) => {
    const X = 300, Y = 200, k = 4.5, ox = X - v.u * k, ix = X + m.v * k, h = 50, H = h * m.M, t = Y - h, b = Y + H; let s = art.bench + `<path d="M20 ${Y}H580" stroke="#fff" stroke-opacity=".6" stroke-width="2"/><path d="M${X} 80q26 120 0 240q-26-120 0-240z" fill="#d8f2f8" fill-opacity=".7" stroke="#fff" stroke-width="2"/>`;
    s += `<path d="M${ox} ${t}H${X}L${ix} ${b}M${ox} ${t}L${ix} ${b}" fill="none" stroke="#ff9d8a" stroke-width="2"/><path d="M${ox} ${Y}V${t + 14}" stroke="#ffd34d" stroke-width="7"/><path d="M${ox - 9} ${t + 15}l9-15 9 15z" fill="#ffd34d"/><path d="M${ix} ${Y}V${Y + H * .7}" stroke="#ff7a4c" stroke-width="7"/><path d="M${ix - 9} ${Y + H * .7}l9 ${H * .3} 9-${H * .3}z" fill="#ff7a4c"/><path d="M${ix + 6} ${Y - 70}v190" stroke="#fff" stroke-opacity=".75" stroke-width="5"/>`;
    for (const d of [-1, 1]) s += `<circle cx="${X + d * v.f * k}" cy="${Y}" r="5" fill="#fff"/>` + art.text(X + d * v.f * k, Y + (d < 0 ? 22 : -12), 'F', 16, 'middle');
    return s + `<path d="M${ox} 372H${X}H${ix}M${ox} 362v20M${X} 362v20M${ix} 362v20" stroke="#fff" stroke-width="3"/>` + art.text((ox + X) / 2, 398, `u ${v.u} cm`, 18, 'middle') + art.text((ix + X) / 2, 398, last ? `v ${last.v.toFixed(1)} cm` : 'v = ?', 18, 'middle') + art.text(ox, 120, 'Object', 15, 'middle') + art.text(X, 66, 'Lens', 15, 'middle') + art.text(ix, 116, 'Screen', 15, 'middle');
  },
  quiz: () => [
    [1, 'What does a converging lens do to parallel rays?', 'Brings them together at the focus', ['Spreads them out', 'Reflects them back', 'Stops them'], 'It is thicker in the middle.', {}],
    [2, 'What is the power of a lens with a focal length of 0.5 m?', '2 D', ['0.5 D', '5 D', '20 D'], 'Power = 1 ÷ focal length in metres.', {}],
    [2, 'An object is 30 cm from a lens with a focal length of 10 cm. Where is the image?', '15 cm from the lens', ['20 cm from the lens', '40 cm from the lens', '7.5 cm from the lens'], '1/v = 1/10 − 1/30 = 1/15.', { f: '10', u: 30 }],
    [3, 'Which lens corrects short sight?', 'A diverging lens', ['A converging lens', 'A plane glass', 'A mirror'], 'The eye focuses distant objects in front of the retina, so the rays must be spread a little first.', {}],
    [4, 'Where must an object be for a magnifying glass to work?', 'Closer than the focal length', ['At twice the focal length', 'Far away', 'Exactly at the focus'], 'The image is then virtual, upright and larger.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
