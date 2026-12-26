(function (Kit) {
const { round, slip, art } = Kit;
const AL = { me: ['Methanol', 32, 726, 1], et: ['Ethanol', 46, 1367, 2], pr: ['Propan-1-ol', 60, 2021, 3], bu: ['Butan-1-ol', 74, 2676, 4] };
Kit.add({
  id: 'alkfuel', name: 'Energy from burning alcohols', subject: 'Chemistry', year: 2, code: '2.1.1.CS1', from: 'Chemistry learner material, SHS 2, Activity 1.5',
  finds: 'Burn a fuel under water and find its heat of combustion.', wall: ['#7a3a1d', '#4b2310'],
  aim: 'Burn some alcohol under a can of water. How much energy does one mole of the fuel give?',
  steps: ['Choose a fuel.', 'Burn different masses and read the temperature rise.', 'Use the gradient to find the heat per mole.'],
  words: [[/combustion/, 8], [/burn(ing|s)?\b/, 5], [/\bfuels?\b/, 6], [/enthalp|heat of (combustion|reaction)/, 7], [/exothermic/, 6], [/spirit (lamp|burner)/, 9], [/energy (from|in).*(alcohol|alkanol|fuel)/, 8]],
  set: { a: { label: 'Fuel', of: Object.fromEntries(Object.entries(AL).map(([k, x]) => [k, x[0]])), start: 'et' }, m: { label: 'Fuel burned', min: .2, max: 1.2, step: .1, unit: ' g', dp: 1, start: .6 } }, hold: ['a'], button: 'Light the burner', time: 1500,
  tip: 'The can holds 200 g of water. Heat gained = 200 × 4.18 × temperature rise, in joules.',
  model: v => { const [, M, H] = AL[v.a]; return { dT: .6 * v.m / M * H * 1000 / 836 }; }, read: (v, m) => ({ fuel: AL[v.a][0], m: v.m, dT: round(m.dT + slip(.3), 1) }), cols: [['fuel', 'Fuel'], ['m', 'Fuel burned, g', 1], ['dT', 'Temperature rise, °C', 1]],
  x: { k: 'm', label: 'Mass of fuel burned, g', name: 'fuel mass', max: 1.4, step: .2, dp: 1 }, y: { k: 'dT', label: 'Temperature rise, °C', max: 35, step: 5 }, sweep: () => [.2, .4, .6, .8, 1, 1.2].map(m => ({ m })),
  found: f => `Gradient = <strong>${f.m.toFixed(1)} °C per gram</strong>`,
  ask: { title: 'Find the heat of combustion', q: v => `One mole of ${AL[v.a][0].toLowerCase()} is ${AL[v.a][1]} g. How much heat did the water gain for <strong>each mole</strong> of fuel?`, unit: 'kJ/mol', tol: .05, right: (f, v) => .836 * f.m * AL[v.a][1], well: (w, v) => `The data-book value is ${AL[v.a][2]} kJ/mol. Much of the heat here went into the air and the can.`,
    work: (f, v) => `<p>Heat for 1 g = 200 × 4.18 × ${f.m.toFixed(2)} = ${(836 * f.m / 1000).toFixed(2)} kJ</p><p>Heat for 1 mole = ${(836 * f.m / 1000).toFixed(2)} × ${AL[v.a][1]} = <strong>${(.836 * f.m * AL[v.a][1]).toFixed(0)} kJ/mol</strong></p>`, slips: [[(f, v) => 836 * f.m * AL[v.a][1], 'That is in joules. Divide by 1000 for kilojoules.'], [f => .836 * f.m, 'That is the heat for one gram. Multiply by the mass of one mole.']] },
  exact: v => .6 * AL[v.a][2],
  limits: 'Exactly 60% of the heat reaches the water here. In a real lab the share changes with draughts, soot and the height of the can. The combustion itself has a negative enthalpy change because heat is given out.',
  scene: (v, m, u, last) => {
    const t = last ? 1 : u, T = 25 + (last ? last.dT : m.dT * t); let s = art.bench + '<path d="M150 416V230M390 416V230M140 230h260" stroke="#8a9097" stroke-width="9" fill="none"/><path d="M190 100v126h160V100" fill="#c9ced1"/><path d="M196 124h148v96H196z" fill="#7fc3de"/><path d="M184 100h172" stroke="#e6eaec" stroke-width="6"/>';
    s += '<path d="M300 40v150" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="M300 190V' + (180 - (T - 20) * 2.4) + '" stroke="#d8322a" stroke-width="5"/><circle cx="300" cy="194" r="9" fill="#d8322a"/>';
    if (u > 0 && !last) s += `<path d="M270 318q-30-30 0-${74 + 8 * Math.sin(u * 60)} 30 ${44} 0 ${74 + 8 * Math.sin(u * 60)}z" fill="#ff9a3c"/><path d="M270 318q-12-16 0-36 12 20 0 36z" fill="#7db7ff"/>`;
    s += '<path d="M262 318h16v24h-16z" fill="#e6eaec"/><path d="M225 350q45-22 90 0v66h-90z" fill="#dfeef2" fill-opacity=".5" stroke="#fff" stroke-width="3"/><path d="M229 382h82v32h-82z" fill="#b98adf" fill-opacity=".8"/>' + art.text(270, 405, AL[v.a][0], 14, 'middle', '#fff', 700);
    return s + art.screen(430, 80, 140, T.toFixed(1) + ' °C', 'Water') + art.screen(430, 200, 140, '−' + (v.m * t).toFixed(1) + ' g', 'Fuel mass change') + (last ? art.text(500, 320, `Rise ${last.dT.toFixed(1)} °C`, 20, 'middle') : '');
  },
  quiz: () => [
    [1, 'What type of reaction is combustion?', 'Exothermic', ['Endothermic', 'Neutralisation', 'Reversible'], 'It gives heat to the surroundings.', {}],
    [2, '200 g of water warms by 10 °C. How much heat did it gain? (c = 4.18 J/g °C)', '8.36 kJ', ['2.0 kJ', '83.6 kJ', '0.84 kJ'], '200 × 4.18 × 10 = 8360 J.', {}],
    [2, 'Why is the result in this experiment lower than the data-book value?', 'Some heat warms the air and the can', ['The fuel is too pure', 'Water gains heat from the room', 'The thermometer cools the flame'], 'Only part of the heat reaches the water.', {}],
    [3, 'What happens to the heat of combustion as the carbon chain gets longer?', 'It increases by a similar amount for each CH₂', ['It decreases', 'It stays the same', 'It halves each time'], 'Each extra CH₂ group makes more CO₂ and H₂O when it burns.', { a: 'bu' }],
    [4, 'Burning 0.02 mol of a fuel gives 26 kJ. What is its enthalpy of combustion?', '−1300 kJ/mol', ['+1300 kJ/mol', '−0.52 kJ/mol', '−520 kJ/mol'], '26 ÷ 0.02 = 1300, and the sign is negative because heat is given out.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
