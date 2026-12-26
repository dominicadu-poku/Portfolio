(function (Kit) {
const { round, slip, art } = Kit;
const mix = (a, b, k) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return `rgb(${A.map((x, i) => Math.round(x + (B[i] - x) * k)).join()})`; };
/* name, pK, low colour, high colour, words */
const IN = { mo: ['Methyl orange', 3.7, '#e23b2e', '#f2c230', 'Red', 'Orange', 'Yellow'], btb: ['Bromothymol blue', 6.8, '#efd23a', '#2f62c8', 'Yellow', 'Green', 'Blue'], pp: ['Phenolphthalein', 9.1, '#f3f6f6', '#e0348c', 'Colourless', 'Pale pink', 'Pink'], sobolo: ['Hibiscus (sobolo) juice', 6.9, '#cf2145', '#3f7f55', 'Red', 'Purple grey', 'Green'] }, frac = v => 1 / (1 + 10 ** (IN[v.i][1] - v.p));
Kit.add({
  id: 'indicators', name: 'Colours of indicators', subject: 'Chemistry', year: 3, code: '3.1.2.CS3', from: 'Chemistry learner material, SHS 3, Activity 3.1',
  finds: 'Find the pH where each indicator changes colour.', wall: ['#5d3423', '#391e13'],
  aim: 'An indicator is a weak acid with two colours. At what pH does each one change?',
  steps: ['Choose an indicator.', 'Move the pH and look for the change.', 'Use several indicators together to estimate a pH.'],
  words: [[/\bindicators?\b/, 8], [/sobolo|hibiscus/, 10], [/litmus|bromothymol/, 8], [/phenolphthalein|methyl orange/, 6], [/colou?r.*(acid|alkali|\bph\b)/, 7]],
  set: { i: { label: 'Indicator', of: Object.fromEntries(Object.entries(IN).map(([k, x]) => [k, x[0]])), start: 'mo' }, p: { label: 'pH of the solution', min: 1, max: 13, step: .5, dp: 1, start: 3.5 } }, button: 'Add three drops', time: 900, need: 5,
  tip: 'Test above and below the change to find its range.',
  model: v => ({ k: frac(v) }), read: (v, m) => ({ n: IN[v.i][0], p: v.p, c: IN[v.i][m.k < .12 ? 4 : m.k > .88 ? 6 : 5] }), said: r => `${r.n} is ${r.c.toLowerCase()} at pH ${r.p.toFixed(1)}.`, cols: [['n', 'Indicator'], ['p', 'pH', 1], ['c', 'Colour']], sweep: v => { const c = Math.round(IN[v.i][1] * 2) / 2; return [-2, -1, -.5, 0, .5, 1, 2].map(d => ({ p: c + d })); },
  decide: { title: 'Estimate a pH', q: 'Three samples of one solution are tested. Methyl orange turns yellow, bromothymol blue turns blue and phenolphthalein stays colourless. What is the pH, roughly?', options: ['3', '6', '8', '11'], right: 2, why: 'Blue bromothymol blue means above about 7.6. Colourless phenolphthalein means below about 8.2. So the pH is close to 8.' },
  limits: 'Each indicator is treated as one weak acid with two colours. Real hibiscus juice holds several pigments, so its colours and range vary from flower to flower.',
  scene: (v, m, u, last) => {
    const x = IN[v.i], t = last ? 1 : u, c = mix(x[2], x[3], m.k), drop = mix(x[2], x[3], .5), Q = 330 + (v.p - 1) * 18.4 + 4.6; let s = art.bench + `<path d="M118 384l44-130h56l44 130q4 18-14 18H132q-18 0-14-18z" fill="${last ? c : '#e6f1f4'}" fill-opacity=".95"/>`; if (!last && t > 0) s += `<ellipse cx="190" cy="${270 + 60 * t}" rx="${12 + 50 * t}" ry="${10 + 45 * t}" fill="${c}" fill-opacity="${.3 + .6 * t}"/>`;
    s += `<path d="M160 180v72l-56 136q-4 22 18 22h136q22 0 18-22l-56-136v-72M150 180h80" fill="none" stroke="#fff" stroke-width="5"/><path d="M182 40h16v70l-5 14h-6l-5-14z" fill="${drop}" stroke="#fff" stroke-width="2"/>`; if (t > 0 && t < .4) s += `<circle cx="190" cy="${130 + t * 300}" r="6" fill="${drop}"/>`;
    for (let i = 0; i < 25; i++) s += `<rect x="${330 + i * 9.2}" y="230" width="9.700" height="60" fill="${last ? mix(x[2], x[3], frac({ i: v.i, p: 1 + i / 2 })) : '#8a7a70'}"/>`;
    return s + art.text(330, 70, x[0], 20) + art.text(330, 104, `pH ${v.p.toFixed(1)}`, 26) + (last ? art.text(330, 142, last.c, 22) : '') + `<path d="M${Q} 226l-9-15h18z" fill="#fff"/>` + art.text(330, 312, 'pH 1', 14) + art.text(560, 312, 'pH 13', 14, 'end') + (last ? '' : art.text(445, 266, 'Add the indicator', 15, 'middle'));
  },
  quiz: () => [
    [1, 'What colour is phenolphthalein in acid?', 'Colourless', ['Pink', 'Red', 'Blue'], 'It turns pink only in alkali.', { i: 'pp', p: 3 }],
    [2, 'What colour is methyl orange at pH 7?', 'Yellow', ['Red', 'Orange', 'Blue'], 'It has already changed by pH 4.4.', { i: 'mo', p: 7 }],
    [2, 'What kind of substance is an indicator?', 'A weak acid or base with two colours', ['A strong acid', 'A metal salt', 'A catalyst'], 'The two forms have different colours.', {}],
    [3, 'Which one of these can show whether a solution is just above or just below pH 7?', 'Bromothymol blue', ['Methyl orange', 'Phenolphthalein', 'None of them'], 'Its colour changes between about pH 6 and 7.6.', { i: 'btb', p: 7 }],
    [4, 'At what pH are the two coloured forms of an indicator equal in amount?', 'At its pKa', ['Always at 7', 'At 0', 'At 14'], 'When [HIn] = [In⁻], pH = pKa.', { i: 'btb', p: 7 }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
