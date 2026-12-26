(function (Kit) {
const { round, slip, art } = Kit;
const PH = [['New moon', 0], ['Waxing crescent', 45], ['First quarter', 90], ['Waxing gibbous', 135], ['Full moon', 180], ['Waning gibbous', 225], ['Last quarter', 270], ['Waning crescent', 315]], name = d => PH[Math.round(d / 29.5 * 8) % 8][0];
Kit.add({
  id: 'moon', name: 'Phases of the Moon', subject: 'Physics', year: 3, code: '3.1.1.CS3', from: 'Physics learner material, SHS 3, space (the activity is our own)',
  finds: 'Move the Moon round the Earth and see its shape change.', wall: ['#141a33', '#090c1a'],
  aim: 'The Moon seems to change its shape each night. What really changes?',
  steps: ['Choose a day after new moon.', 'Compare the view from space with the view from Ghana.', 'Follow a whole month.'],
  words: [[/moon.*(phase|shape|full|new|crescent|month)|phases?( of)?.*moon/, 11], [/crescent|gibbous|full moon|new moon/, 11], [/lunar month|eclipse/, 9]],
  set: { d: { label: 'Days after new moon', min: 0, max: 29, step: 1, unit: '', start: 4 } }, button: 'Look at the sky', time: 700, curve: true,
  tip: 'In the view from space the sunlight comes from the right.',
  model: v => ({ a: v.d / 29.5 * 360, L: 50 * (1 - Math.cos(v.d / 29.5 * 2 * Math.PI)) }), read: (v, m) => ({ d: v.d, a: Math.round(m.a), L: Math.round(m.L), n: name(v.d) }), cols: [['d', 'Day'], ['a', 'Angle, °'], ['L', 'Lit part seen, %'], ['n', 'Phase']],
  x: { k: 'd', label: 'Days after new moon', name: 'day', max: 30, step: 5 }, y: { k: 'L', label: 'Lit part seen, %', max: 110, step: 20 }, sweep: () => [0, 4, 7, 11, 15, 18, 22, 26, 29].map(d => ({ d })),
  found: () => 'Half of the Moon is always lit. We see <strong>more or less of the lit half</strong> as it goes round us.',
  decide: { title: 'What makes the phases?', q: 'Why does the Moon seem to change its shape?', options: ['We see different parts of its lit half', 'The shadow of the Earth covers it each night', 'Clouds cover part of it', 'It turns its dark side to us by spinning'], right: 0, why: 'The shadow of the Earth reaches the Moon only during a lunar eclipse, which can happen only at full moon.' },
  limits: 'Near the equator the lit side often seems to lie at the bottom, like a boat; here the Moon is drawn upright. The sizes and distances are not to scale. The orbit of the real Moon is tilted by 5°, which is why most full moons pass without an eclipse.',
  scene: (v, m, u) => { const a = (m.a) * Math.PI / 180, X = 170, Y = 230, R = 118, x = X + R * Math.cos(a), y = Y - R * Math.sin(a), k = Math.cos(a), r = 80, C = 460, D = 215, right = m.a < 180, ph = `<circle cx="${C}" cy="${D}" r="${r}" fill="#2a2e3d"/><path d="M${C} ${D - r}A${r} ${r} 0 0 ${right ? 1 : 0} ${C} ${D + r}A${Math.abs(k) * r} ${r} 0 0 ${(k > 0) === right ? 0 : 1} ${C} ${D - r}z" fill="#f2ecd6"/>`; let s = '<rect width="600" height="440" fill="#070a16"/>'; for (let i = 0; i < 40; i++) s += `<circle cx="${(i * 137) % 600}" cy="${(i * 83) % 440}" r="1.2" fill="#fff" fill-opacity=".5"/>`; for (let i = 0; i < 5; i++) s += `<path d="M330 ${110 + i * 60}h-24m0 0l8-6m-8 6l8 6" stroke="#ffe27a" stroke-width="3" fill="none"/>`; return s + art.text(X, 60, 'From above the North Pole', 17, 'middle') + art.text(C, 60, 'Seen from Ghana', 17, 'middle') + `<circle cx="${X}" cy="${Y}" r="${R}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-dasharray="4 6"/><circle cx="${X}" cy="${Y}" r="32" fill="#3b7dd8"/><path d="M${X} ${Y - 32}a32 32 0 0 0 0 64z" fill="#000" fill-opacity=".55"/><circle cx="${x}" cy="${y}" r="16" fill="#f2ecd6"/><path d="M${x} ${y - 16}a16 16 0 0 0 0 32z" fill="#2a2e3d"/>` + art.text(X, Y + 56, 'Earth', 15, 'middle') + art.text(318, 420, 'Sunlight', 15, 'middle', '#ffe27a') + ph + art.text(C, 340, name(v.d), 22, 'middle') + art.text(C, 368, `Day ${v.d}, ${Math.round(m.L)}% lit`, 17, 'middle'); },
  quiz: () => [
    [1, 'Where does the light of the Moon come from?', 'The Sun', ['The Moon itself', 'The Earth', 'The stars'], 'The Moon only reflects sunlight.', {}],
    [2, 'About how long is it from one new moon to the next?', '29.5 days', ['24 hours', '7 days', '365 days'], 'The word month comes from Moon.', { d: 29 }],
    [2, 'Where is the Moon at full moon?', 'On the far side of the Earth from the Sun', ['Between the Earth and the Sun', 'Beside the Earth', 'Behind the Sun'], 'We then see its whole lit half.', { d: 15 }],
    [3, 'When can an eclipse of the Sun happen?', 'Only at new moon', ['Only at full moon', 'At any time', 'Only at first quarter'], 'The Moon must pass between the Sun and the Earth.', { d: 0 }],
    [4, 'Why do we always see the same face of the Moon?', 'It spins once in the time it goes round the Earth once', ['It does not spin', 'The Earth does not spin', 'Its other side has no light'], 'Its spin and its orbit take the same time.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
