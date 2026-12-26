(function (Kit) {
const { round, slip, art } = Kit;
Kit.add({
  id: 'freefall', name: 'Free fall', subject: 'Physics', year: 1, code: '1.1.3.CS1', from: 'Physics learner material, SHS 1, motion under gravity (the timer method is our own)',
  finds: 'Drop a ball and measure g.', wall: ['#1d5c63', '#123a3f'],
  aim: 'Drop a ball from rest and time its fall. What is the acceleration due to gravity?',
  steps: ['Choose a ball and set the height.', 'Drop it and read the timer.', 'Plot height against time² and find g.'],
  words: [[/free.?fall/, 9], [/\b(drop|dropped|dropping|fall|falls|falling)\b/, 5], [/heavy.*light|heavier.*(faster|first)/, 5], [/acceleration (due to|of) gravity/, 4], [/\bball\b/, 2]],
  set: { b: { label: 'Ball', of: { steel: 'Steel, 60 g', wood: 'Wood, 12 g' }, start: 'steel' }, h: { label: 'Height', min: 20, max: 200, step: 10, unit: ' cm', start: 120 } }, hold: [], button: 'Drop the ball', time: 900,
  tip: 'An electromagnet or clip lets go of the ball and starts the timer. The pad stops the timer.',
  model: v => ({ t: Math.sqrt(2 * v.h / 980) }), read: (v, m) => { const t = round(m.t + slip(.005), 3); return { ball: v.b === 'steel' ? 'Steel' : 'Wood', h: v.h / 100, t, t2: round(t * t, 4) }; },
  cols: [['ball', 'Ball'], ['h', 'Height, m', 2], ['t', 'Time, s', 3], ['t2', 'Time², s²', 4]],
  x: { k: 't2', label: 'Time², s²', name: 'height', max: .5, step: .1, dp: 1 }, y: { k: 'h', label: 'Height, m', max: 2.4, step: .4, dp: 1 },
  sweep: () => [20, 40, 70, 100, 130, 160, 200].map(h => ({ h })),
  found: f => `Gradient = <strong>${f.m.toFixed(2)} m/s²</strong>. Both balls fall on the same line, so mass makes no difference here.`,
  ask: { title: 'Find g', q: 'From rest, height = ½ × g × time². Use the gradient to find g.', unit: 'm/s²', tol: .02, right: f => 2 * f.m, well: () => 'The accepted value in Ghana is about 9.78 to 9.8 m/s².',
    work: f => `<p>Gradient = ½ × g</p><p>g = 2 × ${f.m.toFixed(2)} = <strong>${(2 * f.m).toFixed(2)} m/s²</strong></p>`, slips: [[f => f.m, 'The gradient is half of g. Multiply by 2.']] },
  exact: () => 9.8,
  limits: 'The model leaves out air resistance, which is small for these balls over 2 m. A sheet of paper or a feather would fall much more slowly.',
  scene: (v, m, u, last) => {
    const k = 1.55, y0 = 392 - v.h * k, y = y0 + (last ? 1 : u * u) * v.h * k; let s = art.bench + `<path d="M60 416V50h14v366z" fill="#8a9097"/><path d="M60 ${y0 - 34}h170v12H60z" fill="#8a9097"/><rect x="206" y="${y0 - 40}" width="48" height="26" rx="4" fill="#c4221d"/>` + `<g transform="translate(110 ${392 - 200 * k})">${art.rule(0, 0, 100, 2 * k, true, 2, 14, true)}</g>`;
    s += `<rect x="190" y="400" width="80" height="14" rx="3" fill="#e0b14a"/>`; if (u > 0 && !last || last) for (let i = 1; i < 6; i++) { const q = i / 6; if (last || q < u) s += `<circle cx="230" cy="${y0 + q * q * v.h * k}" r="9" fill="#fff" fill-opacity=".25"/>`; }
    return s + `<circle cx="230" cy="${y}" r="11" fill="${v.b === 'steel' ? '#d5dade' : '#c98a4a'}" stroke="#1d2529"/>` + art.screen(380, 80, 160, `${(last ? last.t : m.t * u).toFixed(3)} s`, 'Timer') + art.text(460, 210, `Height ${(v.h / 100).toFixed(2)} m`, 20, 'middle');
  },
  quiz: pick => { const t = pick([3, 4, 5]); return [
    [1, 'Without air, which falls faster: a heavy stone or a light stone?', 'Both fall together', ['The heavy stone', 'The light stone', 'It depends on their colour'], 'The heavy stone has more weight, but it also has more mass to accelerate.', { b: 'wood' }],
    [2, `A stone falls from rest for ${t} s. How far does it fall? (g = 9.8 m/s²)`, `${(4.9 * t * t).toFixed(1)} m`, [`${(9.8 * t).toFixed(1)} m`, `${(9.8 * t * t).toFixed(1)} m`, `${(4.9 * t).toFixed(1)} m`], 'h = ½gt².', {}],
    [2, `How fast is it moving after ${t} s?`, `${(9.8 * t).toFixed(1)} m/s`, [`${(4.9 * t).toFixed(1)} m/s`, '9.8 m/s all the time', `${(9.8 / t).toFixed(1)} m/s`], 'v = gt.', {}],
    [3, 'The height is made 4 times greater. What happens to the time of fall?', 'It doubles', ['It becomes 4 times longer', 'It stays the same', 'It becomes 8 times longer'], 'Time is proportional to the square root of the height.', { h: 200 }],
    [4, 'The release magnet lets go 0.02 s after the timer starts. What does this do to g?', 'The value of g comes out too small', ['The value of g comes out too large', 'It has no effect', 'It makes the ball fall slower'], 'Every time is too long, so the height for each time² looks too small.', {}]
  ]; }
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
