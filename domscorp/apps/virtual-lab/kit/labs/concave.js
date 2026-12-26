(function (Kit) {
const { round, slip, art } = Kit;
const im = v => v.u * v.f / (v.u - v.f);
Kit.add({
  id: 'concave', name: 'Concave mirror formula', subject: 'Physics', year: 1, code: '1.2.2.CS2', from: 'Physics learner material, SHS 1, Activities 4.15 and 4.16',
  finds: 'Catch a sharp image and find the focal length.', wall: ['#1f5a4a', '#12382e'],
  aim: 'Move an object in front of a concave mirror and catch its image on a screen.',
  steps: ['Set the distance of the object.', 'The screen moves until the image is sharp. Read its distance.', 'Plot 1/v against 1/u to find the focal length.'],
  words: [[/concave|spherical mirror|curved mirror/, 9], [/mirror formula/, 9], [/focal length/, 4], [/magnif/, 3], [/mirror/, 2]],
  set: { f: { label: 'Mirror', of: { 10: 'Mirror A', 15: 'Mirror B', 12: 'Mirror C' }, start: '15' }, u: { label: 'Object distance, u', min: 20, max: 60, step: 1, unit: ' cm', start: 40 } }, hold: ['f'], button: 'Find the sharp image',
  tip: 'Both distances are measured from the mirror. The image on the screen is upside down.',
  model: v => ({ v: im(v), M: im(v) / v.u }), read: (v, m) => { const d = round(m.v + slip(.35), 1); return { u: v.u, v: d, iu: round(1 / v.u, 4), iv: round(1 / d, 4), M: round(d / v.u, 2) }; },
  cols: [['u', 'u, cm'], ['v', 'v, cm', 1], ['iu', '1/u', 4], ['iv', '1/v', 4], ['M', 'v ÷ u', 2]],
  x: { k: 'iu', label: '1/u, cm⁻¹', name: 'u', max: .06, step: .01, dp: 2 }, y: { k: 'iv', label: '1/v, cm⁻¹', max: .1, step: .02, dp: 2 },
  sweep: () => [20, 24, 30, 36, 45, 60].map(u => ({ u })),
  found: f => `The line slopes down with a gradient of <strong>${f.m.toFixed(2).replace('-', '−')}</strong>, about −1. So 1/u + 1/v is always the same. The line meets the 1/v axis at ${f.c.toFixed(4)} cm⁻¹.`,
  ask: { title: 'Find the focal length', q: 'The mirror formula is 1/f = 1/u + 1/v. Where the line meets the 1/v axis, 1/u is zero. What is the focal length?', unit: 'cm', tol: .03, right: f => 1 / f.c, well: (w, v) => `This mirror was made with a focal length of ${v.f} cm.`,
    work: f => `<p>1/f = ${f.c.toFixed(4)} cm⁻¹</p><p>f = 1 ÷ ${f.c.toFixed(4)} = <strong>${(1 / f.c).toFixed(1)} cm</strong></p>`, slips: [[f => f.c, 'That is 1/f. Turn it over to get f.'], [f => 2 / f.c, 'That is the radius of curvature, which is twice the focal length.']] },
  exact: v => +v.f,
  limits: 'The drawing exaggerates the curve of the mirror. The model is for rays close to the axis. Never point a concave mirror at the Sun, because it can start a fire.',
  scene: (v, m, u, last) => {
    const X = 560, Y = 200, k = 8.6, ox = X - v.u * k, ix = X - m.v * k, h = 46, H = h * m.M, fx = X - v.f * k; let s = art.bench + `<path d="M20 ${Y}H570" stroke="#fff" stroke-opacity=".6" stroke-width="2"/><path d="M${X - 14} 60q34 140 0 280" fill="none" stroke="#d8eef6" stroke-width="9"/>`;
    s += `<path d="M${ox} ${Y}V${Y - h}" stroke="#ffd34d" stroke-width="7"/><path d="M${ox - 9} ${Y - h}l9-16 9 16z" fill="#ffd34d"/>`;
    const t = Y - h - 14, b = Y + H + 14 * m.M; s += `<path d="M${ox} ${t}H${X}L${ix} ${b}M${ox} ${t}L${X} ${Y}L${ix} ${b}" fill="none" stroke="#ff9d8a" stroke-width="2"/>`;
    s += `<path d="M${ix} ${Y}V${Y + H}" stroke="#ff7a4c" stroke-width="7"/><path d="M${ix - 9} ${Y + H}l9 ${14 * m.M} 9-${14 * m.M}z" fill="#ff7a4c"/><path d="M${ix - 8} ${Y - 60}v230" stroke="#fff" stroke-opacity=".75" stroke-width="5"/>`;
    s += `<circle cx="${fx}" cy="${Y}" r="5" fill="#fff"/>` + art.text(fx, Y - 12, 'F', 16, 'middle') + `<g transform="translate(${X - 60 * k} 372)">${art.rule(0, 0, 60, k, false, 1)}</g>`.replace(/>(\d+)<\/text>/g, (q, n) => `>${60 - n}</text>`);
    return s + art.text(20, 392, 'cm', 14) + art.text(ox, 100, 'Object', 15, 'middle') + art.text(20, 40, `u = ${v.u} cm`, 20) + art.text(170, 40, last ? `v = ${last.v.toFixed(1)} cm` : 'v = ?', 20) + art.text(ix - 16, 350, 'Screen', 15, 'end');
  },
  quiz: pick => { const [u, f, v] = pick([[30, 10, 15], [60, 20, 30], [30, 20, 60]]); return [
    [1, 'What is the principal focus of a concave mirror?', 'The point where rays parallel to the axis meet after reflection', ['The middle of the mirror surface', 'The centre of the sphere', 'The place where the object stands'], 'Its distance from the mirror is the focal length.', {}],
    [2, `An object is ${u} cm from a concave mirror with a focal length of ${f} cm. Where is the image?`, `${v} cm from the mirror`, [`${u - f} cm from the mirror`.replace(`${v} cm`, `${v + 5} cm`), `${u + f} cm from the mirror`, `${v * 2 + 1} cm from the mirror`], `1/v = 1/${f} − 1/${u} = 1/${v}.`, {}],
    [2, 'An image is 30 cm from the mirror and the object is 15 cm from it. What is the magnification?', '2', ['0.5', '45', '15'], 'Magnification = v ÷ u.', {}],
    [3, 'Where must you put your face to see it larger and upright in a concave mirror?', 'Closer than the focal length', ['At the centre of curvature', 'Far beyond the centre of curvature', 'Exactly at the focus'], 'Then the image is virtual, upright and larger. A shaving mirror works like this.', {}],
    [4, 'Why do drivers use convex mirrors to see behind them?', 'They give a wider view, though objects look smaller', ['They make objects look closer', 'They give real images', 'They have no focal length'], 'The image is always upright and smaller, so more of the road fits in.', {}]
  ]; }
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
