(function (Kit) {
const { round, slip, art } = Kit;
const FA = { alk: ['Alkanes', [['Methane', 16, -162], ['Ethane', 30, -89], ['Propane', 44, -42], ['Butane', 58, -1], ['Pentane', 72, 36], ['Hexane', 86, 69]]], hyd: ['Hydrides of group 16', [['Water', 18, 100], ['Hydrogen sulfide', 34, -60], ['Hydrogen selenide', 81, -41], ['Hydrogen telluride', 130, -2]]], ol: ['Alkanols', [['Methanol', 32, 65], ['Ethanol', 46, 78], ['Propan-1-ol', 60, 97], ['Butan-1-ol', 74, 118], ['Pentan-1-ol', 88, 138]]] }, it = v => { const l = FA[v.f][1]; return l[Math.min(l.length, v.n) - 1]; };
Kit.add({
  id: 'boilpoint', name: 'Boiling points and forces', subject: 'Chemistry', year: 1, code: '1.2.2.CS2', from: 'Chemistry learner material, SHS 1, intermolecular forces (the data activity is our own)',
  finds: 'Boil liquids and find which molecules hold on tightly.', wall: ['#2b5275', '#1a334a'],
  aim: 'Boil members of one family of molecules. How does size change the boiling point, and why is water strange?',
  steps: ['Choose a family.', 'Boil each member.', 'Compare the pattern with water.'],
  words: [[/intermolecular/, 10], [/hydrogen bond/, 10], [/van der waals|london force|dipole/, 9], [/boiling point/, 7], [/why.*water.*boil/, 5]],
  set: { f: { label: 'Family', of: Object.fromEntries(Object.entries(FA).map(([k, x]) => [k, x[0]])), start: 'hyd' }, n: { label: 'Member', min: 1, max: 6, step: 1, unit: '', start: 1 } }, hold: ['f'], curve: true, need: 4, button: 'Boil it',
  tip: 'Member 1 is the smallest molecule. If the family has fewer members, the last one is used.',
  model: v => { const [n, M, T] = it(v); return { n, M, T }; }, read: (v, m) => ({ nm: m.n, M: m.M, T: m.T }), cols: [['nm', 'Substance'], ['M', 'Molar mass, g/mol'], ['T', 'Boiling point, °C']],
  x: { k: 'M', label: 'Molar mass, g/mol', name: 'member', max: 140, step: 20 }, y: { k: 'T', label: 'Boiling point, °C', min: -200, max: 160, step: 60 }, sweep: v => FA[v.f][1].map((x, i) => ({ n: i + 1 })),
  found: (f, v) => v.f === 'hyd' ? 'From hydrogen sulfide to hydrogen telluride, the boiling point rises with size. <strong>Water</strong> breaks the pattern: it boils about 180 °C higher than its size suggests.' : v.f === 'ol' ? 'Alkanols boil much higher than alkanes of the same mass, because their OH groups form <strong>hydrogen bonds</strong>.' : 'Larger molecules have more electrons, so the <strong>forces between them</strong> are stronger and they boil at higher temperatures.',
  decide: { title: 'Why is water different?', q: 'Water is the smallest of the group 16 hydrides, yet it boils at the highest temperature. Why?', options: ['Its molecules are held together by hydrogen bonds', 'Its O–H bonds break when it boils', 'It is the heaviest molecule', 'It is an ionic compound'], right: 0, why: 'Oxygen pulls electrons strongly, so its hydrogen atoms are attracted to the oxygen of the next molecule. The bonds inside the molecules do not break on boiling.' },
  limits: 'These are data-book values at normal pressure. Many of these substances are gases that burn or are poisonous, so they are not boiled in a school lab.',
  scene: (v, m, u, last) => {
    const rn = i => { const q = Math.sin(i * 91.7 + 5) * 43758.5453; return q - Math.floor(q); }; let s = art.bench + '<path d="M130 416V350h200v66" fill="none" stroke="#8a9097" stroke-width="9"/>' + art.beaker(140, 190, 180, 156, .6, '#7fc9e8', .55), r = 5 + Math.sqrt(m.M) * .75; for (let i = 0; i < 22; i++) { const x = 158 + rn(i) * 144, y = 270 + rn(i + 40) * 64; s += `<circle cx="${x}" cy="${y}" r="${r}" fill="#f4f7f8" stroke="#2b5275" stroke-width="2"/>`; }
    for (let i = 0; i < 7; i++) s += `<circle cx="${165 + rn(i + 70) * 130}" cy="${70 + rn(i + 90) * 150}" r="${r}" fill="#f4f7f8" fill-opacity=".75"/>`; s += '<path d="M230 412q-28-22 0-54 0 18 12 22 10-12 4-24 30 30 8 56z" fill="#ff8a3c"/><rect x="300" y="60" width="13" height="250" rx="6" fill="#fff"/>' + `<rect x="304" y="${300 - (m.T + 200) * .62}" width="5" height="${(m.T + 200) * .62}" fill="#d8381f"/><circle cx="306" cy="306" r="9" fill="#d8381f"/>`;
    return s + art.text(460, 60, m.n, 22, 'middle') + art.screen(380, 90, 170, String(m.T).replace('-', '−') + ' °C', 'Boiling point') + art.screen(380, 210, 170, m.M + ' g/mol', 'Molar mass');
  },
  quiz: () => [
    [1, 'What must be overcome to boil a liquid made of molecules?', 'The forces between the molecules', ['The bonds inside the molecules', 'The nucleus of each atom', 'The mass of the molecules'], 'The molecules stay whole.', {}],
    [2, 'Which atoms take part in hydrogen bonds with hydrogen?', 'Nitrogen, oxygen and fluorine', ['Carbon and sulfur', 'All metals', 'Helium and neon'], 'They are small and pull electrons strongly.', { f: 'hyd', n: 1 }],
    [2, 'Which boils at the highest temperature?', 'Hexane', ['Methane', 'Propane', 'Butane'], 'It has the largest molecules.', { f: 'alk', n: 6 }],
    [3, 'Why does ethanol boil at a higher temperature than propane, which has nearly the same mass?', 'Ethanol has hydrogen bonds', ['Ethanol is ionic', 'Propane has stronger bonds', 'Ethanol has more electrons in total'], 'The OH group makes the difference.', { f: 'ol', n: 2 }],
    [4, 'Why does ice float on water?', 'Hydrogen bonds hold the molecules in an open structure', ['Ice contains air', 'Ice is warmer', 'Ice molecules are lighter'], 'The open structure makes ice less dense than water.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
