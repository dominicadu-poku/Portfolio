(function (Kit) {
const { round, slip, art } = Kit;
const SL = { nacl: ['Sodium chloride', 'NaCl', 7, 'Strong', 'Strong'], kno3: ['Potassium nitrate', 'KNO₃', 7, 'Strong', 'Strong'], nh4cl: ['Ammonium chloride', 'NH₄Cl', 5.13, 'Strong', 'Weak'], eth: ['Sodium ethanoate', 'CH₃COONa', 8.87, 'Weak', 'Strong'], na2co3: ['Sodium carbonate', 'Na₂CO₃', 11.63, 'Weak', 'Strong'], alcl3: ['Aluminium chloride', 'AlCl₃', 2.96, 'Strong', 'Weak'] };
Kit.add({
  id: 'salts', name: 'Are salts always neutral?', subject: 'Chemistry', year: 3, code: '3.1.2.CS2', from: 'Chemistry learner material, SHS 3, Activity 2.1',
  finds: 'Dissolve salts in water and measure their pH.', wall: ['#4a3563', '#2c1e3e'],
  aim: 'Acid plus alkali gives a salt and water. So why are some salt solutions acidic and others alkaline?',
  steps: ['Dissolve each salt in pure water.', 'Read the pH.', 'Compare with the acid and base it came from.'],
  words: [[/hydrolysis/, 9], [/salts?\b.*(\bph\b|acidic|alkaline|neutral|basic)|\bph\b.*salts?/, 10], [/ammonium chloride|sodium (ethanoate|acetate)|aluminium chloride/, 7]],
  set: { s: { label: 'Salt', of: Object.fromEntries(Object.entries(SL).map(([k, x]) => [k, x[0]])), start: 'nh4cl' } }, button: 'Dissolve and read the pH', time: 1200, need: 5,
  tip: 'Each solution is 0.10 mol/dm³. Neutral is pH 7.',
  model: v => ({ pH: SL[v.s][2] }), read: (v, m) => { const x = SL[v.s]; return { s: x[0], a: x[3], b: x[4], pH: round(m.pH + slip(.04), 1), w: m.pH > 7.5 ? 'Alkaline' : m.pH < 6.5 ? 'Acidic' : 'Neutral' }; }, said: r => `${r.s} solution is ${r.w.toLowerCase()}, pH ${r.pH.toFixed(1)}.`, cols: [['s', 'Salt'], ['a', 'Acid it came from'], ['b', 'Base it came from'], ['pH', 'pH', 1], ['w', 'Solution']], sweep: () => Object.keys(SL).map(s => ({ s })),
  decide: { title: 'Explain an alkaline salt', q: 'Why is a solution of sodium ethanoate alkaline?', options: ['Ethanoate ions take H⁺ from water and leave OH⁻', 'Sodium ions turn into sodium metal', 'Ethanoate ions release H⁺', 'The salt still has NaOH mixed in'], right: 0, why: 'CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻. The ion of a weak acid holds H⁺ well. The ion of a strong acid, such as Cl⁻, does not, so NaCl stays neutral.' },
  limits: 'The pH values are worked out for pure 0.10 mol/dm³ salts at 25 °C. The value for aluminium chloride depends on the constant used. Impure salts and carbon dioxide from the air shift real readings.',
  scene: (v, m, u, last) => {
    const x = SL[v.s], t = last ? 1 : u, p = 7 + (m.pH - 7) * Math.max(0, (t - .3) / .7), S = 1 - Math.min(1, Math.max(0, t - .2) / .5); let s = art.bench + art.beaker(80, 170, 230, 230, .72, art.ph(p), .9);
    if (t < .25) s += `<path d="M150 ${Math.min(360, 100 + t * 1100)}h60l10 24h-80z" fill="#fff"/>`; else if (S > .05) s += `<path d="M${180 - 50 * S} 395q${50 * S}-${44 * S} ${100 * S} 0z" fill="#fff"/>`;
    s += '<path d="M270 350V84h100" fill="none" stroke="#1d2529" stroke-width="6"/><rect x="259" y="150" width="22" height="200" rx="11" fill="#e6eaec"/><circle cx="270" cy="350" r="11" fill="#bfe3ec"/>';
    return s + art.screen(370, 60, 160, last ? last.pH.toFixed(1) : t ? '. . .' : '7.0', 'pH meter') + art.text(370, 190, x[0], 20) + art.text(370, 218, x[1], 18) + art.text(370, 262, `${x[3]} acid + ${x[4].toLowerCase()} base`, 17) + art.strip(370, 320, p);
  },
  quiz: () => [
    [1, 'What is the pH of a sodium chloride solution?', 'About 7', ['About 1', 'About 5', 'About 12'], 'It comes from a strong acid and a strong base.', { s: 'nacl' }],
    [2, 'Which salt gives an acidic solution?', 'Ammonium chloride', ['Sodium ethanoate', 'Potassium nitrate', 'Sodium carbonate'], 'It comes from a strong acid and a weak base.', { s: 'nh4cl' }],
    [2, 'What does salt hydrolysis mean?', 'Ions of the salt react with water', ['The salt melts', 'The salt crystallises', 'Water boils away'], 'This can leave extra H⁺ or OH⁻ ions.', {}],
    [3, 'Which ion makes ammonium chloride solution acidic?', 'NH₄⁺', ['Cl⁻', 'OH⁻', 'Na⁺'], 'NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺', { s: 'nh4cl' }],
    [4, 'Why is aluminium chloride solution so acidic?', 'The small Al³⁺ ion pulls on water molecules until they release H⁺', ['Chloride ions are strong acids', 'It contains spare HCl', 'Aluminium takes OH⁻ from the air'], 'A small ion with a high charge weakens the O–H bonds in the water around it.', { s: 'alcl3' }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
