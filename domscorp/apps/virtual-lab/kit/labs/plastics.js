(function (Kit) {
const { round, slip, art } = Kit;
const PL = { pp: ['Poly(propene), PP', .905, '#e8a13a', 'Bottle caps, buckets'], ldpe: ['Low-density poly(ethene), LDPE', .92, '#dfe8ee', 'Water sachets, bags'], hdpe: ['High-density poly(ethene), HDPE', .955, '#5fae8a', 'Jerrycans, bottles'], ps: ['Poly(styrene), PS', 1.05, '#f3f3f3', 'Cups, takeaway packs'], pvc: ['Poly(vinyl chloride), PVC', 1.35, '#8f98a8', 'Water pipes'], x: ['Plastic X', .955, '#d86a8a', 'Unknown'] };
Kit.add({
  id: 'plastics', name: 'Sort plastics by floating', subject: 'Chemistry', year: 3, code: '3.3.2.CS2', from: 'Chemistry learner material, SHS 3, Activity 7.4 (the floating test is our own)',
  finds: 'Use liquids of different density to identify a plastic.', wall: ['#1f4f6b', '#112f41'],
  aim: 'Recycling centres must sort plastics that look alike. Can floating and sinking tell them apart?',
  steps: ['Choose a plastic.', 'Change the density of the liquid until it just floats.', 'Identify Plastic X.'],
  words: [[/plastics?/, 9], [/polymers?|polymeri[sz]/, 8], [/poly\(?(ethene|ethylene|propene|styrene|vinyl)|polythene|\bpvc\b|\bhdpe\b/, 10], [/recycl/, 8], [/thermoplastic|thermoset/, 9]],
  set: { p: { label: 'Plastic', of: Object.fromEntries(Object.entries(PL).map(([k, x]) => [k, x[0]])), start: 'ldpe' }, d: { label: 'Density of the liquid', min: .88, max: 1.44, step: .01, unit: ' g/cm³', dp: 2, start: 1 } }, button: 'Drop the plastic in', time: 1300, need: 5,
  tip: 'Alcohol and water mixtures are below 1.00 g/cm³. Salt water is above.',
  model: v => ({ up: v.d > PL[v.p][1] }), read: (v, m) => ({ n: PL[v.p][0].split(', ').pop(), d: v.d, r: m.up ? 'Floats' : 'Sinks' }), said: r => `${r.n} ${r.r.toLowerCase()} in a liquid of ${r.d.toFixed(2)} g/cm³.`, cols: [['n', 'Plastic'], ['d', 'Liquid, g/cm³', 2], ['r', 'Result']], sweep: () => Object.keys(PL).flatMap(p => [.91, .94, 1, 1.2].map(d => ({ p, d }))),
  decide: { title: 'Identify Plastic X', q: 'Find the densities between which Plastic X goes from sinking to floating. Which plastic behaves the same way?', options: ['PP', 'LDPE', 'HDPE', 'PVC'], right: 2, why: 'Plastic X sinks at 0.95 g/cm³ and floats at 0.96 g/cm³. HDPE does the same. LDPE already floats at 0.93.' },
  limits: 'Each plastic has one density here. Real plastics cover a range, and fillers, dyes, labels and trapped air bubbles change the result. Foamed poly(styrene) floats because it is mostly air.',
  scene: (v, m, u, last) => {
    const P = PL[v.p], t = last ? 1 : u, sf = 160, end = m.up ? sf + 34 * Math.max(0, 1 - (v.d - P[1]) * 4) : 356, y = !t ? 80 : t < .3 ? 80 + (sf + 40 - 80) * t / .3 : sf + 40 + (end - sf - 40) * (t - .3) / .7, h = (v.d - .88) / .56; let s = art.bench + `<rect x="92" y="${sf}" width="256" height="236" rx="8" fill="rgb(${Math.round(190 - 70 * h)},${Math.round(225 - 45 * h)},${Math.round(240 - 25 * h)})" fill-opacity=".85"/><path d="M90 110v276q0 14 14 14h232q14 0 14-14V110" fill="none" stroke="#fff" stroke-width="5"/>`;
    s += `<g transform="translate(220 ${y.toFixed(1)}) rotate(${(t * 20 - 10).toFixed(1)})"><rect x="-44" y="-15" width="88" height="30" rx="8" fill="${P[2]}" stroke="#1d2529" stroke-width="2"/></g>`;
    return s + art.text(390, 130, P[0].split(', ').pop(), 26) + art.text(390, 156, P[3], 15) + art.text(390, 210, 'Liquid', 16) + art.text(390, 238, `${v.d.toFixed(2)} g/cm³`, 22) + art.text(390, 262, v.d < .995 ? 'alcohol and water' : v.d < 1.005 ? 'pure water' : 'salty water', 15) + (last ? art.text(390, 320, last.r, 26) : '');
  },
  quiz: () => [
    [1, 'What is a polymer?', 'A very long molecule made of many small units', ['A mixture of metals', 'A small gas molecule', 'A type of salt'], 'The small units are called monomers.', {}],
    [2, 'What is the monomer of poly(ethene)?', 'Ethene', ['Ethane', 'Ethanol', 'Propene'], 'The C=C bond opens and the units join.', { p: 'ldpe' }],
    [2, 'Which plastic sinks in pure water?', 'PVC', ['PP', 'LDPE', 'HDPE'], 'Its density is above 1.00 g/cm³.', { p: 'pvc', d: 1 }],
    [3, 'What else is made when nylon forms from its monomers?', 'Small molecules such as water', ['Oxygen gas', 'Nothing else', 'Metal ions'], 'Nylon is a condensation polymer. Poly(ethene) is an addition polymer.', {}],
    [4, 'Why is HDPE denser than LDPE?', 'Its chains have few branches and pack closely', ['It contains chlorine', 'It has shorter chains', 'It contains metal'], 'Branches keep the chains of LDPE apart.', { p: 'hdpe' }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
