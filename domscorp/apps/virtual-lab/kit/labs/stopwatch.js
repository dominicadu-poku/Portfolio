(function (Kit) {
const { round, slip, art } = Kit;
const T = 1.42;
Kit.add({
  id: 'stopwatch', name: 'Beat the stopwatch error', subject: 'Physics', year: 1, code: '1.1.1.CS2', from: 'Physics learner material, SHS 1, Activity 1.20',
  finds: 'See how timing more swings gives a better answer.', wall: ['#3d4a63', '#232c3f'],
  aim: 'Your thumb is up to 0.2 s early or late each time you press a stopwatch. How can you still measure a short time well?',
  steps: ['Time a few swings.', 'Time many swings.', 'Compare the errors.'],
  words: [[/repeat(ed)? (reading|measure)|average reading/, 9], [/percentage (error|uncertainty)|uncertaint/, 9], [/random error|systematic error|reaction time/, 9], [/stop ?watch/, 7], [/accura|precis/, 6]],
  set: { n: { label: 'Swings timed', min: 1, max: 40, step: 1, start: 5 } }, curve: true, need: 5, button: 'Time the swings', time: 1200,
  tip: 'The period is the total time divided by the number of swings.',
  model: v => ({ t: T * v.n, p: 20 / (T * v.n) }), read: (v, m) => { const t = Math.max(.3, round(m.t + slip(.2), 2)); return { n: v.n, t, T: round(t / v.n, 3), p: round(20 / t, 1) }; }, cols: [['n', 'Swings'], ['t', 'Time, s', 2], ['T', 'Period, s', 3], ['p', 'Uncertainty, %', 1]],
  x: { k: 'n', label: 'Swings timed', name: 'swings', max: 42, step: 5 }, y: { k: 'p', label: 'Uncertainty, %', least: 10 }, sweep: () => [1, 2, 4, 7, 12, 20, 30, 40].map(n => ({ n })),
  found: () => 'The error of your thumb stays at 0.2 s, but it is <strong>shared</strong> among more swings.',
  ask: { title: 'Plan a good measurement', q: 'One swing takes 1.42 s. The uncertainty in the total time is 0.2 s. What is the percentage uncertainty when you time <strong>10 swings</strong>?', unit: '%', tol: .03, right: () => 20 / (10 * T), well: () => 'This is why practical guides tell you to time 10 or 20 swings.', work: () => '<p>Total time = 10 × 1.42 = 14.2 s</p><p>Uncertainty = 0.2 ÷ 14.2 × 100 = <strong>1.4%</strong></p>', slips: [[() => 20 / T, 'That is for one swing. Use the time for all ten.'], [() => 2 / 14.2, 'Multiply by 100 for a percentage.']] },
  exact: () => 20 / (10 * T),
  limits: 'The thumb error here is random and never more than 0.2 s. A stopwatch that runs slow has a systematic error, and more swings do not remove that.',
  scene: (v, m, u, last) => {
    const t = last ? 1 : u, a = u && !last ? .35 * Math.cos(u * 30) : .35, X = 160 + 230 * Math.sin(a), Y = 50 + 230 * Math.cos(a); return art.bench + `<path d="M80 38h160v12H80z" fill="#a5672f"/><path d="M160 50L${X} ${Y}" stroke="#fff" stroke-width="3"/><path d="M160 50v260" stroke="#fff" stroke-opacity=".4" stroke-width="2" stroke-dasharray="6 6"/><circle cx="${X}" cy="${Y}" r="24" fill="#ffd34d"/><circle cx="440" cy="190" r="100" fill="#e6eaec"/><path d="M426 66h28v26h-28z" fill="#8a9097"/>` + art.screen(365, 160, 150, (last ? last.t : m.t * t).toFixed(2) + ' s', '') + art.text(440, 244, `${Math.floor(v.n * t)} of ${v.n} swings`, 16, 'middle', '#1d2529') + (last ? art.text(440, 340, `Period ${last.T.toFixed(3)} s, ± ${last.p.toFixed(1)}%`, 18, 'middle') : '');
  },
  quiz: () => [
    [1, 'What kind of error is the reaction time of your thumb?', 'Random error', ['Zero error', 'Parallax error', 'No error'], 'It is sometimes early and sometimes late.', {}],
    [2, 'Why do you repeat a measurement and take the average?', 'To reduce random error', ['To remove a zero error', 'To change the units', 'To make it larger'], 'High and low readings partly cancel.', {}],
    [2, 'Four readings are 5.1, 5.2, 7.9 and 5.0. What should you do about 7.9?', 'Check it and repeat it, as it does not fit', ['Always keep it in the average', 'Change it to 5.1', 'Throw away all four'], 'It may be a mistake. Never change a reading.', {}],
    [3, 'A time of 25.0 s has an uncertainty of 0.5 s. What is the percentage uncertainty?', '2%', ['0.5%', '5%', '50%'], '0.5 ÷ 25.0 × 100', {}],
    [4, 'Readings are very close together but all far from the true value. What are they?', 'Precise but not accurate', ['Accurate but not precise', 'Both', 'Neither'], 'This points to a systematic error.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
