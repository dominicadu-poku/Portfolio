(function (Kit) {
const { round, slip, art } = Kit;
const cs = v => 331.4 + .6 * v.T;
Kit.add({
  id: 'echo', name: 'Echo from a wall', subject: 'Physics', year: 2, code: '2.2.2.CS2', from: 'Physics learner material, SHS 2, Activity 7.18',
  finds: 'Time an echo and find the speed of sound.', wall: ['#6ea7c9', '#1d3a4d'],
  aim: 'Clap in front of a tall wall. How long does the echo take to come back?',
  steps: ['Set your distance from the wall.', 'Clap and time the echo.', 'Plot the distance travelled against time.'],
  words: [[/\becho(es)?\b/, 10], [/sonar|ultrasound|\bbats?\b/, 7], [/speed of sound/, 6], [/\bclap/, 6], [/sound.*(reflect|wall)|thunder/, 5]],
  set: { d: { label: 'Distance to the wall', min: 50, max: 300, step: 25, unit: ' m', start: 150 }, T: { label: 'Air temperature', of: { 15: '15 °C, harmattan night', 25: '25 °C', 35: '35 °C, hot afternoon' }, start: '25' } }, hold: ['T'], button: 'Clap', time: 1500,
  tip: 'The sound goes to the wall and back, so it travels twice the distance.',
  model: v => ({ t: 2 * v.d / cs(v) }), read: (v, m) => ({ d: v.d, D: 2 * v.d, t: round(m.t + slip(.02), 2) }), cols: [['d', 'Distance to wall, m'], ['D', 'Distance travelled, m'], ['t', 'Time, s', 2]],
  x: { k: 't', label: 'Time, s', name: 'distance', max: 2, step: .4, dp: 1 }, y: { k: 'D', label: 'Distance travelled, m', max: 600, step: 100 },
  sweep: () => [50, 100, 150, 200, 250, 300].map(d => ({ d })),
  found: f => `Gradient = <strong>${f.m.toFixed(0)} m/s</strong>. This is the speed of sound in the air.`,
  ask: { title: 'Use an echo to measure depth', q: 'A fishing boat at Tema sends a sound pulse to the sea bed. The echo returns after <strong>0.24 s</strong>. Sound travels at 1500 m/s in sea water. How deep is the sea?', unit: 'm', tol: .01, right: () => 180, well: () => 'This is how sonar works.', work: () => '<p>Distance travelled = 1500 × 0.24 = 360 m</p><p>Depth = 360 ÷ 2 = <strong>180 m</strong></p>', slips: [[() => 360, 'The sound goes down and back. Divide by 2.']] },
  exact: () => 180,
  limits: 'There is no wind and the wall is flat. The timer is electronic. With a hand-held stopwatch the errors are much larger, so time many claps in a row.',
  scene: (v, m, u, last) => {
    const x = 520 - v.d * 1.4, p = last ? 0 : u, sx = p < .5 ? x + (520 - x) * p * 2 : 520 - (520 - x) * (p - .5) * 2; let s = `<path d="M0 360h600v56H0z" fill="#5a8a4a"/>${art.bench}<rect x="520" y="90" width="80" height="280" fill="#b5653a"/>`; for (let i = 0; i < 14; i++) s += `<path d="M520 ${90 + i * 20}h80M${540 + (i % 2) * 20} ${90 + i * 20}v20" stroke="#7a3f1c" stroke-width="2"/>`;
    s += `<circle cx="${x - 8}" cy="280" r="13" fill="#6b3f22"/><path d="M${x - 22} 296h28l4 44h-36z" fill="#e0b14a"/><path d="M${x - 18} 340v28M${x + 2} 340v28" stroke="#1d2529" stroke-width="7"/><path d="M${x + 2} 302l20-8" stroke="#6b3f22" stroke-width="7"/>`;
    if (p > 0 && p < 1) for (let i = 0; i < 3; i++) { const q = p < .5 ? -1 : 1, z = sx + q * i * 12; s += `<path d="M${z} 268q${-q * 14} 26 0 52" fill="none" stroke="#fff" stroke-width="4" stroke-opacity="${1 - i * .28}"/>`; }
    return s + `<path d="M${x} 392H520" stroke="#fff" stroke-width="3"/>` + art.text((x + 520) / 2, 386, v.d + ' m', 18, 'middle') + art.screen(40, 40, 160, (last ? last.t : m.t * u).toFixed(2) + ' s', 'Timer');
  },
  quiz: pick => { const t = pick([2, 3, 4]); return [
    [1, 'What is an echo?', 'A sound that is reflected back to you', ['A sound that bends round a corner', 'Two sounds made together', 'A very low sound'], 'Hard, flat surfaces reflect sound well.', {}],
    [2, `An echo returns after ${t} s. How far away is the cliff? (speed 340 m/s)`, `${170 * t} m`, [`${340 * t} m`, `${680 * t} m`, `${(340 / t).toFixed(0)} m`], 'Distance = speed × time ÷ 2.', {}],
    [2, 'What happens to the speed of sound when the air gets warmer?', 'It increases', ['It decreases', 'It stays the same', 'It becomes zero'], 'The particles move faster and pass the sound on sooner.', { T: '35' }],
    [3, 'You see lightning 3 s before you hear the thunder. About how far away is the storm?', '1 km', ['100 m', '3 km', '10 km'], '340 m/s × 3 s is about 1000 m. Light arrives almost at once.', {}],
    [4, 'Why are the walls of a cinema covered with soft material?', 'To absorb sound so that echoes do not blur the speech', ['To make the sound louder', 'To keep the room warm', 'To make sound travel faster'], 'Many echoes together are called reverberation.', {}]
  ]; }
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
