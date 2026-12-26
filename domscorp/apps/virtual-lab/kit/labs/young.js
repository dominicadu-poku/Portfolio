(function (Kit) {
const { round, slip, art } = Kit;
const W = { steel: ['Steel', 200, '#c4ccd2'], copper: ['Copper', 120, '#d07a45'], brass: ['Brass', 100, '#d9b24c'] }, area = d => Math.PI * (d / 1000) ** 2 / 4, LEN = 2;
Kit.add({
  id: 'young', name: "Young's modulus", subject: 'Physics', year: 2, code: '2.1.2.CS1', from: 'Physics learner material, SHS 2, Activity 1.24',
  finds: 'Stretch a wire and find how stiff the metal is.', wall: ['#4b4453', '#2e2934'],
  aim: 'Load a long thin wire and measure how much it stretches. How stiff is the metal itself?',
  steps: ['Choose the wire and add a load.', 'Read the small stretch on the scale.', "Use the graph to find Young's modulus."],
  words: [[/young/, 9], [/tensile|\bstress\b|\bstrain\b/, 6], [/stretch.*wire|wire.*stretch|extension of a wire/, 6], [/\bwire\b/, 2], [/stiff/, 2], [/elastic/, 2]],
  set: { w: { label: 'Metal', of: { steel: 'Steel', copper: 'Copper', brass: 'Brass' }, start: 'steel' }, d: { label: 'Diameter', of: { 0.3: '0.30 mm', 0.4: '0.40 mm', 0.5: '0.50 mm' }, start: '0.4' }, F: { label: 'Load', min: 0, max: 16, step: 1, unit: ' N', start: 8 } }, hold: ['w', 'd'],
  tip: 'The wire is 2.00 m long. Its stretch is less than the thickness of a coin, so it is read with a vernier scale.',
  model: v => ({ e: v.F * LEN / (area(+v.d) * W[v.w][1] * 1e9) * 1000 }), read: (v, m) => ({ F: v.F, e: Math.max(0, round(m.e + (v.F ? slip(.02) : 0), 2)) }),
  cols: [['F', 'Load, N'], ['e', 'Extension, mm', 2]],
  x: { k: 'e', label: 'Extension, mm', name: 'load', least: .8 }, y: { k: 'F', label: 'Load, N', max: 20, step: 5 },
  sweep: () => [0, 2, 4, 6, 8, 10, 12, 14, 16].map(F => ({ F })),
  found: f => `Gradient = <strong>${f.m.toFixed(2)} N/mm</strong>. The line is straight, so this wire is still below its elastic limit.`,
  ask: { title: "Find Young's modulus", q: v => `Young's modulus = gradient × length ÷ cross-sectional area. The wire is 2.00 m long with a diameter of ${(+v.d).toFixed(2)} mm. What is Young's modulus, in <strong>GPa</strong> (10⁹ N/m²)?`, unit: 'GPa', tol: .04,
    right: (f, v) => f.m * 1000 * LEN / area(+v.d) / 1e9, well: (w, v) => `Data books give about ${W[v.w][1]} GPa for ${W[v.w][0].toLowerCase()}.`,
    work: (f, v) => `<p>Gradient = ${f.m.toFixed(2)} N/mm = ${(f.m * 1000).toFixed(0)} N/m</p><p>Area = π × (${(+v.d).toFixed(2)} × 10⁻³)² ÷ 4 = ${(area(+v.d) * 1e7).toFixed(3)} × 10⁻⁷ m²</p><p>Young's modulus = ${(f.m * 1000).toFixed(0)} × 2.00 ÷ area = <strong>${(f.m * 2000 / area(+v.d) / 1e9).toFixed(0)} GPa</strong></p>`,
    slips: [[(f, v) => f.m * 2000 / area(+v.d) / 4e9, 'You used the diameter as the radius. Halve the diameter first.'], [(f, v) => f.m * LEN / area(+v.d) / 1e9, 'Change the gradient from N/mm to N/m first. Multiply it by 1000.']] },
  exact: v => W[v.w][1],
  limits: 'The wire stays elastic at every load here. A real wire can snap and whip back, so wear goggles. Values for real alloys vary by a few per cent.',
  scene: (v, m) => {
    const col = W[v.w][2], w = +v.d * 8, x = 330 + m.e * 26; let s = `<rect x="40" y="250" width="400" height="22" fill="#b98a55"/><path d="M60 272h22v144H60zM380 272h22v144h-22z" fill="#96693a"/>` + art.bench;
    s += `<path d="M56 196h34v54H56z" fill="#6d747a"/><path d="M90 220H452" stroke="${col}" stroke-width="${w}"/><circle cx="452" cy="238" r="18" fill="#dfe3e6" stroke="#6d747a" stroke-width="4"/><path d="M470 238V${292}" stroke="${col}" stroke-width="${w}"/><path d="M436 250l16-12" stroke="#6d747a" stroke-width="8"/>`;
    const n = Math.round(v.F / 2); s += `<path d="M470 292v${Math.max(12, n * 11 + 6)}" stroke="#444" stroke-width="4"/>`; for (let i = 0; i < n; i++) s += `<rect x="446" y="${298 + i * 11}" width="48" height="9" rx="2" fill="#e0b14a"/>`; s += `<path d="M446 ${298 + n * 11}h48v5h-48z" fill="#777"/>`;
    // enlarged view of the marker
    s += `<path d="M300 212L190 150M330 212L560 150" stroke="#fff" stroke-opacity=".5"/><rect x="190" y="30" width="370" height="120" rx="8" fill="#f8f5ea"/>`;
    const px = 100, x0 = 214; for (let i = 0; i <= 32; i++) s += `<path d="M${x0 + i * 10} 108v-${i % 10 ? i % 5 ? 10 : 16 : 24}" stroke="#222" stroke-width="1.300"/>${i % 10 ? '' : art.text(x0 + i * 10, 134, i / 10 + ' mm', 15, 'middle', '#222')}`;
    s += `<path d="M190 58h370" stroke="${col}" stroke-width="${w * 2.5}"/><path d="M${x0 + m.e * px} 44v64" stroke="#d1341f" stroke-width="4"/>`;
    return s + art.text(40, 60, `Load ${v.F} N`, 22) + art.text(40, 90, `Stretch`, 16) + art.text(40, 116, `${m.e.toFixed(2)} mm`, 22);
  },
  quiz: pick => { const F = pick([20, 40, 60]), A = pick([2, 4]), L = 2; return [
    [1, 'What is tensile stress?', 'Force ÷ cross-sectional area', ['Extension ÷ original length', 'Force × extension', 'Force ÷ extension'], 'Stress is measured in N/m² or Pa.', {}],
    [1, 'What unit does strain have?', 'It has no unit', ['N/m²', 'N/m', 'm'], 'Strain = extension ÷ original length. The two lengths cancel.', {}],
    [2, `A force of ${F} N pulls a wire with a cross-sectional area of ${A} × 10⁻⁷ m². What is the stress?`, `${F / A} × 10⁷ N/m²`, [`${F * A} × 10⁷ N/m²`, `${F / A / 10} × 10⁷ N/m²`, `${F * A} × 10⁻⁷ N/m²`], `Stress = ${F} ÷ (${A} × 10⁻⁷) = ${F / A} × 10⁷ N/m².`, { F: 16 }],
    [3, 'Two wires of the same metal and length carry the same load. One has twice the diameter. How does its stretch compare?', 'It is a quarter as much', ['It is half as much', 'It is the same', 'It is twice as much'], 'Twice the diameter gives four times the area, so the stress and the stretch are four times smaller.', { d: '0.5' }],
    [4, 'Why is a long thin wire better than a short thick one for this experiment?', 'It stretches more, so the reading is more accurate', ["It has a larger Young's modulus", 'It never breaks', 'It has a smaller stress'], "Young's modulus belongs to the metal and does not change. A larger stretch is easier to measure well.", { d: '0.3', F: 16 }]
  ]; }
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
