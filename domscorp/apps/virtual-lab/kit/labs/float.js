(function (Kit) {
const { round, slip, art } = Kit;
const Q = { fresh: ['Fresh water', 1, '#7fc9e8'], sea: ['Sea water', 1.03, '#69c4d0'], dead: ['Very salty water', 1.2, '#8fb8a8'] };
Kit.add({
  id: 'float', name: 'Loading a boat', subject: 'Physics', year: 2, code: '2.1.1.CS1', from: 'Physics learner material, SHS 2, Activity 1.14',
  finds: 'Load a floating box and see how far it sinks in.', wall: ['#256b57', '#164537'],
  aim: 'Add load to a floating box. How deep does it sit, and when will it sink?',
  steps: ['Choose the water.', 'Add load and read the depth.', 'Use the graph to find the mass of the empty box.'],
  words: [[/\bfloat(s|ing|ation)?\b/, 8], [/\b(boat|ship|canoe|ferry|submarine)s?\b/, 7], [/sink/, 5], [/plimsoll|hydrometer/, 8], [/\bdensity\b/, 2]],
  set: { q: { label: 'Water', of: Object.fromEntries(Object.entries(Q).map(([k, l]) => [k, l[0]])), start: 'fresh' }, m: { label: 'Load', min: 0, max: 900, step: 50, unit: ' g', start: 300 } }, hold: ['q'],
  tip: 'The box has a flat bottom of 100 cm² and walls 12 cm high.',
  model: v => ({ d: (v.m + 250) / 100 / Q[v.q][1] }), read: (v, m) => ({ m: v.m, d: round(m.d + slip(.08), 1), f: round(12 - m.d, 1) }), cols: [['m', 'Load, g'], ['d', 'Depth in the water, cm', 1], ['f', 'Wall above water, cm', 1]],
  x: { k: 'm', label: 'Load, g', name: 'load', max: 1000, step: 200 }, y: { k: 'd', label: 'Depth, cm', max: 14, step: 2 },
  sweep: () => [0, 150, 300, 450, 600, 750, 900].map(m => ({ m })),
  found: f => `Gradient = <strong>${(f.m * 100).toFixed(2)} cm for each 100 g</strong>. With no load, the box already sits ${f.c.toFixed(1)} cm deep because of its own weight.`,
  ask: { title: 'Find the mass of the empty box', q: 'A floating object pushes aside its own weight of water. Use the line to find the mass of the empty box.', unit: 'g', tol: .05, right: f => f.c / f.m, well: () => 'The balance says 250 g.',
    work: f => `<p>Depth with no load = ${f.c.toFixed(2)} cm</p><p>Each gram adds ${f.m.toFixed(5)} cm</p><p>Mass = ${f.c.toFixed(2)} ÷ ${f.m.toFixed(5)} = <strong>${(f.c / f.m).toFixed(0)} g</strong></p>` },
  exact: () => 250, close: .1,
  limits: 'The load sits in the middle, so the box stays level. The water is calm. A real boat also needs spare height above the water for waves.',
  scene: (v, m) => {
    const k = 13, y = 236, d = m.d * k; let s = art.bench + `<path d="M50 ${y}h360v160H50z" fill="${Q[v.q][2]}"/><path d="M46 170v222q0 8 8 8h352q8 0 8-8V170" fill="none" stroke="#fff" stroke-width="5"/>`, top = y + d - 12 * k;
    s += `<path d="M150 ${top}V${y + d}H310V${top}" fill="#fff" fill-opacity=".35" stroke="#a5672f" stroke-width="8"/>`; const n = v.m / 50; for (let i = 0; i < n; i++) s += `<rect x="${164 + (i % 6) * 23}" y="${y + d - 22 - Math.floor(i / 6) * 18}" width="20" height="16" rx="2" fill="#59646b"/>`;
    s += `<path d="M334 ${y}V${y + d}M326 ${y}h16M326 ${y + d}h16" stroke="#1d2529" stroke-width="3"/>` + art.text(346, y + d / 2 + 6, m.d.toFixed(1) + ' cm', 17, 'start', '#1d2529', 800);
    return s + art.screen(440, 110, 135, v.m + ' g', 'Load') + art.text(508, 230, Q[v.q][0], 16, 'middle') + art.text(230, 90, 'Box: 100 cm² base, 12 cm walls', 17, 'middle');
  },
  quiz: pick => { const w = pick([400, 600, 900]); return [
    [1, 'When does an object float?', 'When the upthrust equals its weight', ['When it is lighter than 1 kg', 'When it has no weight', 'When the water is deep'], 'The two forces balance.', {}],
    [2, `A boat floats and pushes aside ${w} N of water. What is the weight of the boat?`, `${w} N`, [`${w / 10} N`, `${w * 10} N`, `${w * 2} N`], 'A floating object pushes aside its own weight of fluid.', {}],
    [2, 'A ship sails from a river into the sea. What happens?', 'It rises a little', ['It sinks a little', 'It stays at the same level', 'Its weight falls'], 'Sea water is denser, so less of it needs to be pushed aside.', { q: 'sea' }],
    [3, 'Why does a steel ship float when a steel bolt sinks?', 'The ship is hollow, so its average density is less than water', ['Steel in ships is lighter', 'The ship has engines', 'The bolt has no upthrust'], 'The air inside the hull counts as part of the volume.', {}],
    [4, 'Wood of density 600 kg/m³ floats in water of density 1000 kg/m³. What fraction is under the water?', '0.6', ['0.4', '1.0', '0.06'], 'Fraction under = density of the object ÷ density of the liquid.', {}]
  ]; }
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
