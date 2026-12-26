(function (Kit) {
const { round, slip, art } = Kit;
const TH = { a: 2, b: 3.5, c: 5 };
Kit.add({
  id: 'halflife', name: 'Half-life', subject: 'Physics', year: 2, code: '2.4.2.CS1', from: 'Physics learner material, SHS 2, Activity 4.13',
  finds: 'Watch a radioactive source fade and time its half-life.', wall: ['#4a5a1a', '#2d380f'],
  aim: 'Count the radiation from a source as time passes. How long does it take to halve?',
  steps: ['Choose a source.', 'Set the time and take a count.', 'Use the curve to find the half-life.'],
  words: [[/half.?li(fe|ves)/, 10], [/radioactive decay|decay (curve|constant|rate)/, 8], [/carbon.?(14|dating)/, 7], [/\bdecay/, 5]],
  set: { s: { label: 'Source', of: { a: 'Source A', b: 'Source B', c: 'Source C' }, start: 'b' }, t: { label: 'Time', min: 0, max: 15, step: .5, unit: ' min', dp: 1, start: 0 } }, hold: ['s'], curve: true, need: 6, button: 'Take a count',
  tip: 'The background of 20 counts per minute has already been taken away in the last column.',
  model: v => ({ f: .5 ** (v.t / TH[v.s]) }), read: (v, m) => { const n = Math.max(20, Math.round(20 + 800 * m.f + slip(1.6) * Math.sqrt(20 + 800 * m.f))); return { t: v.t, n, c: n - 20 }; }, cols: [['t', 'Time, min', 1], ['n', 'Count per minute'], ['c', 'Without background']],
  x: { k: 't', label: 'Time, min', name: 'time', max: 15, step: 3 }, y: { k: 'c', label: 'Count without background', max: 900, step: 100 },
  sweep: () => [0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 15].map(t => ({ t })),
  found: () => 'The count falls quickly at first and then more slowly. In each half-life it falls to half of what it was. Find where your curve crosses 400, then 200.',
  ask: { title: 'Read the half-life', q: 'The count starts at about 800. Use your curve to find the time when it reaches 400, and check with 200. What is the half-life, in <strong>minutes</strong>?', unit: 'min', tol: .1, right: (f, v) => TH[v.s], well: (w, v) => `The half-life of this source is ${TH[v.s]} minutes.`, work: (f, v) => `<p>800 to 400 takes one half-life. 800 to 200 takes two.</p><p>400 is reached at about ${TH[v.s]} min and 200 at about ${2 * TH[v.s]} min.</p><p>Half-life = <strong>${TH[v.s]} min</strong></p>`, slips: [[(f, v) => 2 * TH[v.s], 'That is the time to reach a quarter, which is two half-lives.']] },
  exact: v => TH[v.s],
  limits: 'Decay is random, so real counts jump about, and so do these. Each dot in the drawing stands for a very large number of atoms.',
  scene: (v, m, u, last) => {
    let s = art.bench + '<rect x="50" y="110" width="250" height="250" rx="10" fill="#10140a" stroke="#c9ced1" stroke-width="4"/>', left = Math.round(144 * m.f); for (let i = 0; i < 144; i++) { const on = (i * 89) % 144 < left; s += `<circle cx="${70 + (i % 12) * 19}" cy="${130 + Math.floor(i / 12) * 19}" r="7" fill="${on ? '#d8f04a' : '#4a5140'}"/>`; }
    s += `<path d="M330 200h140v60H330z" fill="#c3ccd2"/><path d="M316 196h14v68h-14z" fill="#e0b14a"/><path d="M400 260v156" stroke="#8a9097" stroke-width="12"/>` + art.text(400, 236, 'Counter', 17, 'middle', '#1d2529', 800);
    return s + art.screen(350, 90, 170, last ? last.n : '–', 'Count per minute') + art.text(175, 84, `${Math.round(m.f * 100)}% of the atoms are left`, 18, 'middle') + art.text(505, 320, v.t.toFixed(1) + ' min', 24, 'middle');
  },
  quiz: pick => { const h = pick([3, 5, 8]); return [
    [1, 'What is half-life?', 'The time for half of the radioactive atoms to decay', ['Half of the life of an atom', 'The time for all the atoms to decay', 'The time between two counts'], 'It is the same however many atoms you start with.', {}],
    [2, `A source has a half-life of ${h} hours. What fraction is left after ${3 * h} hours?`, '1/8', ['1/3', '1/6', '1/4'], 'Three half-lives: ½ × ½ × ½.', {}],
    [2, 'The source is heated. What happens to its half-life?', 'It does not change', ['It gets shorter', 'It gets longer', 'It becomes zero'], 'Decay happens in the nucleus and is not affected by heat.', {}],
    [3, 'A count falls from 640 to 80 in 12 days. What is the half-life?', '4 days', ['3 days', '1.5 days', '6 days'], '640, 320, 160, 80 is three half-lives.', {}],
    [4, 'Old wood has 1/4 of the carbon-14 of living wood. How old is it? (half-life 5730 years)', '11 460 years', ['5730 years', '22 920 years', '1433 years'], 'One quarter is two half-lives.', {}]
  ]; }
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
