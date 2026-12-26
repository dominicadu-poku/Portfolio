(function (Kit) {
const { round, slip, art } = Kit;
const VA = [['VO₂⁺', 5, '#f0cf3a', 'Yellow'], ['VO²⁺', 4, '#2f8fe0', 'Blue'], ['V³⁺', 3, '#3f9a5a', 'Green'], ['V²⁺', 2, '#8a5cc0', 'Violet']], mix = (a, b, k) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return `rgb(${A.map((x, i) => Math.round(x + (B[i] - x) * k)).join()})`; }, col = o => { const x = Math.max(0, Math.min(3, 5 - o)), i = Math.min(2, Math.floor(x)); return mix(VA[i][2], VA[i + 1][2], x - i); };
Kit.add({
  id: 'vanadium', name: 'One metal, four colours', subject: 'Chemistry', year: 3, code: '3.2.1.CS1', from: 'Chemistry learner material, SHS 3, transition elements (the activity is our own)',
  finds: 'Add zinc to vanadium and watch its oxidation state fall.', wall: ['#3d3d52', '#242433'],
  aim: 'Transition metals can have several oxidation states. Add zinc to a yellow vanadium solution and see how many colours you can find.',
  steps: ['Start with no zinc.', 'Add zinc a little at a time.', 'Match each colour with an oxidation state.'],
  words: [[/vanadium/, 10], [/oxidation (states?|numbers?)/, 9], [/variable oxidation/, 10], [/transition (metals?|elements?)/, 7], [/coloured ions|colou?rs? of (transition|metal)/, 7]],
  set: { z: { label: 'Zinc added', min: 0, max: 2, step: .125, unit: ' mmol', dp: 2, start: 0 } }, button: 'Add the zinc and shake', time: 1400, need: 5,
  tip: 'The flask holds 1.00 mmol of vanadium. Each zinc atom gives away two electrons.',
  model: v => ({ o: Math.max(2, 5 - 2 * v.z) }), read: (v, m) => { const w = 5 - m.o, i = Math.round(w), pure = Math.abs(w - i) < .05; return { z: v.z, o: m.o, c: pure ? VA[i][3] : 'Mixed', n: pure ? VA[i][0] : `${VA[Math.floor(w)][0]} and ${VA[Math.ceil(w)][0]}` }; }, said: r => `${r.c === 'Mixed' ? 'A mixed colour' : r.c}: ${r.n}.`, cols: [['z', 'Zinc, mmol', 2], ['o', 'Average oxidation state', 2], ['c', 'Colour'], ['n', 'Ion']],
  sweep: () => [0, .25, .5, .75, 1, 1.25, 1.5, 2].map(z => ({ z })),
  ask: { title: 'Count the electrons', q: 'How many mmol of zinc change 1.00 mmol of vanadium from the yellow ion to the <strong>violet</strong> ion?', unit: 'mmol', tol: .02, right: () => 1.5, well: () => 'Vanadium gains three electrons for each atom, and each zinc atom gives two.', work: () => '<p>Vanadium goes from +5 to +2, so each atom gains 3 electrons. That is 3.00 mmol of electrons.</p><p>Each zinc atom gives 2 electrons: 3.00 ÷ 2 = <strong>1.50 mmol</strong></p>', slips: [[() => 3, 'That is the number of electrons. Each zinc atom gives two.'], [() => .5, 'That reaches the blue ion. Keep going to violet.']] },
  exact: () => 1.5,
  limits: 'All the zinc reacts with vanadium here. In a real flask some zinc reacts with the acid and gives off hydrogen, so you need extra. Air also slowly turns the violet ion back to green.',
  scene: (v, m, u, last) => {
    const t = last ? 1 : u, o = Math.max(2, 5 - 2 * v.z * t), sh = !last && u > 0 ? 6 * Math.sin(u * 60) : 0; let s = art.bench + `<g transform="rotate(${sh} 190 400)"><path d="M98 384l64-150h56l64 150q4 18-14 18H112q-18 0-14-18z" fill="${last || u ? col(o) : v.z ? col(5) : col(5)}"/><path d="M160 130v94l-76 164q-4 22 18 22h176q22 0 18-22l-76-164v-94M150 130h80" fill="none" stroke="#fff" stroke-width="5"/>`;
    const left = v.z * (1 - t) * 6 + (last ? Math.max(0, v.z - 1.5) * 6 : 0); for (let i = 0; i < Math.ceil(left); i++) s += `<path d="M${130 + (i * 29) % 120} ${392 - (i % 3) * 7}l12-6 8 8-12 6z" fill="#c3ccd2"/>`; s += '</g>';
    VA.forEach((x, i) => { const near = last && Math.abs(o - x[1]) < .3; s += `<rect x="350" y="${70 + i * 66}" width="52" height="48" rx="8" fill="${x[2]}"${near ? ' stroke="#fff" stroke-width="5"' : ''}/>` + art.text(418, 91 + i * 66, `+${x[1]}`, 21) + art.text(418, 112 + i * 66, `${x[0]}, ${x[3].toLowerCase()}`, 15); });
    return s + art.text(190, 60, `${v.z.toFixed(2)} mmol of zinc`, 20, 'middle') + (last ? art.text(190, 92, `Average state +${o.toFixed(2)}`, 17, 'middle') : art.text(190, 92, '1.00 mmol of vanadium', 16, 'middle')) + art.text(350, 366, 'Oxidation states of vanadium', 15);
  },
  quiz: () => [
    [1, 'What is a typical property of transition elements?', 'They have more than one oxidation state', ['They are all gases', 'They never form ions', 'They have one colour only'], 'Iron, copper and vanadium all show this.', {}],
    [2, 'What is the oxidation state of vanadium in VO₂⁺?', '+5', ['+1', '+2', '+4'], 'V + 2(−2) = +1, so V is +5.', { z: 0 }],
    [2, 'What does zinc do to the vanadium?', 'It reduces it', ['It oxidises it', 'It dissolves it', 'Nothing'], 'Zinc gives electrons to the vanadium ions.', { z: .5 }],
    [3, 'What is the oxidation state of manganese in MnO₄⁻?', '+7', ['+4', '+2', '−1'], 'Mn + 4(−2) = −1, so Mn is +7.', {}],
    [4, 'Why can transition elements have many oxidation states?', 'Their 3d and 4s electrons have similar energies', ['They have no outer electrons', 'They have very large nuclei', 'Their 1s electrons are easy to remove'], 'Different numbers of these electrons can take part in bonding.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
