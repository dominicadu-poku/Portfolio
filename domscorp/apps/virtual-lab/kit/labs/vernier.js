(function (Kit) {
const { round, slip, art } = Kit;
const THING = { coin: ['Coin', 'cal', 23.4], marble: ['Marble', 'cal', 15.7], pencil: ['Pencil', 'cal', 7.2], bolt: ['Bolt', 'cal', 11.8], wire: ['Thick wire', 'mic', 1.28], card: ['Stack of card', 'mic', 3.74], bead: ['Glass bead', 'mic', 5.61], nail: ['Nail', 'mic', 2.33] };
const cal = v => THING[v.o][1] === 'cal', size = v => THING[v.o][2];
Kit.add({
  id: 'vernier', name: 'Vernier and micrometer', subject: 'Physics', year: 1, code: '1.1.1.CS2', from: 'Physics learner material, SHS 1, Activities 1.16 and 1.18',
  finds: 'Read two instruments that measure small lengths.', wall: ['#36536b', '#213546'],
  aim: 'Read a vernier calliper to 0.1 mm and a micrometer screw gauge to 0.01 mm.',
  steps: ['Choose an object. The instrument is closed on it for you.', 'Read the main scale, then the small scale.', 'Type your reading below and check it.'],
  words: [[/vernier|calli?per|micrometer|screw gauge/, 9], [/measure.*(thickness|diameter|small length)/, 5], [/least count|precision|accura/, 4], [/errors? in measurement|measurement error/, 4]],
  set: { o: { label: 'Object', of: Object.fromEntries(Object.entries(THING).map(([k, t]) => [k, `${t[0]} (${t[1] === 'cal' ? 'vernier calliper' : 'micrometer'})`])), start: 'coin' } }, fresh: true, need: 0, button: 'Show the reading and record it',
  tip: 'Try to read the scales yourself first. Your answer goes in the box under "Read the instrument".',
  said: (r, v) => cal(v) ? `Main scale ${Math.floor(r.d)} mm, and vernier line ${Math.round(r.d * 10) % 10} meets a main scale line. Reading: ${r.d.toFixed(1)} mm.` : `Sleeve ${(Math.floor(r.d * 2 + 1e-9) / 2).toFixed(1)} mm, thimble ${Math.round((r.d * 100) % 50)}. Reading: ${r.d.toFixed(2)} mm.`,
  model: () => ({}), read: v => ({ thing: THING[v.o][0], tool: cal(v) ? 'Vernier calliper' : 'Micrometer', d: size(v), txt: size(v).toFixed(cal(v) ? 1 : 2), un: cal(v) ? '± 0.1' : '± 0.01' }),
  cols: [['thing', 'Object'], ['tool', 'Instrument'], ['txt', 'Reading, mm'], ['un', 'Least count, mm']],
  sweep: () => Object.keys(THING).map(o => ({ o })),
  ask: { title: 'Read the instrument', q: v => cal(v) ? `What is the width of the ${THING[v.o][0].toLowerCase()}, in millimetres? Read the main scale just before the vernier zero. Then find the vernier line that meets a main scale line exactly.` : `What is the thickness of the ${THING[v.o][0].toLowerCase()}, in millimetres? The marks below the sleeve line are half millimetres. The thimble counts hundredths.`, unit: 'mm', tol: .0005, abs: .004,
    right: (f, v) => size(v), well: (w, v) => cal(v) ? 'A vernier calliper reads to 0.1 mm.' : 'A micrometer reads to 0.01 mm.',
    work: (f, v) => { const d = size(v); if (cal(v)) return `<p>Main scale before the vernier zero: ${Math.floor(d)} mm</p><p>Vernier line that meets a main scale line: ${Math.round(d * 10) % 10}, so add 0.${Math.round(d * 10) % 10} mm</p><p>Reading = <strong>${d.toFixed(1)} mm</strong></p>`; const s = Math.floor(d * 2 + 1e-9) / 2; return `<p>Sleeve: ${s.toFixed(1)} mm</p><p>Thimble: ${Math.round((d - s) * 100)} hundredths = ${(d - s).toFixed(2)} mm</p><p>Reading = <strong>${d.toFixed(2)} mm</strong></p>`; },
    slips: [[(f, v) => Math.floor(size(v)), 'That is only the main scale. Add the part from the small scale.'], [(f, v) => cal(v) ? size(v) / 10 : (size(v) % 1 >= .5 ? size(v) - .5 : size(v) + .5), 'Check the unit in millimetres, and look again for the half-millimetre mark on the sleeve.']] },
  exact: v => size(v),
  limits: 'Both instruments have no zero error here. Always close a real instrument first and check that it reads zero.',
  scene: v => {
    const d = size(v), steel = '#d5dade', dark = '#1d2529'; let s = art.bench;
    if (cal(v)) {
      const w = d * 7; s += `<path d="M60 60h430v26H60zM60 60h22v110l-10 18-12-18z" fill="${steel}" stroke="#7d878d"/><path d="M${82 + w} 52h92v42h-70v76l-10 18-12-18z" fill="#b9c2c8" stroke="#7d878d"/><rect x="82" y="104" width="${w}" height="${Math.min(60, w)}" rx="${d < 20 ? 8 : 20}" fill="#d9a441" stroke="#8a6320"/>`;
      const from = Math.floor(d) - 4, k = 24, x = m => 40 + (m - from) * k; s += `<rect x="30" y="226" width="540" height="150" rx="8" fill="#f7f8f6"/><clipPath id="vz"><rect x="30" y="226" width="540" height="150"/></clipPath><g clip-path="url(#vz)"><rect x="${x(d) - 14}" y="300" width="260" height="76" fill="#cfd9de"/>`;
      for (let m = Math.max(0, from); m <= from + 23; m++) s += `<path d="M${x(m)} 300v-${m % 10 ? m % 5 ? 20 : 30 : 40}" stroke="${dark}" stroke-width="2"/>${m % 5 ? '' : art.text(x(m), 252, m, 17, 'middle', dark)}`;
      for (let i = 0; i <= 10; i++) s += `<path d="M${x(d + i * .9)} 300v${i % 5 ? 22 : 32}" stroke="#a11d12" stroke-width="2"/>${i % 5 ? '' : art.text(x(d + i * .9), 354, i, 17, 'middle', '#a11d12')}`;
      return s + '</g>' + art.text(300, 214, 'Close-up. Black: main scale, mm. Red: vernier scale.', 16, 'middle') + art.text(300, 400, 'Read where the red 0 sits, then find the red line that meets a black line.', 14, 'middle');
    }
    const k = 30, x0 = 190, e = x0 + d * k, y = 220, c = (d * 100) % 50; s += `<path d="M60 150q-34 0-34 40v110q0 60 60 60h60v-34H92q-28 0-28-30V206h30v-28z" fill="#6d7a83"/><rect x="${94}" y="204" width="26" height="32" fill="${steel}"/><rect x="120" y="${220 - 6 - d * 3}" width="${8 + d * 3}" height="${12 + d * 6}" rx="3" fill="#d9a441"/><rect x="${128 + d * 3}" y="204" width="${62 - d * 3}" height="32" fill="${steel}"/><path d="M146 326h30V190h14v170h-44z" fill="#6d7a83"/>`;
    s += `<rect x="${x0 - 4}" y="176" width="240" height="88" fill="#eef1f0"/><path d="M${x0} ${y}H${e}" stroke="${dark}" stroke-width="2"/>`;
    for (let i = 0; i <= 14; i++) { const m = i / 2; if (m <= d + 1e-9) s += `<path d="M${x0 + m * k} ${y}v${i % 2 ? 16 : -16}" stroke="${dark}" stroke-width="2"/>${i % 2 || (m % 5 && m) ? '' : art.text(x0 + m * k, y - 22, m, 15, 'middle', dark)}`; }
    s += `<path d="M${e} 150h22v140h-22z" fill="#dfe5e8"/><rect x="${e}" y="130" width="${150}" height="180" rx="6" fill="#c3ccd2" stroke="#7d878d"/><rect x="${e + 150}" y="180" width="40" height="80" rx="6" fill="#8b969d"/><clipPath id="mt"><rect x="${e}" y="130" width="150" height="180"/></clipPath><g clip-path="url(#mt)">`;
    for (let i = -8; i <= 8; i++) { const n = Math.round(c) + i, q = (n + 50) % 50, yy = y - i * 13 ; s += `<path d="M${e} ${yy}h${q % 5 ? 18 : 30}" stroke="${dark}" stroke-width="2"/>${q % 5 ? '' : art.text(e + 38, yy + 6, q, 17, 'start', dark)}`; }
    return s + '</g>' + art.text(300, 60, 'Micrometer screw gauge, close-up', 17, 'middle') + art.text(300, 84, 'Marks above the line: whole mm. Marks below: half mm.', 15, 'middle') + art.text(300, 390, 'The sleeve line points to the thimble reading.', 15, 'middle');
  },
  quiz: pick => { const a = pick([12, 17, 24]), b = pick([3, 6, 8]); return [
    [1, 'What is the least count of a common vernier calliper?', '0.1 mm', ['1 mm', '0.01 mm', '0.5 mm'], 'Ten vernier divisions cover 9 mm, so each step is 0.1 mm.', { o: 'coin' }],
    [2, `The vernier zero is just after ${a} mm, and vernier line ${b} meets a main scale line. What is the reading?`, `${a}.${b} mm`, [`${a + b}.0 mm`, `${a}.0${b} mm`, `${a - 1}.${b} mm`], `Reading = ${a} + 0.${b}.`, { o: 'marble' }],
    [2, 'A micrometer sleeve shows 5.5 mm and the thimble shows 32. What is the reading?', '5.82 mm', ['5.532 mm', '8.70 mm', '5.32 mm'], 'The thimble counts hundredths, so add 0.32 mm.', { o: 'bead' }],
    [3, 'Which instrument should you use for the diameter of a thin wire?', 'A micrometer screw gauge', ['A metre rule', 'A vernier calliper', 'A measuring tape'], 'The wire is about 1 mm thick, so you need to read to 0.01 mm.', { o: 'wire' }],
    [4, 'A closed calliper reads 0.2 mm. An object then reads 14.6 mm. What is its true width?', '14.4 mm', ['14.8 mm', '14.6 mm', '14.2 mm'], 'The zero error is +0.2 mm, so subtract it.', {}]
  ]; }
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
