(function (Kit) {
const { round, slip, art } = Kit;
const k = v => .15 * v.I * (v.c === 'iron' ? 1 : .7);
Kit.add({
  id: 'electromagnet', name: 'Electromagnet', subject: 'Physics', year: 1, code: '1.3.2.CS1', from: 'Physics learner material, SHS 1, Activity 6.20',
  finds: 'Wind more turns and pick up more clips.', wall: ['#7a2f14', '#4b1c0b'],
  aim: 'Wind wire on a core and pass a current. What makes the electromagnet stronger?',
  steps: ['Set the number of turns and the current.', 'Count the clips it lifts, then switch off.', 'Plot clips against turns.'],
  words: [[/electro.?magnet/, 10], [/solenoid/, 7], [/\bcoil\b|number of turns/, 4], [/paper ?clips/, 5], [/soft iron|steel core/, 6], [/magnet/, 2]],
  set: { N: { label: 'Turns of wire', min: 10, max: 100, step: 10, unit: '', start: 50 }, I: { label: 'Current', of: { 1: '1 A', 2: '2 A', 3: '3 A' }, start: '2' }, c: { label: 'Core', of: { iron: 'Soft iron', steel: 'Steel' }, start: 'iron' } }, hold: ['I', 'c'], button: 'Count the clips',
  tip: 'After each count the current is switched off. Look at how many clips stay on.',
  model: v => ({ n: k(v) * v.N }), read: (v, m) => { const n = Math.max(0, round(m.n + slip(1), 0)); return { N: v.N, n, off: v.c === 'iron' ? 0 : Math.round(n * .4) }; },
  cols: [['N', 'Turns'], ['n', 'Clips, current on'], ['off', 'Clips, current off']],
  x: { k: 'N', label: 'Turns', name: 'number of turns', max: 110, step: 20 }, y: { k: 'n', label: 'Clips lifted', max: 50, step: 10 },
  sweep: () => [10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map(N => ({ N })),
  found: (f, v) => `Gradient = <strong>${f.m.toFixed(2)} clips per turn</strong> at ${v.I} A. ${v.c === 'iron' ? 'Soft iron loses its magnetism when the current stops.' : 'Steel keeps some magnetism when the current stops.'}`,
  ask: { title: 'Design a magnet', q: v => `How many turns would you need to lift <strong>${v.I * 5} clips</strong> with ${v.I} A and this core?`, unit: 'turns', tol: .08, right: (f, v) => (v.I * 5 - f.c) / f.m, well: () => 'You used the line to plan a design.', work: (f, v) => `<p>Your line: clips = ${f.m.toFixed(3)} × turns ${f.c < 0 ? '−' : '+'} ${Math.abs(f.c).toFixed(2)}</p><p>Turns = <strong>${((v.I * 5 - f.c) / f.m).toFixed(0)}</strong></p>` },
  exact: v => v.I * 5 / k(v), close: .2,
  limits: 'In a real core the strength stops growing once the iron is fully magnetised. The model leaves this out. A coil gets hot, so switch it on only for short times.',
  scene: (v, m, u, last) => {
    const n = last ? last.n : 0; let s = art.bench + `<path d="M60 416V60h16v356zM60 84h240v14H60z" fill="#8a9097"/><rect x="284" y="90" width="32" height="170" rx="4" fill="${v.c === 'iron' ? '#8b969d' : '#c3ccd2'}"/>`;
    const t = Math.ceil(v.N / 5); for (let i = 0; i < t; i++) s += `<path d="M276 ${118 + i * 6}q24 9 48 2" stroke="#e08a3c" stroke-width="4.500" fill="none"/>`;
    s += `<path d="M276 118H200V330H400M324 ${114 + t * 6}H460V300" fill="none" stroke="#e08a3c" stroke-width="4"/><rect x="396" y="300" width="130" height="50" rx="6" fill="#1d2529"/>` + art.text(461, 332, v.I + ' A', 22, 'middle', '#8dffb0', 800);
    for (let i = 0; i < n; i++) { const c = i % 7, r = Math.floor(i / 7); s += `<rect x="${267 + c * 9.500}" y="${262 + r * 17}" width="7" height="19" rx="3.500" fill="none" stroke="#fff" stroke-width="1.800"/>`; }
    for (let i = n; i < 50; i++) s += `<rect x="${240 + (i * 37) % 130}" y="${402 + (i * 7) % 8}" width="17" height="6" rx="3" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.500"/>`;
    return s + art.text(350, 80, `${v.N} turns, ${v.c === 'iron' ? 'soft iron' : 'steel'} core`, 18) + art.text(345, 230, last ? `${n} clips` : 'Ready', 24);
  },
  quiz: () => [
    [1, 'Which change makes an electromagnet stronger?', 'More turns of wire', ['Less current', 'A wooden core', 'Thinner paper clips'], 'More turns, more current and an iron core all make it stronger.', { N: 100 }],
    [2, 'Why is soft iron used for the core of an electric bell?', 'It loses its magnetism when the current stops', ['It keeps its magnetism for ever', 'It is a good insulator', 'It is lighter than wood'], 'The hammer must be released each time the current stops.', { c: 'iron' }],
    [2, 'A coil of 40 turns lifts 12 clips. How many would 60 turns lift at the same current?', '18', ['12', '24', '32'], 'Clips are proportional to turns: 12 × 60 ÷ 40.', {}],
    [3, 'What happens when the current in the coil is reversed?', 'The north and south poles swap', ['The magnet stops working', 'The magnet gets twice as strong', 'Nothing changes'], 'The direction of the field follows the direction of the current.', {}],
    [4, 'Which core would you choose for a magnet that must stay magnetic with no current?', 'Steel', ['Soft iron', 'Copper', 'Wood'], 'Steel is harder to magnetise, but it keeps its magnetism.', { c: 'steel' }]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
