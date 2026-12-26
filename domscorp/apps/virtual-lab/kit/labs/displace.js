(function (Kit) {
const { round, slip, art } = Kit;
const X2 = { cl: ['Chlorine', 'Cl₂', '#d9efb8', 'Pale green', 3], br: ['Bromine', 'Br₂', '#e8872a', 'Orange', 2], i: ['Iodine', 'I₂', '#8a3fb0', 'Violet', 1] }, SX = { cl: ['Potassium chloride', 'chloride'], br: ['Potassium bromide', 'bromide'], i: ['Potassium iodide', 'iodide'] };
Kit.add({
  id: 'displace', name: 'Which halogen wins?', subject: 'Chemistry', year: 2, code: '2.2.1.CS2', from: 'Chemistry learner material, SHS 2, Activity 6.2',
  finds: 'Mix halogens with halide salts and rank their reactivity.', wall: ['#2f5448', '#1a322a'],
  aim: 'Add a halogen to a salt of another halogen. Which one pushes the other out?',
  steps: ['Mix a halogen with a halide solution.', 'Shake with hexane and look at the top layer.', 'Try every pair and rank the halogens.'],
  words: [[/halogens?/, 8], [/displace(ment|s)?/, 6], [/chlorine|bromine|iodine/, 4], [/\bhalides?\b/, 5], [/oxidi[sz]ing (power|strength|agent).*halogen|halogen.*oxidi/, 9]],
  set: { a: { label: 'Halogen water', of: Object.fromEntries(Object.entries(X2).map(([k, x]) => [k, x[0]])), start: 'cl' }, s: { label: 'Salt solution', of: Object.fromEntries(Object.entries(SX).map(([k, x]) => [k, x[0]])), start: 'br' } }, button: 'Mix and shake', time: 1300, need: 6,
  tip: 'The colour of the top layer tells you which halogen is there at the end.',
  model: v => { const yes = X2[v.a][4] > X2[v.s][4]; return { yes, out: yes ? v.s : v.a }; }, read: (v, m) => ({ a: X2[v.a][0], s: SX[v.s][0], c: X2[m.out][3], r: m.yes ? `Yes, ${X2[v.s][0].toLowerCase()} set free` : 'No reaction' }), said: r => `The top layer is ${r.c.toLowerCase()}. ${r.r === 'No reaction' ? 'No reaction' : 'A reaction took place'}.`, cols: [['a', 'Halogen'], ['s', 'Salt'], ['c', 'Top layer'], ['r', 'Reaction?']], sweep: () => ['cl', 'br', 'i'].flatMap(a => ['cl', 'br', 'i'].filter(s => s !== a).map(s => ({ a, s }))),
  decide: { title: 'Rank the halogens', q: 'Which order goes from most reactive to least reactive?', options: ['Iodine, bromine, chlorine', 'Chlorine, bromine, iodine', 'Bromine, chlorine, iodine', 'Chlorine, iodine, bromine'], right: 1, why: 'Chlorine displaces both of the others and iodine displaces neither. A smaller atom pulls in an extra electron more strongly.' },
  limits: 'Only one halogen colour is shown at the end. In real tubes, colours mix when some of the first halogen is left over. Chlorine and bromine are poisonous, so a teacher should handle them in a fume cupboard.',
  scene: (v, m, u, last) => {
    const t = last ? 1 : u, mix = Math.max(0, Math.min(1, (t - .3) / .5)), tilt = !last && u > .3 && u < .85 ? 9 * Math.sin(u * 70) : 0, o = X2[m.out]; let s = art.bench + `<g transform="rotate(${tilt} 250 250)">` + art.tube(212, 90, 306, .42, '#e6f1f4', 76) + `<rect x="214" y="190" width="72" height="80" fill="${t > .55 ? o[2] : '#f4f7f8'}"/><path d="M214 270h72" stroke="#fff" stroke-width="2"/><path d="M212 90v269a38 38 0 0 0 76 0V90M206 90h88" fill="none" stroke="#fff" stroke-width="5"/></g>`;
    if (t < .3) s += `<path d="M236 ${30 + t * 60}h28v30l-8 14h-12l-8-14z" fill="${X2[v.a][2]}" stroke="#fff" stroke-width="2"/>`;
    return s + '<path d="M300 230h50M300 320h50" stroke="#fff" stroke-width="2"/>' + art.text(358, 236, 'Hexane layer', 17) + (last ? art.text(358, 262, last.c, 21) : '') + art.text(358, 326, 'Water layer', 17) + art.text(40, 200, X2[v.a][0], 19) + art.text(40, 224, X2[v.a][1], 16) + art.text(40, 280, SX[v.s][0].split(' ')[0], 19) + art.text(40, 304, SX[v.s][1], 19) + (last ? art.text(400, 120, m.yes ? 'Reaction' : 'No reaction', 23) : '');
  },
  quiz: () => [
    [1, 'Which group of the periodic table holds the halogens?', 'Group 17', ['Group 1', 'Group 2', 'Group 18'], 'They have seven outer electrons.', {}],
    [2, 'Chlorine is added to potassium iodide. What colour appears in hexane?', 'Violet', ['Pale green', 'Orange', 'No colour'], 'Iodine is set free: Cl₂ + 2I⁻ → 2Cl⁻ + I₂', { a: 'cl', s: 'i' }],
    [2, 'What happens when iodine is added to potassium bromide?', 'No reaction', ['Bromine is set free', 'Chlorine is set free', 'A gas is given off'], 'Iodine is less reactive than bromine.', { a: 'i', s: 'br' }],
    [3, 'In Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂, what is oxidised?', 'Bromide ions', ['Chlorine', 'Chloride ions', 'Potassium ions'], 'Each bromide ion loses an electron.', { a: 'cl', s: 'br' }],
    [4, 'Why does reactivity fall from chlorine to iodine?', 'The outer shell is further from the nucleus and more shielded', ['Iodine has fewer protons', 'Iodine has more outer electrons', 'Chlorine is heavier'], 'An extra electron is attracted less strongly.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
