(function (Kit) {
const { round, slip, art } = Kit;
const N = { h2: ['Hydrogen-2', 1, 2, 1.112], he4: ['Helium-4', 2, 4, 7.074], li7: ['Lithium-7', 3, 7, 5.606], c12: ['Carbon-12', 6, 12, 7.68], o16: ['Oxygen-16', 8, 16, 7.976], fe56: ['Iron-56', 26, 56, 8.79], kr92: ['Krypton-92', 36, 92, 8.513], ba141: ['Barium-141', 56, 141, 8.326], u235: ['Uranium-235', 92, 235, 7.591] };
Kit.add({
  id: 'binding', name: 'Binding energy', subject: 'Physics', year: 3, code: '3.4.2.CS1', from: 'Physics learner material, SHS 3, Activity 4.9',
  finds: 'Compare nuclei and see why fission gives energy.', wall: ['#4f2a14', '#321a0c'],
  aim: 'How strongly is each nucleus held together? Use the pattern to explain nuclear energy.',
  steps: ['Choose a nucleus.', 'Record the binding energy per nucleon.', 'Use the curve to find the energy from fission.'],
  words: [[/binding energy/, 10], [/fission|fusion/, 9], [/mass defect/, 10], [/nuclear (energy|power|reactor)/, 8], [/e ?= ?mc/, 7]],
  set: { n: { label: 'Nucleus', of: Object.fromEntries(Object.entries(N).map(([k, x]) => [k, x[0]])), start: 'fe56' } }, curve: true, need: 6, button: 'Record this nucleus',
  tip: 'A nucleon is a proton or a neutron. A higher value means that the nucleus is held together more tightly.',
  model: v => { const [, Z, A, b] = N[v.n]; return { Z, A, b, B: A * b }; }, read: (v, m) => ({ n: N[v.n][0], A: m.A, B: round(m.B, 0), b: m.b }), cols: [['n', 'Nucleus'], ['A', 'Nucleons'], ['B', 'Binding energy, MeV'], ['b', 'Per nucleon, MeV', 2]],
  x: { k: 'A', label: 'Number of nucleons', name: 'nucleus', max: 240, step: 40 }, y: { k: 'b', label: 'Per nucleon, MeV', max: 10, step: 2 }, sweep: () => Object.keys(N).map(n => ({ n })),
  found: () => 'The curve rises steeply, peaks near <strong>iron-56</strong> and then falls slowly. Joining light nuclei (fusion) or splitting heavy ones (fission) both move towards the peak and give out energy.',
  ask: { title: 'Energy from fission', q: 'Uranium-235 takes in a neutron and splits into krypton-92, barium-141 and 3 free neutrons. The total binding energy is 1784 MeV before, 783 MeV for krypton and 1174 MeV for barium. How much energy is given out?', unit: 'MeV', tol: .01, right: () => 173, well: () => 'Burning one carbon atom gives only about 4 eV.', work: () => '<p>After: 783 + 1174 = 1957 MeV</p><p>Energy out = 1957 − 1784 = <strong>173 MeV</strong></p>', slips: [[() => 1957, 'Take away the binding energy of the uranium.']] },
  exact: () => 173,
  limits: 'The values are measured ones, rounded. The nucleons in the drawing are placed for show. More energy comes out later, when the new nuclei decay.',
  scene: (v, m) => {
    let s = art.bench; const X = 210, Y = 215, r = Math.max(6, 17 - m.A / 22), sp = r * 1.05 * 1.02; for (let i = m.A - 1; i >= 0; i--) { const a = i * 2.39996, d = sp * Math.sqrt(i) * (m.A > 60 ? .98 : 1.1); const p = Math.floor((i + 1) * m.Z / m.A) > Math.floor(i * m.Z / m.A); s += `<circle cx="${X + d * Math.cos(a)}" cy="${Y + d * Math.sin(a)}" r="${r}" fill="${p ? '#ff6a55' : '#9fb4c4'}" stroke="#321a0c" stroke-width="1.500"/>`; }
    return s + art.text(210, 40, N[v.n][0], 24, 'middle') + art.screen(420, 60, 150, m.b.toFixed(2) + ' MeV', 'Per nucleon') + `<circle cx="430" cy="196" r="12" fill="#ff6a55"/><circle cx="430" cy="236" r="12" fill="#9fb4c4"/>` + art.text(452, 202, `${m.Z} proton${m.Z > 1 ? 's' : ''}`, 17) + art.text(452, 242, `${m.A - m.Z} neutron${m.A - m.Z > 1 ? 's' : ''}`, 17) + `<rect x="420" y="290" width="150" height="22" rx="4" fill="#fff" fill-opacity=".2"/><rect x="420" y="290" width="${m.b * 15}" height="22" rx="4" fill="#ffd34d"/>` + art.text(495, 336, 'How tightly held', 15, 'middle');
  },
  quiz: () => [
    [1, 'What is nuclear fission?', 'A heavy nucleus splits into lighter ones', ['Light nuclei join together', 'An atom loses an electron', 'A gas becomes a liquid'], 'It gives out energy and neutrons.', { n: 'u235' }],
    [2, 'Where does the energy of the Sun come from?', 'Fusion of hydrogen into helium', ['Fission of uranium', 'Burning of coal', 'Friction'], 'Light nuclei join and become more tightly held.', { n: 'he4' }],
    [2, 'Which nucleus is most tightly held?', 'Iron-56', ['Uranium-235', 'Hydrogen-2', 'Carbon-12'], 'It is at the top of the curve.', { n: 'fe56' }],
    [3, 'What is the mass defect?', 'The mass of the separate nucleons minus the mass of the nucleus', ['A mistake in weighing', 'The mass of the electrons', 'The mass lost by friction'], 'It is linked to the binding energy by E = mc².', {}],
    [4, 'What do the control rods in a reactor do?', 'They absorb neutrons and slow the chain reaction', ['They make more neutrons', 'They cool the water', 'They split the uranium'], 'Without them, the reaction could grow too fast.', {}]
  ]
});
})(typeof module !== 'undefined' ? require('../kit.js') : window.Kit);
