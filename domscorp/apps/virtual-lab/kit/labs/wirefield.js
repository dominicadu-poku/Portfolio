(function (Kit) {
const { round, slip, art } = Kit;
Kit.add({
  id: 'wirefield', name: 'Field around a wire', subject: 'Physics', year: 1, code: '1.3.2.CS1', from: 'Physics learner material, SHS 1, Activities 6.19 and 6.21 (the sensor readings are our own)',
  finds: 'See the circles of a magnetic field with small compasses.', wall: ['#2f5d3a', '#1c3a24'],
  aim: 'Pass a current up through a card. What shape is the magnetic field, and how does it change with distance?',
  steps: ['Set the current and look at the compasses.', 'Move the field sensor away from the wire.', 'Plot the field against 1/distance.'],
  words: [[/magnetic field.*(wire|current)|field.*(around|near|due to).*(wire|conductor)/, 9], [/field (lines|pattern)/, 6], [/compass/, 6], [/right.?hand (grip|rule)/, 6], [/magnetic field/, 4]],
  set: { I: { label: 'Current', of: { 2: '2 A', 4: '4 A', 6: '6 A' }, start: '4' }, way: { label: 'Direction', of: { up: 'Up, out of the card', down: 'Down, into the card' }, start: 'up' }, r: { label: 'Distance of the sensor', min: 1, max: 10, step: .5, unit: ' cm', dp: 1, start: 4 } }, hold: ['I'],
  tip: 'You are looking down on the card. The compasses are the small dials. The red end is the north pole.',
  model: v => ({ B: 20 * v.I / v.r }), read: (v, m) => ({ r: v.r, ir: round(1 / v.r, 3), B: round(m.B * (1 + slip(.025)), 1) }),
  cols: [['r', 'Distance, cm', 1], ['ir', '1/distance', 3], ['B', 'Field, µT', 1]],
  x: { k: 'ir', label: '1/distance, cm⁻¹', name: 'distance', max: 1.1, step: .2, dp: 1 }, y: { k: 'B', label: 'Field, µT', least: 50 },
  sweep: () => [1, 1.5, 2, 3, 4, 6, 10].map(r => ({ r })),
  found: f => `Gradient = <strong>${f.m.toFixed(1)} µT cm</strong>. The field is proportional to 1/distance, so twice as far away means half the field.`,
  ask: { title: 'Find the current from the field', q: 'For a long straight wire, field in µT = 20 × current in A ÷ distance in cm. What current does your gradient give?', unit: 'A', tol: .03, right: f => f.m / 20, well: (w, v) => `The ammeter says ${v.I} A. A clamp meter finds a current in this way.`, work: f => `<p>Gradient = 20 × current</p><p>Current = ${f.m.toFixed(1)} ÷ 20 = <strong>${(f.m / 20).toFixed(2)} A</strong></p>`, slips: [[f => f.m, 'That is the gradient. Divide it by 20.']] },
  exact: v => +v.I,
  limits: 'The model leaves out the Earth\'s magnetic field, about 30 µT, which also turns a real compass. The wire is treated as very long and straight.',
  scene: (v, m) => {
    const X = 240, Y = 222, k = 17, d = v.way === 'up' ? 1 : -1; let s = art.bench + `<rect x="50" y="32" width="380" height="380" rx="6" fill="#f4efe0"/>`;
    for (let i = 1; i <= 5; i++) { const r = [30, 62, 98, 138, 180][i - 1]; s += `<circle cx="${X}" cy="${Y}" r="${r}" fill="none" stroke="#2f7fbf" stroke-opacity="${.95 - i * .13}" stroke-width="${3.4 - i * .4}"/>`; const a = -.6 - i * .5, x = X + r * Math.cos(a), y = Y + r * Math.sin(a), t = Math.atan2(-Math.cos(a) * d, Math.sin(a) * d) * 180 / Math.PI; s += `<path d="M-7 -6L7 0L-7 6z" fill="#2f7fbf" transform="translate(${x} ${y}) rotate(${t})"/>`; }
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + .2, r = i % 2 ? 120 : 82, x = X + r * Math.cos(a), y = Y + r * Math.sin(a), t = Math.atan2(-Math.cos(a) * d, Math.sin(a) * d) * 180 / Math.PI; s += `<g transform="translate(${x} ${y}) rotate(${t})"><circle r="15" fill="#fff" stroke="#59646b" stroke-width="2.500"/><path d="M0 -4L12 0L0 4z" fill="#d1341f"/><path d="M0 -4L-12 0L0 4z" fill="#39434a"/></g>`; }
    s += `<circle cx="${X}" cy="${Y}" r="13" fill="#c8743a" stroke="#1d2529" stroke-width="3"/>` + (d > 0 ? `<circle cx="${X}" cy="${Y}" r="4" fill="#1d2529"/>` : `<path d="M${X - 7} ${Y - 7}l14 14M${X + 7} ${Y - 7}l-14 14" stroke="#1d2529" stroke-width="3"/>`);
    s += `<path d="M${X + v.r * k} ${Y}H470V170" stroke="#1d2529" stroke-width="4" fill="none"/><rect x="${X + v.r * k - 7}" y="${Y - 7}" width="14" height="14" fill="#1b7f4d"/>`;
    return s + art.screen(445, 120, 145, m.B.toFixed(1) + ' µT', 'Field sensor') + art.text(518, 60, `${v.I} A ${v.way}`, 20, 'middle') + art.text(518, 300, `${v.r.toFixed(1)} cm away`, 17, 'middle');
  },
  quiz: pick => { const r = pick([2, 5, 8]); return [
    [1, 'What shape are the magnetic field lines around a long straight wire?', 'Circles around the wire', ['Straight lines along the wire', 'Lines pointing away from the wire', 'Squares around the wire'], 'The compasses line up in circles.', {}],
    [2, `The field is 40 µT at ${r} cm from a wire. What is it at ${2 * r} cm?`, '20 µT', ['80 µT', '10 µT', '40 µT'], 'Field is proportional to 1/distance.', {}],
    [2, 'The current flows towards you. Which way does the field go round?', 'Anticlockwise', ['Clockwise', 'Towards you', 'It has no direction'], 'Point your right thumb along the current. Your fingers curl the way the field goes.', { way: 'up' }],
    [3, 'What happens to the compasses when the current is reversed?', 'They turn round to point the other way', ['They point at the wire', 'They do not move', 'They spin without stopping'], 'The field reverses with the current.', { way: 'down' }],
    [4, 'Two wires close together carry the same current in opposite directions. What is the field far away?', 'Almost zero', ['Twice as large', 'The same as for one wire', 'Circular and four times larger'], 'The two fields point in opposite directions and nearly cancel. This is why the two wires of a cable are kept together.', {}]
  ]; }
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
