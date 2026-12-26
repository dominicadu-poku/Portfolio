(function (Kit) {
const { round, slip, art } = Kit;
Kit.add({
  id: 'convex', name: 'The driving mirror', subject: 'Physics', year: 1, code: '1.2.2.CS2', from: 'Physics learner material, SHS 1, Activity 4.16',
  finds: 'Find out why cars look small and far away in a side mirror.', wall: ['#30506b', '#1b3042'],
  aim: 'A car mirror carries the warning "objects are closer than they appear". Measure the image and see why.',
  steps: ['Choose a mirror.', 'Move the object away.', 'Follow the size and place of the image.'],
  words: [[/convex mirror/, 13], [/(driving|side|rear.?view|car) mirror/, 10], [/virtual image/, 6], [/magnification/, 5]],
  set: { f: { label: 'Focal length', of: { 20: '20 cm', 40: '40 cm', 60: '60 cm' }, start: '40' }, u: { label: 'Object distance', min: 20, max: 300, step: 10, unit: ' cm', start: 80 } }, hold: ['f'], curve: true, need: 6, button: 'Measure the image',
  tip: 'The image is behind the mirror. The object is 20 cm tall.',
  model: v => { const f = +v.f, d = v.u * f / (v.u + f); return { d, M: d / v.u }; }, read: (v, m) => ({ u: v.u, d: round(m.d + slip(.25), 1), h: round(20 * m.M + slip(.1), 1) }), cols: [['u', 'Object, cm'], ['d', 'Image behind mirror, cm', 1], ['h', 'Image height, cm', 1]],
  x: { k: 'u', label: 'Object distance, cm', name: 'object distance', max: 320, step: 40 }, y: { k: 'd', label: 'Image distance, cm', max: 60, step: 10 }, sweep: () => [20, 40, 80, 120, 180, 240, 300].map(u => ({ u })),
  found: (f, v) => `The image never gets further than the focus, <strong>${v.f} cm</strong> behind the mirror.`,
  ask: { title: 'Where is the car?', q: v => `A car is <strong>4.0 m</strong> from your mirror (focal length ${v.f} cm). How far behind the mirror is its image?`, unit: 'cm', tol: .03, right: (f, v) => 400 * v.f / (400 + +v.f), well: () => 'The image is much closer than the car, but it is also very small. The brain judges by size, so the car seems far away.', work: (f, v) => `<p>For a convex mirror, 1/v = 1/f + 1/u (sizes only, as f and v are behind the mirror).</p><p>1/v = 1/${v.f} + 1/400, so v = <strong>${(400 * v.f / (400 + +v.f)).toFixed(1)} cm</strong></p>`, slips: [[(f, v) => 400 * v.f / (400 - v.f), 'That is for a concave mirror. The focus of a convex mirror is behind it.']] },
  exact: v => 400 * v.f / (400 + +v.f),
  limits: 'The rays are taken close to the axis, so the image is not bent out of shape. Real wide mirrors distort at the edges.',
  scene: (v, m) => {
    const X = 380, Y = 260, k = 1.1, ox = X - v.u * k, ix = X + m.d * k, H = 80, h = H * m.M; let s = art.bench + `<path d="M20 ${Y}h560" stroke="#fff" stroke-opacity=".6" stroke-width="2"/><path d="M${X + 22} ${Y - 130}q-44 130 0 260" fill="none" stroke="#e6eaec" stroke-width="10"/>`;
    s += `<path d="M${ox} ${Y}v${-H}" stroke="#ffd34d" stroke-width="8"/><path d="M${ox} ${Y - H - 12}l-11 18h22z" fill="#ffd34d"/><path d="M${ix} ${Y}v${-h}" stroke="#ff8fb8" stroke-width="6" stroke-dasharray="6 4"/><path d="M${ix} ${Y - h - 8}l-8 13h16z" fill="#ff8fb8"/><circle cx="${X + v.f * k}" cy="${Y}" r="5" fill="#fff"/>` + art.text(X + v.f * k, Y + 24, 'F', 16, 'middle');
    s += `<path d="M${ox} ${Y - H}H${X}L${X - 40} ${Y - H - 40 * H / (v.f * k)}" fill="none" stroke="#7fe0a8" stroke-width="3"/><path d="M${X} ${Y - H}L${X + v.f * k} ${Y}" stroke="#7fe0a8" stroke-width="2" stroke-dasharray="5 5"/><path d="M${ox} ${Y - H}L${X} ${Y}" stroke="#7de8ff" stroke-width="3"/><path d="M${X} ${Y}L${X - 90} ${Y + 90 * H / (v.u * k)}" stroke="#7de8ff" stroke-width="3"/>`;
    return s + art.text(30, 40, `Object ${v.u} cm away`, 19) + art.text(30, 68, `Image ${m.d.toFixed(1)} cm behind the mirror`, 19) + art.text(30, 396, `The image is ${m.M.toFixed(2)} times as tall`, 18);
  },
  quiz: () => [
    [1, 'Which way does a convex mirror curve?', 'It bulges towards you', ['It curves away like a bowl', 'It is flat', 'It has a hole'], 'The back of a spoon is convex.', {}],
    [2, 'What happens to the image in a convex mirror as the object moves away?', 'It gets smaller and nears the focus', ['It gets larger', 'It turns upside down', 'It becomes real'], 'It is always virtual and upright.', { u: 300 }],
    [2, 'Why are convex mirrors put up in shops?', 'They show a wide area', ['They make thieves look larger', 'They give a real image', 'They are cheaper to clean'], 'The curved face collects light from many directions.', {}],
    [3, 'An object is 30 cm from a convex mirror of focal length 15 cm. How far behind the mirror is the image?', '10 cm', ['30 cm', '15 cm', '45 cm'], '1/v = 1/15 + 1/30 = 1/10', {}],
    [4, 'An image in a convex mirror is one quarter the size of the object, which is 60 cm away. What is the focal length?', '20 cm', ['15 cm', '12 cm', '80 cm'], 'v = 15 cm, and 1/f = 1/15 − 1/60 = 1/20.', { u: 60, f: '20' }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
