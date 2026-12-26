(function (Kit) {
const { round, slip, art } = Kit;
Kit.add({
  id: 'reflect', name: 'Laws of reflection', subject: 'Physics', year: 1, code: '1.2.2.CS1', from: 'Physics learner material, SHS 1, Activity 4.1',
  finds: 'Shine a ray at a mirror and compare the angles.', wall: ['#2a2f3a', '#1a1e26'],
  aim: 'Send a ray of light to a plane mirror. How does the angle going in compare with the angle coming out?',
  steps: ['Turn the ray box.', 'Read both angles from the normal.', 'Plot one angle against the other.'],
  words: [[/laws? of reflection/, 9], [/angle of (incidence|reflection)/, 5], [/plane mirror|flat mirror/, 7], [/reflect/, 4], [/mirror/, 3]],
  set: { i: { label: 'Angle of incidence', min: 5, max: 80, step: 5, unit: '°', start: 40 } },
  tip: 'Angles are measured from the normal, the dashed line at right angles to the mirror.',
  model: v => ({ r: v.i }), read: v => ({ inc: v.i, r: round(v.i + slip(1.2), 0) }),
  cols: [['inc', 'Incidence, °'], ['r', 'Reflection, °']],
  x: { k: 'inc', label: 'Angle of incidence, °', name: 'angle', max: 90, step: 15 }, y: { k: 'r', label: 'Angle of reflection, °', max: 90, step: 15 },
  sweep: () => [10, 20, 30, 40, 50, 60, 70, 80].map(i => ({ i })),
  found: f => `Gradient = <strong>${f.m.toFixed(2)}</strong>, which is about 1. The angle of reflection equals the angle of incidence.`,
  ask: { title: 'Turn the mirror', q: 'The ray box stays still and the <strong>mirror</strong> is turned by 15°. By how many degrees does the reflected ray turn?', unit: 'degrees', tol: .02,
    right: () => 30, well: () => 'A small turn of a mirror gives twice the turn of the ray. Sensitive galvanometers use this.', work: () => '<p>Turning the mirror by 15° turns the normal by 15°.</p><p>The angle of incidence changes by 15°, and so does the angle of reflection.</p><p>Total turn = 15° + 15° = <strong>30°</strong></p>', slips: [[() => 15, 'The normal turns by 15°, but both angles change. Add the two changes.']] },
  exact: () => 30,
  limits: 'The mirror is perfectly flat. Never look straight into a laser or a strong ray, even after it is reflected.',
  scene: (v, m) => {
    const X = 300, Y = 380, R = 290, a = v.i * Math.PI / 180, p = (t, r) => [X + r * Math.sin(t), Y - r * Math.cos(t)]; let s = art.bench + `<path d="M${X - 200} ${Y}A200 200 0 0 1 ${X + 200} ${Y}z" fill="#f4efe0" fill-opacity=".95"/>`;
    for (let d = -90; d <= 90; d += 5) { const [x1, y1] = p(d * Math.PI / 180, 200), [x2, y2] = p(d * Math.PI / 180, d % 30 ? 190 : 180), [x3, y3] = p(d * Math.PI / 180, 164); s += `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#333" stroke-width="1.500"/>${d % 30 || Math.abs(d) === 90 ? '' : art.text(x3, y3 + 5, Math.abs(d), 15, 'middle', '#333')}`; }
    const [ax, ay] = p(-a, R), [bx, by] = p(a, R), arc = (t, c) => { const [x1, y1] = p(0, 90), [x2, y2] = p(t, 90); return `<path d="M${x1} ${y1}A90 90 0 0 ${t > 0 ? 1 : 0} ${x2} ${y2}" fill="none" stroke="${c}" stroke-width="4"/>`; };
    s += `<path d="M${X} ${Y}V120" stroke="#333" stroke-width="2" stroke-dasharray="7 6"/>${arc(-a, '#d1341f')}${arc(a, '#1b7f4d')}<path d="M${ax} ${ay}L${X} ${Y}" stroke="#ff4d3a" stroke-width="5"/><path d="M${X} ${Y}L${bx} ${by}" stroke="#ff4d3a" stroke-width="5"/>`;
    s += `<g transform="rotate(${-v.i} ${X} ${Y})"><rect x="${X - 18}" y="${Y - R - 24}" width="36" height="46" rx="4" fill="#e0b14a"/></g><rect x="${X - 170}" y="${Y}" width="340" height="9" fill="#cfe6ef"/><rect x="${X - 170}" y="${Y + 9}" width="340" height="10" fill="#7b868c"/>`;
    return s + art.text(X, 108, 'Normal', 15, 'middle') + art.screen(20, 20, 110, v.i + '°', 'Incidence') + art.screen(470, 20, 110, v.i + '°', 'Reflection');
  },
  quiz: pick => { const i = pick([25, 35, 50]); return [
    [1, 'From where are the angles of incidence and reflection measured?', 'From the normal', ['From the mirror surface', 'From the ray box', 'From the edge of the paper'], 'The normal is the line at 90° to the mirror where the ray hits it.', {}],
    [2, `A ray makes an angle of ${i}° with the mirror surface. What is the angle of reflection?`, `${90 - i}°`, [`${i}°`, `${2 * i}°`, `${180 - i}°`], `The angle of incidence is 90° − ${i}°.`, {}],
    [2, 'An object stands 2 m in front of a plane mirror. How far is the object from its image?', '4 m', ['2 m', '1 m', '3 m'], 'The image is as far behind the mirror as the object is in front.', {}],
    [3, 'Which words describe the image in a plane mirror?', 'Virtual, upright and the same size', ['Real, upright and larger', 'Real, inverted and the same size', 'Virtual, inverted and smaller'], 'The light only seems to come from the image, so it cannot be caught on a screen.', {}],
    [4, 'Why can you not see your image in a sheet of white paper?', 'The rough surface reflects the light in many directions', ['Paper does not reflect light', 'Paper absorbs all the light', 'The law of reflection fails for paper'], 'The law is true at each tiny spot, but the spots face different ways.', {}]
  ]; }
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
