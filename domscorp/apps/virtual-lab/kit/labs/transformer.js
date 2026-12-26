(function (Kit) {
const { round, slip, art } = Kit;
Kit.add({
  id: 'transformer', name: 'Transformer', subject: 'Physics', year: 3, code: '3.3.3.CS3', from: 'Physics learner material, SHS 3, Activities 8.15 and 8.17',
  finds: 'Change the turns and step a voltage up or down.', wall: ['#5c3b1e', '#392412'],
  aim: 'Wind different coils on an iron core. How do the turns decide the output voltage?',
  steps: ['Choose the input voltage and the first coil.', 'Change the turns on the second coil.', 'Plot the output voltage against the turns.'],
  words: [[/transformers?/, 10], [/step.?(up|down)/, 9], [/(primary|secondary) (coil|turns|voltage)/, 9], [/turns ratio/, 9]],
  set: { V: { label: 'Input voltage', of: { 6: '6 V a.c.', 12: '12 V a.c.', dc: '12 V d.c.' }, start: '12' }, p: { label: 'Turns on the first coil', of: { 200: '200', 400: '400' }, start: '400' }, n: { label: 'Turns on the second coil', min: 50, max: 800, step: 50, unit: '', start: 200 } }, hold: ['V', 'p'],
  tip: 'Try the d.c. input as well. What does the output meter show?',
  model: v => ({ o: v.V === 'dc' ? 0 : v.V * v.n / v.p }), read: (v, m) => ({ V: v.V === 'dc' ? '12 d.c.' : v.V + ' a.c.', p: +v.p, n: v.n, o: m.o ? round(m.o * (1 + slip(.02)), 1) : 0 }), cols: [['V', 'Input, V'], ['p', 'First coil'], ['n', 'Second coil'], ['o', 'Output, V', 1]],
  x: { k: 'n', label: 'Turns on the second coil', name: 'turns', max: 800, step: 200 }, y: { k: 'o', label: 'Output, V', least: 5 },
  sweep: () => [50, 200, 350, 500, 650, 800].map(n => ({ n })),
  found: (f, v) => v.V === 'dc' ? 'With d.c. there is <strong>no output</strong>. A steady current makes a steady field, and only a changing field induces a voltage.' : `Gradient = <strong>${f.m.toFixed(4)} V per turn</strong>. Each turn gives the same voltage on both coils.`,
  ask: { title: 'Design a phone charger', q: 'A transformer must change 230 V to <strong>12 V</strong>. The first coil has 1150 turns. How many turns does the second coil need?', unit: 'turns', tol: .01, right: () => 60, well: () => 'Fewer turns on the second coil make a step-down transformer.', work: () => '<p>Turns ÷ 1150 = 12 ÷ 230</p><p>Turns = 1150 × 12 ÷ 230 = <strong>60</strong></p>', slips: [[() => 22042, 'You stepped the voltage up. The output is smaller, so there must be fewer turns.']] },
  exact: () => 60,
  limits: 'The transformer loses no energy here. Real ones lose a little as heat in the coils and the core. Never connect a home-made transformer to the mains.',
  scene: (v, m) => {
    const dc = v.V === 'dc'; let s = art.bench + '<path d="M200 90H420V350H200zM250 140V300H370V140z" fill="#8b969d" fill-rule="evenodd"/>'; for (let i = 1; i < 4; i++) s += `<path d="M${200 + i * 12} ${90 + i * 12}H${420 - i * 12}V${350 - i * 12}H${200 + i * 12}z" fill="none" stroke="#6c777e"/>`;
    const coil = (x, n, c) => { const k = Math.max(3, Math.round(n / 32)); let q = ''; for (let i = 0; i < k; i++) q += `<path d="M${x - 8} ${222 - k * 2.900 + i * 5.8}q33 9 66 1" fill="none" stroke="${c}" stroke-width="4.500"/>`; return q; }; s += coil(200, +v.p, '#e08a3c') + coil(370, v.n, '#7fc0ff');
    s += `<path d="M192 ${222 - v.p / 11}H176V205H160M192 ${222 + v.p / 11}H176V230H160" fill="none" stroke="#e08a3c" stroke-width="4"/><path d="M428 ${222 - v.n / 11}H440V205H450M428 ${222 + v.n / 11}H440V230H450" fill="none" stroke="#7fc0ff" stroke-width="4"/>`;
    if (!dc) s += '<path d="M225 115H395V325H225z" fill="none" stroke="#ffe27a" stroke-width="3" stroke-dasharray="10 8"/>'; return s + art.screen(30, 190, 130, dc ? '12 V d.c.' : v.V + ' V', 'Input') + art.screen(450, 190, 130, m.o.toFixed(1) + ' V', 'Output') + art.text(225, 78, v.p + ' turns', 17, 'middle') + art.text(395, 78, v.n + ' turns', 17, 'middle') + art.text(310, 386, dc ? 'Steady field: nothing is induced' : m.o > +v.V ? 'Step-up' : m.o < +v.V ? 'Step-down' : 'Same voltage', 18, 'middle');
  },
  quiz: pick => { const k = pick([2, 4, 5]); return [
    [1, 'What does a step-up transformer do?', 'Raises the voltage', ['Raises the power', 'Changes a.c. to d.c.', 'Raises the frequency'], 'It has more turns on the second coil.', { n: 800 }],
    [2, `The second coil has ${k} times the turns of the first. The input is 10 V a.c. What is the output?`, `${10 * k} V`, [`${10 / k} V`, `${10 + k} V`, '10 V'], 'The voltage goes up in the same ratio as the turns.', {}],
    [2, 'Why does a transformer not work with d.c.?', 'The magnetic field does not change', ['The current is too small', 'The iron melts', 'The voltage is too low'], 'Induction needs a changing field.', { V: 'dc' }],
    [3, 'An ideal transformer takes 2 A at 230 V and gives 23 V. What is the output current?', '20 A', ['0.2 A', '2 A', '200 A'], 'Power in = power out: 460 W ÷ 23 V.', {}],
    [4, 'Why is the core made of thin sheets with insulation between them?', 'To cut down eddy currents and heat', ['To make it lighter', 'To make it look better', 'To raise the resistance of the coils'], 'The insulation breaks the paths of the currents in the iron.', {}]
  ]; }
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
