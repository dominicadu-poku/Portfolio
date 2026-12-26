(function (Kit) {
const { round, slip, art } = Kit;
const AD = { m: ['Methanoic acid', 'methanoate', 1], e: ['Ethanoic acid', 'ethanoate', 2], b: ['Butanoic acid', 'butanoate', 4] }, OL = { m: ['Methanol', 'Methyl', 1], e: ['Ethanol', 'Ethyl', 2], p: ['Pentan-1-ol', 'Pentyl', 5] };
const SM = { mm: 'Sweet and sharp', em: 'Glue', bm: 'Apple', me: 'Rum', ee: 'Nail polish remover', be: 'Pineapple', mp: 'Plum', ep: 'Banana or pear', bp: 'Apricot' };
Kit.add({
  id: 'ester', name: 'Make a fruity ester', subject: 'Chemistry', year: 3, code: '3.3.2.CS1', from: 'Chemistry learner material, SHS 3, Activity 6.4',
  finds: 'Join an acid and an alkanol, then name the ester.', wall: ['#7a2f4f', '#4d1b30'],
  aim: 'Warm an acid with an alkanol and a little sulfuric acid. What do you smell, and what is the product called?',
  steps: ['Choose an acid and an alkanol.', 'Warm them and smell the product.', 'Work out how esters are named.'],
  words: [[/\besters?\b/, 10], [/esterif/, 10], [/fruity|\bsmells?\b|perfume|flavou?r/, 7], [/ethyl ethanoate|methyl|acid derivative/, 7], [/alkanoic acid.*alkanol|carboxylic acid.*alcohol/, 9]],
  set: { a: { label: 'Acid', of: Object.fromEntries(Object.entries(AD).map(([k, x]) => [k, x[0]])), start: 'e' }, o: { label: 'Alkanol', of: Object.fromEntries(Object.entries(OL).map(([k, x]) => [k, x[0]])), start: 'e' } }, button: 'Warm the mixture', time: 1500, need: 4,
  tip: 'Concentrated sulfuric acid is the catalyst. It also takes in the water that forms.',
  model: v => ({ name: `${OL[v.o][1]} ${AD[v.a][1]}`, C: AD[v.a][2] + OL[v.o][2] }), read: (v, m) => ({ s: AD[v.a][0], t: OL[v.o][0], n: m.name, f: `C${String(m.C).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d])}H${String(2 * m.C).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d])}O₂`, w: SM[v.a + v.o] }), said: r => `You made ${r.n.toLowerCase()}. Smell: ${r.w.toLowerCase()}.`, cols: [['s', 'Acid'], ['t', 'Alkanol'], ['n', 'Ester'], ['f', 'Formula'], ['w', 'Smell']], sweep: () => Object.keys(AD).flatMap(a => Object.keys(OL).map(o => ({ a, o }))),
  decide: { title: 'Name a new ester', q: 'Propanoic acid is warmed with butan-1-ol. What is the ester called?', options: ['Propyl butanoate', 'Butyl propanoate', 'Butyl propanol', 'Propanoic butane'], right: 1, why: 'The alkanol gives the first word, which ends in -yl. The acid gives the second word, which ends in -oate.' },
  limits: 'Smell is a matter of opinion, and books describe these esters in different ways. Real mixtures reach equilibrium at about two thirds ester, so they still smell of acid. Never sniff a tube directly.',
  scene: (v, m, u, last) => {
    const t = last ? 1 : u, A = AD[v.a], O = OL[v.o]; let s = art.bench + art.beaker(60, 230, 170, 170, .7, '#8fcbe6', .7) + art.tube(122, 110, 270, .36, t > .5 ? '#f6ecc9' : '#eef4f4', 46) + art.text(242, 392, 'Hot water', 15);
    if (t > 0) for (let i = 0; i < 4; i++) { const k = last ? i / 4 : (u * 3 + i / 4) % 1; s += `<path d="M${132 + i * 9} ${96 - k * 60}q10-10 0-20t0-20" fill="none" stroke="#ffd1e2" stroke-width="4" stroke-opacity="${(1 - k).toFixed(2)}"/>`; }
    const chain = (n, x, y, dir, c) => { let d = `M${x} ${y}`, X = x, Y = y; for (let i = 1; i < n; i++) { X += 22 * dir; Y = y + (i % 2 ? 16 : 0); d += `L${X} ${Y}`; } return n < 2 ? '' : `<path d="${d}" fill="none" stroke="${c}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`; }, cx = 400, y = 250, a = '#ffb25e', b = '#7de8ff';
    /* The skeleton of the ester: acid part on the left, alkanol part on the right. */
    s += chain(A[2], cx, y, -1, a) + `<path d="M${cx - 4} ${y}v-34M${cx + 4} ${y}v-34" stroke="${a}" stroke-width="4"/>` + art.text(cx, y - 42, 'O', 20, 'middle', a, 800) + `<path d="M${cx} ${y}l22 14" stroke="#fff" stroke-width="5"/>` + art.text(cx + 32, y + 26, 'O', 20, 'middle', b, 800) + `<path d="M${cx + 42} ${y + 14}l18-12" stroke="${b}" stroke-width="5"/>` + chain(O[2], cx + 60, y + 2, 1, b);
    return s + art.text(270, 60, A[0], 19, 'start', a) + art.text(270, 88, '+ ' + O[0].toLowerCase(), 19, 'start', b) + (last ? art.text(270, 134, m.name, 24) + art.text(270, 162, 'Smells like: ' + last.w.toLowerCase(), 17) : art.text(270, 134, t ? 'Reacting . . .' : '', 18)) + art.text(400, 330, 'The ester that forms, plus water', 15, 'middle') + art.text(400, 352, 'Corners and ends are carbon atoms', 14, 'middle');
  },
  quiz: () => [
    [1, 'What two substances make an ester?', 'An alkanoic acid and an alkanol', ['An alkane and water', 'An acid and a metal', 'Two alkenes'], 'Water is the other product.', {}],
    [2, 'Which acid and alkanol make methyl ethanoate?', 'Ethanoic acid and methanol', ['Methanoic acid and ethanol', 'Ethanoic acid and ethanol', 'Methanoic acid and methanol'], 'Methyl comes from methanol and ethanoate from ethanoic acid.', { a: 'e', o: 'm' }],
    [2, 'What is the job of concentrated sulfuric acid?', 'It is a catalyst and removes water', ['It gives the smell', 'It cools the mixture', 'It is an indicator'], 'Removing water shifts the equilibrium towards the ester.', {}],
    [3, 'What is made when an ester is boiled with sodium hydroxide?', 'A sodium salt and an alkanol', ['An acid and an alkene', 'Two alkanols', 'Carbon and water'], 'This is alkaline hydrolysis, the same reaction that makes soap.', {}],
    [4, 'Which compound is an isomer of ethyl ethanoate, C₄H₈O₂?', 'Butanoic acid', ['Butan-1-ol', 'Butane', 'Ethanoic acid'], 'It has the same formula, C₄H₈O₂.', { a: 'e', o: 'e' }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
