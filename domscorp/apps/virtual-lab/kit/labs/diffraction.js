(function (Kit) {
const { round, slip, art } = Kit;
const spread = v => v.l >= v.w ? 90 : Math.asin(v.l / v.w) * 180 / Math.PI;
Kit.add({
  id: 'diffraction', name: 'Waves through a gap', subject: 'Physics', year: 2, code: '2.2.2.CS1', from: 'Physics learner material, SHS 2, Activity 7.4',
  finds: 'Send waves through a gap and watch them spread.', wall: ['#274b7a', '#172d4a'],
  aim: 'Send water waves through a gap. When do they spread out most?',
  steps: ['Choose the wavelength.', 'Change the width of the gap.', 'Decide when the waves spread most.'],
  words: [[/diffract/, 10], [/(gap|slit|opening|doorway).*wave|wave.*(gap|slit|opening)/, 8], [/waves? (spread|bend)/, 7], [/hear.*(around|round) (a |the )?corner/, 8]],
  set: { l: { label: 'Wavelength', of: { 1: '1 cm', 2: '2 cm', 3: '3 cm' }, start: '2' }, w: { label: 'Width of the gap', min: 1, max: 10, step: .5, unit: ' cm', dp: 1, start: 4 } }, hold: ['l'], curve: true, need: 4,
  tip: 'The angle is from straight ahead to the edge of the main spread of waves.',
  model: v => ({ a: spread(v) }), read: (v, m) => ({ l: +v.l, w: v.w, q: round(v.l / v.w, 2), a: round(m.a, 0) }), cols: [['l', 'Wavelength, cm'], ['w', 'Gap, cm', 1], ['q', 'Wavelength ÷ gap', 2], ['a', 'Spread, °']],
  x: { k: 'w', label: 'Gap, cm', name: 'gap', max: 10, step: 2 }, y: { k: 'a', label: 'Spread, °', max: 90, step: 15 },
  sweep: () => [1, 2, 3, 4, 5, 6, 8, 10].map(w => ({ w })),
  found: () => 'The spread falls as the gap gets wider. When the gap is no wider than one wavelength, the waves spread in every direction.',
  decide: { title: 'When do waves spread most?', q: 'Choose the best rule from your readings.', options: ['When the gap is about one wavelength wide or less', 'When the gap is many wavelengths wide', 'The gap makes no difference', 'Only when the water is deep'], right: 0, why: 'Sound has a wavelength close to the width of a doorway, so you can hear round a corner. Light has a tiny wavelength, so you cannot see round it.' },
  limits: 'The angle comes from sin(angle) = wavelength ÷ gap, the edge of the central beam. The weaker waves outside it are not drawn.',
  scene: (v, m) => {
    const k = 15, X = 210, Y = 215, L = v.l * k, h = v.w * k / 2, a = m.a * Math.PI / 180; let s = art.bench + '<rect x="30" y="50" width="540" height="330" rx="8" fill="#2f8fb5"/>'; for (let x = X - L / 2; x > 40; x -= L) s += `<path d="M${x} 56V374" stroke="#fff" stroke-opacity=".75" stroke-width="4"/>`;
    s += '<clipPath id="df"><rect x="216" y="50" width="354" height="330"/></clipPath><g clip-path="url(#df)">'; for (let r = L / 2; r < 420; r += L) { const e = Math.min(a, Math.PI / 2), o = Math.max(0, h * (1 - m.a / 90)), x = X + r * Math.cos(e), y = r * Math.sin(e); s += `<path d="M${x} ${Y - o - y}A${r} ${r} 0 0 1 ${X + r} ${Y - o}V${Y + o}A${r} ${r} 0 0 1 ${x} ${Y + o + y}" fill="none" stroke="#fff" stroke-opacity="${.9 - r / 600}" stroke-width="4"/>`; }
    s += `</g><path d="M${X} 50h12V${Y - h}h-12zM${X} ${Y + h}h12V380h-12z" fill="#1d2529"/>`; return s + art.text(40, 36, `Gap ${v.w.toFixed(1)} cm, wavelength ${v.l} cm`, 18) + art.text(566, 36, `Spread ${m.a.toFixed(0)}°`, 20, 'end');
  },
  quiz: () => [
    [1, 'What is diffraction?', 'The spreading of waves at a gap or an edge', ['The bouncing of waves', 'The change of speed in a new material', 'The adding of two waves'], 'All waves can be diffracted.', {}],
    [2, 'Which gap spreads 2 cm waves the most?', '2 cm', ['4 cm', '6 cm', '10 cm'], 'The gap is about the same as the wavelength.', { l: '2', w: 2 }],
    [2, 'What happens to the wavelength of the waves after the gap?', 'It stays the same', ['It gets longer', 'It gets shorter', 'It becomes zero'], 'The speed and frequency do not change.', {}],
    [3, 'Why can radio waves reach a house behind a hill?', 'Their long wavelength lets them spread over the hill', ['They pass through the soil', 'They are louder', 'They travel faster than light'], 'Long waves diffract more around large objects.', { l: '3' }],
    [4, 'Why is diffraction of light hard to notice in daily life?', 'Its wavelength is far smaller than most gaps', ['Light is not a wave', 'Light travels too slowly', 'Gaps absorb the light'], 'Visible light has a wavelength of about 0.0005 mm.', { l: '1', w: 10 }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
