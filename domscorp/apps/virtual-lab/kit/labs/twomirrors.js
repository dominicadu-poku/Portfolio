(function (Kit) {
const { round, slip, art } = Kit;
const count = a => 360 / a - 1;
Kit.add({
  id: 'twomirrors', name: 'Images in two mirrors', subject: 'Physics', year: 1, code: '1.2.2.CS1', from: 'Physics learner material, SHS 1, Activities 4.4 and 4.5',
  finds: 'Close two mirrors together and count the images.', wall: ['#4c3a73', '#2f2349'],
  aim: 'Stand a coin between two mirrors. How many images appear as the angle gets smaller?',
  steps: ['Set the angle between the mirrors.', 'Count the images.', 'Find the rule that links the angle and the count.'],
  words: [[/(two|inclined|angled) (plane )?mirrors|mirrors.*(angle|inclined)/, 9], [/number of images|how many images/, 9], [/kaleidoscope/, 9], [/mirrors?/, 3]],
  set: { a: { label: 'Angle between the mirrors', of: Object.fromEntries([30, 40, 45, 60, 72, 90, 120].map(a => [a, a + '°'])), start: '60' } }, button: 'Count the images',
  tip: 'The bright coin is real. The pale coins are images.',
  model: v => ({ n: count(+v.a) }), read: (v, m) => ({ ang: +v.a, q: round(360 / v.a, 1), n: m.n }),
  cols: [['ang', 'Angle, °'], ['q', '360 ÷ angle'], ['n', 'Images seen']],
  x: { k: 'q', label: '360 ÷ angle', name: 'angle', max: 13, step: 2 }, y: { k: 'n', label: 'Images seen', max: 12, step: 2 },
  sweep: () => ['120', '90', '72', '60', '45', '40', '30'].map(a => ({ a })),
  found: f => `Gradient = <strong>${f.m.toFixed(2)}</strong> and the line crosses the image axis at ${f.c.toFixed(1).replace('-', '−')}. So number of images = 360 ÷ angle − 1.`,
  ask: { title: 'Use the rule', q: 'How many images would you see with the mirrors at <strong>24°</strong>?', unit: 'images', tol: .001, right: f => Math.round(15 * f.m + f.c), well: () => 'The rule works for angles you did not try.', work: () => '<p>360 ÷ 24 = 15</p><p>15 − 1 = <strong>14</strong></p>', slips: [[() => 15, 'Take away 1. One of the 15 coins is the real one.']] },
  exact: () => 14,
  limits: 'The coin stands halfway between the mirrors, and only angles that divide evenly into 360° are used. Real mirrors lose a little light at each reflection, so later images are dimmer.',
  scene: (v, m) => {
    const X = 290, Y = 225, R = 118, A = +v.a, n = 360 / A, at = (d, r) => [X + r * Math.sin(d * Math.PI / 180), Y + r * Math.cos(d * Math.PI / 180)]; let s = art.bench + `<circle cx="${X}" cy="${Y}" r="175" fill="#fff" fill-opacity=".07"/>`;
    for (let k = 0; k < n; k++) { const [x1, y1] = at(A / 2 + k * A, 175); if (k && k < n - 1) s += `<path d="M${X} ${Y}L${x1} ${y1}" stroke="#fff" stroke-opacity=".25" stroke-width="2" stroke-dasharray="6 6"/>`; }
    for (let k = 1; k < n; k++) { const [x, y] = at(k * A, R); s += `<circle cx="${x}" cy="${y}" r="20" fill="#ffd97a" fill-opacity=".5" stroke="#fff" stroke-opacity=".6" stroke-dasharray="4 3"/>` + art.text(x, y + 6, k, 16, 'middle'); }
    const [cx, cy] = at(0, R), [l1, l2] = at(-A / 2, 180), [r1, r2] = at(A / 2, 180); s += `<path d="M${X} ${Y}L${l1} ${l2}M${X} ${Y}L${r1} ${r2}" stroke="#d8eef6" stroke-width="8"/><circle cx="${cx}" cy="${cy}" r="21" fill="#ffc52e" stroke="#7a5212" stroke-width="3"/>`;
    return s + art.text(cx, cy + 6, 'Coin', 13, 'middle', '#3a2600', 800) + art.screen(476, 40, 100, A + '°', 'Angle') + art.screen(476, 150, 100, m.n, 'Images');
  },
  quiz: pick => { const a = pick([36, 18, 20]); return [
    [1, 'Two mirrors are at 90°. How many images of an object do you see?', '3', ['2', '4', '1'], '360 ÷ 90 − 1 = 3.', { a: '90' }],
    [2, `How many images do two mirrors at ${a}° give?`, `${360 / a - 1}`, [`${360 / a}`, `${360 / a + 1}`, `${180 / a - 1}`], `360 ÷ ${a} − 1.`, {}],
    [2, 'You see 7 images. What is the angle between the mirrors?', '45°', ['51°', '60°', '40°'], '360 ÷ angle = 8.', { a: '45' }],
    [3, 'What happens to the number of images as the angle gets smaller?', 'It increases', ['It decreases', 'It stays the same', 'It becomes zero'], 'Light bounces between the mirrors more times.', { a: '30' }],
    [4, 'Two mirrors face each other and are parallel. How many images are there in theory?', 'More than you can count', ['1', '2', '0'], 'The angle is 0°, so 360 ÷ angle has no limit. In practice, the images get dimmer until you cannot see them.', {}]
  ]; }
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
