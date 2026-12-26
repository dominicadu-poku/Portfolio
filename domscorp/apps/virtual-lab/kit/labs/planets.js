(function (Kit) {
const { round, slip, art } = Kit;
const P = { mercury: ['Mercury', .387, .2408, '#a9a49c'], venus: ['Venus', .723, .6152, '#e8c98a'], earth: ['Earth', 1, 1, '#4f9fe0'], mars: ['Mars', 1.524, 1.881, '#d0603a'], ceres: ['Ceres (dwarf planet)', 2.767, 4.604, '#b9bcc0'], jupiter: ['Jupiter', 5.203, 11.86, '#d9a878'] };
Kit.add({
  id: 'planets', name: 'A year on other planets', subject: 'Physics', year: 3, code: '3.1.1.CS3', from: 'Physics learner material, SHS 3, space science (the data activity is our own)',
  finds: 'Compare the orbits of the planets and find the pattern.', wall: ['#1c1638', '#120e25'],
  aim: 'How is the length of a planet\'s year linked to its distance from the Sun?',
  steps: ['Choose a planet.', 'Record its distance and its year.', 'Plot year² against distance³.'],
  words: [[/\bplanets?\b/, 8], [/solar system/, 9], [/kepler/, 9], [/\b(mercury|venus|jupiter|saturn)\b/, 5], [/asteroid|comet|\bspace\b/, 5], [/length of (a |the )?year/, 7]],
  set: { p: { label: 'Planet', of: Object.fromEntries(Object.entries(P).map(([k, x]) => [k, x[0]])), start: 'mars' } }, button: 'Record this planet', time: 1500,
  tip: 'Distance is in astronomical units. 1 AU is the distance from the Sun to the Earth, about 150 million km.',
  model: v => ({ a: P[v.p][1], T: P[v.p][2] }), read: (v, m) => ({ n: P[v.p][0], a: m.a, T: m.T, a3: round(m.a ** 3, 3), T2: round(m.T ** 2, 3) }), cols: [['n', 'Planet'], ['a', 'Distance, AU', 3], ['T', 'Year, Earth years', 3], ['a3', 'Distance³', 3], ['T2', 'Year²', 3]],
  x: { k: 'a3', label: 'Distance³, AU³', name: 'planet', least: 3 }, y: { k: 'T2', label: 'Year², years²', least: 3 }, sweep: () => Object.keys(P).map(p => ({ p })),
  found: f => `Gradient = <strong>${f.m.toFixed(3)}</strong>. Year² equals distance³ in these units. This is Kepler's third law.`,
  ask: { title: 'Predict a year', q: 'An asteroid orbits the Sun at <strong>4 AU</strong>. How long is its year, in Earth years?', unit: 'years', tol: .02, right: f => Math.sqrt(64 * f.m), well: () => 'The same rule works for every object that orbits the Sun.', work: () => '<p>Distance³ = 4³ = 64</p><p>Year = √64 = <strong>8 years</strong></p>', slips: [[() => 64, 'That is the year squared. Take the square root.'], [() => 4, 'The year is not equal to the distance. Use distance³ = year².']] },
  exact: () => 8,
  limits: 'The orbits are drawn as circles, and the distances are squeezed to fit the picture. The sizes of the planets are not to scale.',
  scene: (v, m, u, last) => {
    const X = 290, Y = 215, r = a => 38 + 150 * Math.sqrt(a / 5.2) * .98; let s = ''; for (let i = 0; i < 36; i++) s += `<circle cx="${(i * 163) % 600}" cy="${(i * 71) % 410}" r="1.300" fill="#fff" fill-opacity=".6"/>`; s += `${art.bench}<circle cx="${X}" cy="${Y}" r="24" fill="#ffd34d"/>`;
    Object.entries(P).forEach(([k, p], i) => { const R = r(p[1]), on = k === v.p, a = i * 1.1 + (last ? 0 : u * 4 / Math.max(.3, p[2])); s += `<circle cx="${X}" cy="${Y}" r="${R}" fill="none" stroke="${on ? '#ffe27a' : '#fff'}" stroke-opacity="${on ? 1 : .3}" stroke-width="${on ? 3 : 1.5}"/><circle cx="${X + R * Math.cos(a)}" cy="${Y + R * Math.sin(a)}" r="${on ? 12 : 7}" fill="${p[3]}" stroke="#fff" stroke-width="${on ? 3 : 0}"/>`; });
    return s + art.text(20, 40, P[v.p][0].split(' (')[0], 24) + art.text(20, 66, `${m.a.toFixed(2)} AU from the Sun`, 16) + art.text(580, 40, `Year: ${m.T.toFixed(2)}`, 20, 'end') + art.text(580, 64, 'Earth years', 15, 'end');
  },
  quiz: () => [
    [1, 'Which planet is closest to the Sun?', 'Mercury', ['Venus', 'Mars', 'Earth'], 'It also has the shortest year.', { p: 'mercury' }],
    [2, 'What happens to the length of the year further from the Sun?', 'It gets longer', ['It gets shorter', 'It stays the same', 'It becomes zero'], 'The path is longer and the planet moves more slowly.', { p: 'jupiter' }],
    [2, 'A planet orbits a star like the Sun at 9 AU. How long is its year?', '27 years', ['9 years', '81 years', '3 years'], '9³ = 729, and √729 = 27.', {}],
    [3, 'What shape are the orbits of the planets, more exactly?', 'Ellipses, with the Sun at one focus', ['Perfect squares', 'Spirals', 'Straight lines'], 'Most of them are very close to circles.', {}],
    [4, 'What does a satellite with an infrared camera help Ghana to do?', 'Follow bush fires and crops from space', ['Change the weather', 'Make the year longer', 'Stop the tides'], 'Remote sensing measures the radiation that the land gives out.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
