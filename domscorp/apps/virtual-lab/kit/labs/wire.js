(function (Kit) {
const { round, slip, art } = Kit;
const M = { nichrome: ['Nichrome', 110, '#b8bcc0'], constantan: ['Constantan', 49, '#c9b48a'], copper: ['Copper', 1.7, '#d27a43'] }, area = d => Math.PI * (d / 1000) ** 2 / 4;
Kit.add({
  id: 'wire', name: 'Resistance of a wire', subject: 'Physics', year: 3, code: '3.3.1.CS2', from: 'Physics learner material, SHS 3, Activity 3.11',
  finds: 'See how length, thickness and metal change resistance.', wall: ['#7a5a10', '#4b3707'],
  aim: 'Clip a meter across part of a wire. What decides its resistance?',
  steps: ['Choose the metal and the thickness.', 'Slide the clip and read the ohmmeter.', 'Use the graph to find the resistivity.'],
  words: [[/resistivity/, 9], [/resistance.*(wire|length|thick|diameter)|(wire|length|thick|diameter).*resistance/, 8], [/nichrome|constantan/, 5], [/\bwire\b/, 2]],
  set: { w: { label: 'Metal', of: { nichrome: 'Nichrome', constantan: 'Constantan', copper: 'Copper' }, start: 'nichrome' }, d: { label: 'Diameter', of: { 0.3: '0.30 mm', 0.4: '0.40 mm', 0.6: '0.60 mm' }, start: '0.4' }, L: { label: 'Length between clips', min: 10, max: 100, step: 5, unit: ' cm', start: 50 } }, hold: ['w', 'd'],
  tip: 'Change only the length for one set of readings. Then try another thickness or metal and compare.',
  model: v => ({ R: M[v.w][1] * 1e-8 * v.L / 100 / area(+v.d) }), read: (v, m) => ({ L: v.L / 100, R: round(m.R * (1 + slip(.012)), 3) }),
  cols: [['L', 'Length, m', 2], ['R', 'Resistance, Ω', 3]],
  x: { k: 'L', label: 'Length, m', name: 'length', max: 1, step: .2, dp: 1 }, y: { k: 'R', label: 'Resistance, Ω', least: .05 },
  sweep: () => [10, 25, 40, 55, 70, 85, 100].map(L => ({ L })),
  found: f => `Gradient = <strong>${f.m.toPrecision(3)} Ω/m</strong>. The line goes through zero, so resistance is proportional to length.`,
  ask: { title: 'Find the resistivity', q: v => `Resistivity = gradient × cross-sectional area. The diameter is ${(+v.d).toFixed(2)} mm. What is the resistivity, in units of <strong>10⁻⁸ Ω m</strong>?`, unit: '× 10⁻⁸ Ω m', tol: .04,
    right: (f, v) => f.m * area(+v.d) * 1e8, well: (w, v) => `Data books give about ${M[v.w][1]} × 10⁻⁸ Ω m for ${M[v.w][0].toLowerCase()}.`,
    work: (f, v) => `<p>Area = π × (${(+v.d).toFixed(2)} × 10⁻³)² ÷ 4 = ${(area(+v.d) * 1e7).toFixed(3)} × 10⁻⁷ m²</p><p>Resistivity = ${f.m.toPrecision(3)} × area = <strong>${(f.m * area(+v.d) * 1e8).toPrecision(3)} × 10⁻⁸ Ω m</strong></p>`,
    slips: [[(f, v) => f.m * area(+v.d) * 4e8, 'You used the diameter as the radius. Halve it first.']] },
  exact: v => M[v.w][1],
  limits: 'The model ignores the resistance of the clips and any heating of the wire. A real ohmmeter struggles with very small resistances like that of copper.',
  scene: (v, m) => {
    const x0 = 60, px = 4.8, x = x0 + v.L * px, col = M[v.w][2]; let s = art.bench + '<rect x="40" y="300" width="520" height="70" fill="#b98a55"/><path d="M60 370h30v46H60zM510 370h30v46h-30z" fill="#96693a"/>' + art.rule(x0, 326, 100, px, false, 1);
    s += `<path d="M44 312H556" stroke="${col}" stroke-width="${+v.d * 14}"/><circle cx="48" cy="312" r="8" fill="#6d747a"/><circle cx="552" cy="312" r="8" fill="#6d747a"/>`;
    s += `<path d="M${x0} 304C${x0} 220 150 230 220 176" fill="none" stroke="#1c1c1c" stroke-width="5"/><path d="M${x} 304C${x} 220 420 240 380 176" fill="none" stroke="#e8503a" stroke-width="5"/><path d="M${x0 - 8} 296h16l-4 20h-8z" fill="#1c1c1c"/><path d="M${x - 8} 296h16l-4 20h-8z" fill="#e8503a"/>`;
    return s + `<rect x="190" y="40" width="220" height="140" rx="14" fill="#f0b429"/><rect x="208" y="56" width="184" height="64" rx="6" fill="#1a2320"/>` + `<text x="300" y="101" text-anchor="middle" font-size="34" font-weight="800" fill="#8dffb0">${m.R.toFixed(m.R < 1 ? 3 : 2)} Ω</text>` + art.text(300, 152, 'Ohmmeter', 17, 'middle', '#2b1d00');
  },
  quiz: pick => { const R = pick([4, 6, 8]), k = pick([2, 3]); return [
    [1, 'Which wire has the least resistance?', 'Short and thick', ['Short and thin', 'Long and thick', 'Long and thin'], 'Resistance rises with length and falls with cross-sectional area.', {}],
    [2, `A wire has a resistance of ${R} Ω. Another wire of the same metal and thickness is ${k} times as long. What is its resistance?`, `${R * k} Ω`, [`${R} Ω`, `${(R / k).toFixed(1)} Ω`, `${R * k * k} Ω`], 'Resistance is proportional to length.', { L: 100 }],
    [2, `A wire has a resistance of ${R} Ω. Another wire of the same metal and length has twice the diameter. What is its resistance?`, `${R / 4} Ω`, [`${R / 2} Ω`, `${R * 2} Ω`, `${R * 4} Ω`], 'Twice the diameter gives four times the area, so a quarter of the resistance.', { d: '0.6' }],
    [3, 'Why are house cables made of copper and not nichrome?', 'Copper has a much lower resistivity, so less energy is lost as heat', ['Copper has a much higher resistivity', 'Nichrome does not conduct', 'Copper melts at a lower temperature'], 'Nichrome is used where heat is wanted, such as in a toaster.', { w: 'copper' }],
    [4, 'The line on the length graph crosses the resistance axis at 0.2 Ω. What is the most likely reason?', 'The leads and clips have a resistance of 0.2 Ω', ['The wire has no resistivity', 'The wire is too long', 'The diameter was measured wrongly'], 'It is there even at zero length, so it does not come from the wire. It does not change the gradient.', {}]
  ]; }
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
