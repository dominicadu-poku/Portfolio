(function (Kit) {
const { round, slip, art } = Kit;
Kit.add({
  id: 'collision', name: 'Collisions', subject: 'Physics', year: 3, code: '3.1.3.CS1', from: 'Physics learner material, SHS 3, Activity 9.11',
  finds: 'Crash two gliders and check their momentum.', wall: ['#5a2330', '#38151e'],
  aim: 'Send a glider into one that is standing still. What stays the same in a collision?',
  steps: ['Choose how the gliders meet and their masses.', 'Set the speed and release.', 'Compare the total momentum before and after.'],
  words: [[/collision|collide|crash/, 9], [/momentum/, 8], [/inelastic|elastic collision/, 8], [/impulse/, 6], [/recoil/, 6]],
  set: { k: { label: 'They', of: { stick: 'Stick together', bounce: 'Bounce apart' }, start: 'stick' }, m: { label: 'Glider B', of: { 0.2: '0.2 kg', 0.4: '0.4 kg', 0.6: '0.6 kg' }, start: '0.4' }, u: { label: 'Speed of glider A', min: .2, max: 1.2, step: .1, unit: ' m/s', dp: 1, start: .8 } }, hold: ['k', 'm'], button: 'Release glider A', time: 1800,
  tip: 'Glider A has a mass of 0.4 kg. Glider B is still at the start.',
  model: v => { const M = +v.m, s = v.k === 'stick'; return { a: s ? .4 * v.u / (.4 + M) : (.4 - M) / (.4 + M) * v.u, b: s ? .4 * v.u / (.4 + M) : .8 * v.u / (.4 + M) }; },
  read: (v, m) => { const n = () => slip(.008), a = round(m.a + (v.k === 'stick' || m.a ? n() : 0), 2), b = v.k === 'stick' ? a : round(m.b + n(), 2), M = +v.m; return { u: v.u, a, b, p: round(.4 * v.u, 3), q: round(.4 * a + M * b, 3), e: round(.2 * v.u ** 2 * 1000, 0), f: round((.2 * a * a + M / 2 * b * b) * 1000, 0) }; },
  cols: [['u', 'A before, m/s', 1], ['a', 'A after, m/s', 2], ['b', 'B after, m/s', 2], ['p', 'Momentum before', 3], ['q', 'Momentum after', 3], ['e', 'Energy before, mJ'], ['f', 'Energy after, mJ']],
  x: { k: 'p', label: 'Momentum before, kg m/s', name: 'speed', max: .5, step: .1, dp: 1 }, y: { k: 'q', label: 'Momentum after, kg m/s', max: .6, step: .1, dp: 1 },
  sweep: () => [.2, .4, .6, .8, 1, 1.2].map(u => ({ u })),
  found: (f, v) => `Gradient = <strong>${f.m.toFixed(2)}</strong>, which is about 1. Momentum is conserved. ${v.k === 'stick' ? 'Kinetic energy is not: some of it is lost when they stick.' : 'Here kinetic energy is almost the same too, so the collision is elastic.'}`,
  ask: { title: 'Use the rule', q: 'A 1200 kg taxi moving at 10 m/s hits a parked 800 kg car, and they stick together. How fast do they move just after?', unit: 'm/s', tol: .01, right: () => 6, well: () => 'Investigators use this to work out speeds after a crash.', work: () => '<p>Momentum before = 1200 × 10 = 12 000 kg m/s</p><p>Total mass = 2000 kg</p><p>Speed = 12 000 ÷ 2000 = <strong>6 m/s</strong></p>', slips: [[() => 15, 'Divide by the total mass of both cars.'], [() => 10, 'The taxi must share its momentum with the car.']] },
  exact: () => 6,
  limits: 'The air track has no friction. "Bounce apart" uses magnets that repel, so no kinetic energy is lost. Real bumpers lose some.',
  scene: (v, m, u, last) => {
    const w = 70, wb = 50 + v.m * 80, hit = 330 - w, t = last ? 1 : u, a = t < .5 ? 60 + (hit - 60) * t * 2 : hit + m.a / v.u * 200 * (t - .5) * 2, b = t < .5 ? 330 : 330 + m.b / v.u * (v.k === 'stick' ? 200 : 140) * (t - .5) * 2, ar = (x, s, c) => Math.abs(s) < .02 ? '' : `<path d="M${x} 196h${s * 70}" stroke="${c}" stroke-width="6"/><path d="M${x + s * 70} 186l${s > 0 ? 15 : -15} 10${s > 0 ? -15 : ' 15'} 10z" fill="${c}"/>`; let s = art.bench + '<path d="M20 300h560v16H20z" fill="#e3e7ea"/><path d="M50 316h20v100H50zM530 316h20v100h-20z" fill="#8a9097"/>';
    const A = t < .5 ? a : (v.k === 'stick' ? Math.min(a, b - w) : a); s += `<rect x="${A}" y="256" width="${w}" height="40" rx="5" fill="#ffd34d"/><rect x="${b}" y="256" width="${wb}" height="40" rx="5" fill="#6ac0ff"/>` + art.text(A + w / 2, 283, 'A', 20, 'middle', '#1d2529', 800) + art.text(b + wb / 2, 283, 'B', 20, 'middle', '#1d2529', 800) + ar(A + 30, t < .5 ? v.u : m.a, '#ffd34d') + (t < .5 ? '' : ar(b + 30, m.b, '#6ac0ff').replaceAll('196', '226').replaceAll(' 186l', ' 216l'));
    return s + art.screen(40, 40, 160, (t < .5 ? v.u : last ? last.a : m.a).toFixed(2).replace('-', '−') + ' m/s', 'Glider A') + art.screen(400, 40, 160, (t < .5 ? 0 : last ? last.b : m.b).toFixed(2) + ' m/s', 'Glider B');
  },
  quiz: pick => { const m = pick([2, 3, 5]); return [
    [1, 'What is momentum?', 'Mass × velocity', ['Mass × acceleration', 'Force × distance', 'Mass ÷ velocity'], 'Its unit is kg m/s.', {}],
    [2, `A ${m} kg trolley moves at 4 m/s and sticks to a still ${m} kg trolley. What is their speed?`, '2 m/s', ['4 m/s', '8 m/s', '1 m/s'], 'The mass doubles, so the speed halves.', { k: 'stick' }],
    [2, 'What is conserved in every collision with no outside force?', 'Total momentum', ['Total kinetic energy', 'The speed of each object', 'The shape of the objects'], 'Kinetic energy is conserved only in elastic collisions.', {}],
    [3, 'Why does a car have crumple zones?', 'The crash lasts longer, so the force is smaller', ['The car becomes heavier', 'The momentum disappears', 'The car stops at once'], 'Force = change in momentum ÷ time.', {}],
    [4, 'A 0.01 kg bullet leaves a 4 kg gun at 400 m/s. How fast does the gun move back?', '1 m/s', ['400 m/s', '0.1 m/s', '100 m/s'], '0.01 × 400 = 4 kg m/s, and 4 ÷ 4 = 1 m/s.', {}]
  ]; }
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
