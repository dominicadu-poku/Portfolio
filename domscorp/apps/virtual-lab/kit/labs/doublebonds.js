(function (Kit) {
const { round, slip, art } = Kit;
const UN = { hexane: ['Hexane', 0], hexene: ['Hex-1-ene', 1], limonene: ['Limonene (from citrus peel)', 2], linolenic: ['Linolenic acid (from plant oil)', 3] };
Kit.add({
  id: 'doublebonds', name: 'Count the double bonds', subject: 'Chemistry', year: 2, code: '2.3.1.CS1', from: 'Chemistry learner material, SHS 2, Activity 8.8 (the counting activity is our own)',
  finds: 'Use bromine to count the C=C bonds in a molecule.', wall: ['#7a4a16', '#4a2c0b'],
  aim: 'Each C=C bond takes up one bromine molecule and the orange colour disappears. How many C=C bonds does each molecule have?',
  steps: ['Choose a compound and an amount.', 'Add bromine until the colour stays.', 'Use the gradient to count the double bonds.'],
  words: [[/double bonds?|c ?= ?c/, 9], [/unsaturat/, 9], [/bromine (water|test)/, 7], [/multiple bonds?|triple bond|pi bond|sigma/, 8], [/addition reaction/, 8]],
  set: { c: { label: 'Compound', of: Object.fromEntries(Object.entries(UN).map(([k, x]) => [k, x[0]])), start: 'hexene' }, n: { label: 'Amount', min: .5, max: 5, step: .5, unit: ' mmol', dp: 1, start: 2 } }, hold: ['c'], button: 'Add bromine', time: 1400,
  tip: 'The bromine solution is 0.50 mol/dm³, so 2.0 cm³ of it holds 1 mmol of Br₂.',
  model: v => ({ V: 2 * UN[v.c][1] * v.n }), read: (v, m) => ({ c: UN[v.c][0].split(' (')[0], n: v.n, V: Math.max(.05, round(m.V + slip(.15), 2)) }), cols: [['c', 'Compound'], ['n', 'Amount, mmol', 1], ['V', 'Bromine used, cm³', 2]],
  x: { k: 'n', label: 'Amount of compound, mmol', name: 'amount', max: 5.5, step: 1 }, y: { k: 'V', label: 'Bromine solution used, cm³', least: 10 }, sweep: () => [.5, 1, 2, 3, 4, 5].map(n => ({ n })),
  found: f => `Gradient = <strong>${Math.abs(f.m).toFixed(2)} cm³ per mmol</strong>`,
  ask: { title: 'Count the C=C bonds', q: 'How many C=C bonds are there in one molecule of <strong>your compound</strong>?', unit: 'double bonds', tol: 0, abs: .001, right: f => Math.round(f.m / 2), well: w => w ? 'Food scientists use this idea to compare oils.' : 'Hexane is saturated, so it does not react with bromine in the dark.',
    work: f => `<p>Bromine per mmol = ${Math.abs(f.m).toFixed(2)} cm³ × 0.50 mmol/cm³ = ${Math.abs(f.m / 2).toFixed(2)} mmol</p><p>One Br₂ adds to one C=C, so there are <strong>${Math.abs(Math.round(f.m / 2))}</strong> double bonds in each molecule.</p>`, slips: [[f => Math.round(f.m) || Infinity, 'That is the volume for each mmol. Each cm³ holds only 0.50 mmol of bromine.']] },
  exact: v => UN[v.c][1], close: .001,
  limits: 'Only C=C bonds react here, one bromine for each. Bromine is dissolved in an organic solvent and the tube is kept in the dark, because light makes bromine react with alkanes too. The chain in the picture is simplified. Bromine is very harmful.',
  scene: (v, m, u, last) => {
    const t = last ? 1 : u, V = (last ? last.V : m.V * t); let s = art.bench + '<path d="M110 416V30M70 412h160" stroke="#8a9097" stroke-width="10"/><path d="M110 70h84" stroke="#8a9097" stroke-width="7"/>' + `<rect x="186" y="24" width="22" height="200" fill="#fff" fill-opacity=".25" stroke="#fff" stroke-width="3"/><rect x="188" y="${26 + V * 6}" width="18" height="${196 - V * 6}" fill="#e8872a"/><path d="M197 224v24M185 234h24" stroke="#fff" stroke-width="5"/>`;
    if (t > 0 && t < 1) s += `<circle cx="197" cy="${256 + (t * 500) % 60}" r="4" fill="#e8872a"/>`; s += `<path d="M156 384l24-74h34l24 74q2 20-14 20h-54q-16 0-14-20z" fill="${last ? '#f3b271' : '#eef4f4'}" fill-opacity=".92"/><path d="M179 262v42l-34 90q-2 16 12 16h80q14 0 12-16l-34-90v-42M172 262h50" fill="none" stroke="#fff" stroke-width="4"/>`;
    const k = UN[v.c][1]; for (let i = 0; i < 6; i++) { const X = 330 + i * 40, Y = 330 + (i % 2 ? -24 : 0), nx = X + 40, ny = 330 + (i % 2 ? 0 : -24); if (i < 5) { s += `<path d="M${X} ${Y}L${nx} ${ny}" stroke="#fff" stroke-width="4"/>`; if (i % 2 === 0 && i / 2 < k) s += last ? art.text(X, Y + 30, 'Br', 16, 'middle', '#ffb25e', 800) + art.text(nx, ny - 14, 'Br', 16, 'middle', '#ffb25e', 800) : `<path d="M${X + 4} ${Y + 10}L${nx - 2} ${ny + 12}" stroke="#fff" stroke-width="4"/>`; } }
    return s + art.text(300, 70, UN[v.c][0], 19) + art.text(300, 98, v.n.toFixed(1) + ' mmol', 17) + art.screen(300, 130, 190, V.toFixed(2) + ' cm³', 'Bromine used') + art.text(430, 262, k ? last ? 'Bromine has added across C=C' : 'Part of the carbon chain' : 'No C=C bonds', 16, 'middle');
  },
  quiz: () => [
    [1, 'What does unsaturated mean?', 'The molecule has a C=C or C≡C bond', ['The molecule has no hydrogen', 'The liquid can dissolve more', 'The molecule has an OH group'], 'It can take up more atoms by addition.', {}],
    [2, 'What is made when bromine adds to ethene?', '1,2-dibromoethane', ['Bromoethane', 'Ethane', 'Ethanol'], 'One bromine atom joins each carbon.', { c: 'hexene' }],
    [2, 'What is in a C=C double bond?', 'One sigma bond and one pi bond', ['Two sigma bonds', 'Two pi bonds', 'One ionic bond'], 'The pi bond breaks in addition reactions.', {}],
    [3, 'How many moles of H₂ does one mole of a molecule with two C=C bonds take up?', '2', ['1', '4', '6'], 'Each C=C takes one H₂.', { c: 'limonene' }],
    [4, 'What is the hybridisation of each carbon in C=C?', 'sp²', ['sp', 'sp³', 'sp³d'], 'Each carbon has three directions at 120°.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
