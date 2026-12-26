(function (Kit) {
const { round, slip, art } = Kit;
const P = { hcl: ['Hydrochloric acid', 57.1], hno3: ['Nitric acid', 57.1], eth: ['Ethanoic acid', 55.2] };
Kit.add({
  id: 'neutral', name: 'Heat of neutralisation', subject: 'Chemistry', year: 2, code: '2.1.1.CS1', from: 'Chemistry learner material, SHS 2, Activity 1.5',
  finds: 'Mix an acid and an alkali and measure the heat.', wall: ['#8c2f3f', '#5a1a26'],
  aim: 'Mix equal volumes of acid and sodium hydroxide in an insulated cup. How much heat does the reaction give out?',
  steps: ['Choose the acid, the concentration and the volume.', 'Mix them and read the highest temperature.', 'Plot heat against moles of water made.'],
  words: [[/(heat|enthalpy|energy).*neutrali[sz]|neutrali[sz].*(heat|enthalpy|energy|temperature)/, 11], [/enthalpy|calorimet/, 7], [/exothermic|endothermic/, 5], [/heat (given out|of reaction|change)/, 4]],
  set: { a: { label: 'Acid', of: { hcl: 'Hydrochloric acid', hno3: 'Nitric acid', eth: 'Ethanoic acid (weak)' }, start: 'hcl' }, c: { label: 'Concentration of each', min: .5, max: 2, step: .25, unit: ' mol/dm³', dp: 2, start: 1 }, V: { label: 'Volume of each', of: { 25: '25 cm³', 50: '50 cm³', 100: '100 cm³' }, start: '50' } }, hold: ['a'], button: 'Mix and read the temperature', time: 2200,
  tip: 'Both solutions start at the same temperature. Heat = mass × 4.18 × temperature rise. The table works it out in kilojoules.',
  model: v => { const n = v.c * v.V / 1000, g = 2 * v.V; return { n, dT: n * P[v.a][1] * 1000 / (g * 4.18) }; },
  read: (v, m) => { const T0 = 27, T1 = round(T0 + m.dT * .985 + slip(.15), 1); return { c: v.c, V: +v.V, T1, n: round(m.n, 4), Q: round(2 * v.V * 4.18 * (T1 - T0) / 1000, 2) }; },
  cols: [['c', 'mol/dm³', 2], ['V', 'Each, cm³'], ['T1', 'Highest, °C', 1], ['n', 'Water made, mol', 4], ['Q', 'Heat, kJ', 2]],
  x: { k: 'n', label: 'Water made, mol', name: 'moles', max: .2, step: .05, dp: 2 }, y: { k: 'Q', label: 'Heat, kJ', least: 5 },
  sweep: () => [[.5, '25'], [1, '50'], [1.5, '50'], [1, '100'], [1.5, '100'], [2, '100']].map(([c, V]) => ({ c, V })),
  found: f => `Gradient = <strong>${f.m.toFixed(1)} kJ/mol</strong>. The heat is proportional to the moles of water made.`,
  ask: { title: 'Write the enthalpy change', q: 'What is the enthalpy change of neutralisation, ΔH, from your graph? Remember the sign.', unit: 'kJ/mol', tol: .03,
    right: f => -f.m, well: (w, v) => v.a === 'eth' ? 'It is smaller than for a strong acid, because some energy is used to split up ethanoic acid molecules.' : 'The accepted value is about −57 kJ/mol. Every strong acid gives nearly the same value, because the reaction is always H⁺ + OH⁻ → H₂O.',
    work: f => `<p>Heat for one mole of water = gradient = ${f.m.toFixed(1)} kJ</p><p>The mixture gets hotter, so the reaction gives out heat and ΔH is negative: <strong>−${f.m.toFixed(1)} kJ/mol</strong></p>`,
    slips: [[f => f.m, 'The size is right. The reaction gives out heat, so ΔH needs a minus sign.']] },
  exact: v => -P[v.a][1],
  limits: 'The model assumes that the solutions have the density and heat capacity of water. Only a little heat escapes from this cup. A real cup loses more. Acids and alkalis burn skin and eyes, so wear goggles.',
  scene: (v, m, u, last) => {
    const T = last ? last.T1 : 27 + m.dT * u, lev = 40 + v.V * 1.5 * (u ? 1 : .5), warm = Math.min(1, (T - 27) / 14), by = 392; let s = art.bench;
    s += `<path d="M196 190h190l-20 ${by - 190}H216z" fill="#f4f1ea" stroke="#c9c2b4" stroke-width="3"/><path d="M212 ${by - 12 - lev}h158l-14 ${lev}H226z" fill="rgb(${190 + warm * 50},${225 - warm * 60},${240 - warm * 90})"/><path d="M186 176h210v18H186z" fill="#e3ddcf"/>`;
    s += `<rect x="318" y="40" width="14" height="310" rx="7" fill="#fff" stroke="#9aa3a6"/><rect x="322" y="${330 - (T - 20) * 11}" width="6" height="${10 + (T - 20) * 11}" fill="#d8381f"/><circle cx="325" cy="348" r="10" fill="#d8381f"/><path d="M262 60V350" stroke="#cfd4d6" stroke-width="5"/><path d="M250 350a12 8 0 0 0 24 0" fill="none" stroke="#cfd4d6" stroke-width="5"/>`;
    s += u ? `<path d="M40 356l34-52h34l34 52v50q0 10-10 10H50q-10 0-10-10z" fill="#fff" fill-opacity=".25" stroke="#fff" stroke-width="3"/>` : `<path d="M40 356l34-52h34l34 52v50q0 10-10 10H50q-10 0-10-10z" fill="#fff" fill-opacity=".25" stroke="#fff" stroke-width="3"/><path d="M44 ${396 - v.V * .4}h94v${20 + v.V * .4}H50q-6 0-6-6z" fill="#ffe1ea"/>`;
    return s + art.text(91, 290, u ? 'Empty' : `Acid, ${v.V} cm³`, 16, 'middle') + art.text(176, 180, u ? 'Mixture' : 'Sodium hydroxide', 16, 'end') + art.screen(430, 60, 140, `${T.toFixed(1)} °C`, last ? 'Highest reading' : 'Thermometer') + art.screen(430, 170, 140, `+${(T - 27).toFixed(1)} °C`, 'Rise from 27.0 °C');
  },
  quiz: pick => { const dT = pick([5, 6.5, 10]), g = pick([100, 200]), Qk = g * 4.18 * dT / 1000; return [
    [1, 'What does a negative ΔH tell you?', 'The reaction gives out heat', ['The reaction takes in heat', 'The reaction is very slow', 'No heat is exchanged'], 'Heat leaves the reacting substances, so the reaction is exothermic.', {}],
    [2, `${g} g of solution warms by ${dT} °C. How much heat is given out? (c = 4.18 J/g °C)`, `${Qk.toFixed(2)} kJ`, [`${(Qk * 1000).toFixed(0)} kJ`, `${(Qk / 2).toFixed(2)} kJ`, `${(g * dT / 1000).toFixed(2)} kJ`], `Heat = ${g} × 4.18 × ${dT} = ${(Qk * 1000).toFixed(0)} J = ${Qk.toFixed(2)} kJ.`, {}],
    [2, 'Why is an insulated cup used and not a metal beaker?', 'Less heat escapes, so the result is more accurate', ['It makes the reaction faster', 'Metal gives out extra heat', 'It keeps the acid from evaporating'], 'Lost heat makes the temperature rise too small.', {}],
    [3, 'The volumes of both solutions are doubled at the same concentration. What happens to the temperature rise?', 'It stays about the same', ['It doubles', 'It halves', 'It becomes four times bigger'], 'Twice the heat is given out, but it warms twice the mass of solution.', { V: '100' }],
    [4, 'Why does ethanoic acid give out less heat for each mole of water than hydrochloric acid?', 'Some energy is used to ionise the ethanoic acid', ['It makes less water for each mole', 'It is not an acid', 'It has a higher concentration of H⁺'], 'Ethanoic acid is weak, so most of its molecules must first split into ions.', { a: 'eth' }]
  ]; }
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
