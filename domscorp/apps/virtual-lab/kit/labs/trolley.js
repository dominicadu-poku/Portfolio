(function (Kit) {
const { round, slip, art } = Kit;
const acc = v => 9.8 * Math.sin(+v.a * Math.PI / 180);
Kit.add({
  id: 'trolley', name: 'Speeding up on a slope', subject: 'Physics', year: 1, code: '1.1.3.CS1', from: 'Physics learner material, SHS 1, Activity 2.4 (equations of linear motion)',
  finds: 'Time a glider down a track and find its acceleration.', wall: ['#a34a14', '#672c09'],
  aim: 'Release a glider from rest on a sloping air track. How are the distance and the time linked?',
  steps: ['Set the slope and the distance.', 'Release the glider and read the timer.', 'Plot distance against time².'],
  words: [[/equations? of (linear )?motion|uniform(ly)? acceler/, 8], [/accelerat(?!.*gravity)/, 4], [/trolley|glider|slope|ramp|inclined plane|roll(s|ing)? down/, 5], [/distance.*time|speed.*time|velocity.*time/, 5], [/free fall|falling/, 3]],
  set: { a: { label: 'Slope', of: { 2: '2°', 4: '4°', 6: '6°' }, start: '4' }, s: { label: 'Distance to the light gate', min: 20, max: 160, step: 10, unit: ' cm', start: 100 } }, hold: ['a'], button: 'Release the glider', time: 1800,
  tip: 'The glider starts from rest. An air cushion removes nearly all the friction.',
  model: v => ({ t: Math.sqrt(2 * v.s / 100 / acc(v)) }), read: (v, m) => { const t = round(m.t + slip(.015), 2); return { s: v.s / 100, t, t2: round(t * t, 3) }; },
  cols: [['s', 'Distance, m', 2], ['t', 'Time, s', 2], ['t2', 'Time², s²', 3]],
  x: { k: 't2', label: 'Time², s²', name: 'distance', least: 1 }, y: { k: 's', label: 'Distance, m', max: 1.8, step: .3, dp: 1 },
  sweep: () => [20, 40, 60, 80, 100, 120, 140, 160].map(s => ({ s })),
  found: f => `Gradient = <strong>${f.m.toFixed(3)} m/s²</strong>. The line goes through zero, so distance is proportional to time². The acceleration is steady.`,
  ask: { title: 'Find the acceleration', q: 'From rest, distance = ½ × acceleration × time². Use the gradient to find the acceleration.', unit: 'm/s²', tol: .03,
    right: f => 2 * f.m, well: (w, v) => `Without friction, g × sin ${v.a}° gives ${acc(v).toFixed(2)} m/s².`,
    work: f => `<p>Gradient = ½ × acceleration</p><p>Acceleration = 2 × ${f.m.toFixed(3)} = <strong>${(2 * f.m).toFixed(2)} m/s²</strong></p>`,
    slips: [[f => f.m, 'That is the gradient, which is half the acceleration. Multiply by 2.'], [f => f.m / 2, 'You divided by 2. The gradient is already half of the acceleration, so multiply by 2.']] },
  exact: v => acc(v),
  limits: 'The model has no friction or air resistance. A real trolley on a wooden ramp accelerates less.',
  scene: (v, m, u, last) => {
    const A = +v.a * 1.6, p = (last ? 1 : u) ** 2 * v.s, k = 2.7; let s = art.bench + `<path d="M50 416V${190}h26v226zM490 416V${214 + 440 * Math.tan(A * Math.PI / 180)}h20V416z" fill="#8a9097"/><g transform="rotate(${A} 60 190)"><rect x="50" y="186" width="490" height="16" fill="#e3e7ea"/><rect x="50" y="202" width="490" height="10" fill="#9aa5ac"/>`;
    for (let i = 0; i <= 16; i++) s += `<path d="M${90 + i * 27} 202v${i % 5 ? 6 : 12}" stroke="#222" stroke-width="1.500"/>${i % 5 ? '' : art.text(90 + i * 27, 232, i * 10 + ' cm', 14, 'middle')}`;
    s += `<rect x="${90 + p * k - 34}" y="160" width="34" height="24" rx="3" fill="#ffd34d"/><path d="M${90 + p * k - 17} 160v-14h14v14" fill="#1d2529"/>`;
    s += `<path d="M${90 + v.s * k} 186V118h-30" fill="none" stroke="#d5dade" stroke-width="6"/><circle cx="${90 + v.s * k}" cy="152" r="6" fill="#ff5a4a"/></g>`;
    return s + art.screen(410, 30, 150, `${(last ? last.t : m.t * u).toFixed(2)} s`, 'Timer') + art.text(40, 50, `Slope ${v.a}°`, 20) + art.text(40, 76, 'Starts from rest', 15);
  },
  quiz: pick => { const a = pick([2, 3, 4]), t = pick([4, 5, 6]); return [
    [1, 'What does the gradient of a velocity-time graph show?', 'Acceleration', ['Distance', 'Speed', 'Force'], 'Gradient = change in velocity ÷ time.', {}],
    [2, `An object starts from rest and accelerates at ${a} m/s² for ${t} s. How far does it go?`, `${a * t * t / 2} m`, [`${a * t} m`, `${a * t * t} m`, `${a * t / 2} m`], `s = ½at² = ½ × ${a} × ${t}².`, {}],
    [2, `What is the final speed of an object that accelerates from rest at ${a} m/s² for ${t} s?`, `${a * t} m/s`, [`${a + t} m/s`, `${a * t * t / 2} m/s`, `${(t / a).toFixed(1)} m/s`], 'v = u + at, and u = 0.', {}],
    [3, 'The distance is made 4 times longer. How does the time from rest change at the same slope?', 'It doubles', ['It becomes 4 times longer', 'It stays the same', 'It becomes 16 times longer'], 'Distance is proportional to time², so time is proportional to √distance.', { s: 160 }],
    [4, 'A distance-time² graph is straight at first and then curves below the line. What is the best explanation?', 'Air resistance grows as the speed grows', ['Gravity gets weaker', 'The slope gets steeper', 'The timer runs slowly'], 'A growing drag force makes the acceleration smaller, so the object covers less distance than expected.', {}]
  ]; }
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
