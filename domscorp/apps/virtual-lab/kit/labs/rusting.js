(function (Kit) {
const { round, slip, art } = Kit;
const RU = { both: ['Tap water, open to air', 1, 'Water', 'Air'], boiled: ['Boiled water under oil', 0, 'Water', 'No air'], dry: ['Dry air with calcium chloride', 0, 'No water', 'Air'], salt: ['Salt water, open to air', 2.6, 'Salt water', 'Air'], paint: ['Painted nail in tap water', .03, 'Kept out', 'Kept out'], zinc: ['Zinc-coated nail in tap water', 0, 'Water', 'Air'] };
Kit.add({
  id: 'rusting', name: 'Why does iron rust?', subject: 'Chemistry', year: 3, code: '3.1.2.CS4', from: 'Chemistry learner material, SHS 3, Activity 4.20',
  finds: 'Leave nails in different tubes and see which ones rust.', wall: ['#5c3b25', '#392315'],
  aim: 'Put iron nails in six different tubes and wait. What does iron need before it can rust?',
  steps: ['Set the number of days.', 'Weigh the rust in every tube.', 'Find what the rusty tubes have in common.'],
  words: [[/\brust(s|ing|y)?\b/, 10], [/corro(sion|de)/, 9], [/galvani[sz]/, 9], [/protect.*iron|iron.*(water|air|nail)/, 7]],
  set: { c: { label: 'Tube', of: Object.fromEntries(Object.entries(RU).map(([k, x]) => [k, x[0]])), start: 'both' }, d: { label: 'Days', min: 0, max: 14, step: 1, start: 7 } }, button: 'Wait, then weigh the rust', time: 1500, need: 5,
  tip: 'Boiling drives air out of water, and the oil stops it from getting back in.',
  model: v => ({ r: 6 * RU[v.c][1] * v.d }), read: (v, m) => { const r = Math.max(0, m.r ? round(m.r + slip(2), 0) : 0); return { n: RU[v.c][0], w: RU[v.c][2], a: RU[v.c][3], d: v.d, r }; }, said: r => `${r.n}: ${r.r ? r.r + ' mg of rust' : 'no rust'} after ${r.d} days.`, cols: [['n', 'Tube'], ['w', 'Water?'], ['a', 'Air?'], ['d', 'Days'], ['r', 'Rust, mg']], sweep: v => Object.keys(RU).map(c => ({ c, d: v.d || 7 })),
  decide: { title: 'What does iron need to rust?', q: 'Compare the tubes that rusted with those that did not.', options: ['Water only', 'Oxygen only', 'Both water and oxygen', 'Salt'], right: 2, why: 'The boiled water tube has no oxygen and the dry tube has no water. Neither rusts. Salt only makes rusting faster, because its ions help the solution to conduct.' },
  limits: 'Rust grows at a steady rate here, and the amounts are made up for this activity. Zinc protects iron even when it is scratched, because zinc is oxidised first. In time the zinc wears away.',
  scene: (v, m, u, last) => {
    const t = last ? 1 : u, x = RU[v.c], k = Math.min(1, m.r * t / 90), dry = v.c === 'dry', oil = v.c === 'boiled'; let s = art.bench + '<path d="M120 300h220v16H120z" fill="#a5672f"/><path d="M126 300v116h14V300zM320 300v116h14V300z" fill="#8a5426"/>' + art.tube(185, 70, 330, dry ? .14 : .68, dry ? '#f4f4ee' : v.c === 'salt' ? '#cfe3d8' : '#bfe0ec', 90) + (oil ? '<rect x="187" y="152" width="86" height="26" fill="#e8c84a"/>' : '') + (dry || oil ? '<rect x="196" y="56" width="68" height="30" rx="5" fill="#a5672f"/>' : '');
    const nail = v.c === 'paint' ? '#2f7fd0' : v.c === 'zinc' ? '#d5dde0' : '#8b9499'; s += `<g transform="translate(230 ${dry ? 332 : 362}) rotate(6)"><path d="M-7-150h14V-14L0 4-7-14z" fill="${nail}"/><path d="M-17-160h34v12h-34z" fill="${nail}"/>`; for (let i = 0; i < 34 * k; i++) s += `<circle cx="${-7 + (i * 11) % 15}" cy="${-140 + (i * 53) % 130}" r="${3 + 5 * k * ((i * 7) % 5) / 5}" fill="${i % 3 ? '#b5501f' : '#8d3a14'}"/>`; s += '</g>';
    if (k > .15) s += `<ellipse cx="230" cy="388" rx="${26 * Math.min(1, k + .3)}" ry="7" fill="#a8481b"/>`;
    return s + art.text(360, 120, x[0].split(/,? (?=open|under|with|in )/)[0], 20) + art.text(360, 146, x[0].match(/(open|under|with|in ).*/)[0], 17) + art.text(360, 200, `Day ${Math.round(v.d * t)}`, 24) + art.text(360, 246, last ? last.r ? `${last.r} mg of rust` : 'No rust' : '', 21) + (oil ? art.text(360, 290, 'The yellow layer is oil', 15) : dry ? art.text(360, 370, 'Calcium chloride takes in water', 15) : '');
  },
  quiz: () => [
    [1, 'What is rust?', 'Hydrated iron(III) oxide', ['Iron(II) chloride', 'Iron carbonate', 'Pure iron'], 'It forms when iron reacts with oxygen and water.', {}],
    [2, 'Why does painting stop iron from rusting?', 'It keeps out air and water', ['It makes iron heavier', 'It turns iron into steel', 'It cools the iron'], 'Rusting starts again if the paint is scratched.', { c: 'paint' }],
    [2, 'Why do cars rust faster near the sea?', 'Salt in the air speeds up rusting', ['There is more oxygen', 'It is always colder', 'Sand is acidic'], 'Salt water conducts better than fresh water.', { c: 'salt' }],
    [3, 'Why does zinc protect iron even when scratched?', 'Zinc is more reactive, so it is oxidised first', ['Zinc is less reactive', 'Zinc is harder', 'Zinc dissolves the rust'], 'This is called sacrificial protection.', { c: 'zinc' }],
    [4, 'What happens to iron atoms when rusting begins?', 'They lose electrons and become Fe²⁺', ['They gain electrons', 'They become Fe⁻', 'They turn into zinc'], 'Fe → Fe²⁺ + 2e⁻. Oxygen and water take the electrons.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
