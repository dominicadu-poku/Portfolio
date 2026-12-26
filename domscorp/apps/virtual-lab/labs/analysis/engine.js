/* Qualitative analysis rules for the curriculum's 8 cations and 8 anions.
   react(test, salt) returns what is seen; possible(done, salt) returns every ion that still fits. */
(function (root) {
  const VERSION = '1.0.0';
  const CATIONS = { Al: 'Al³⁺', Ca: 'Ca²⁺', Cu: 'Cu²⁺', Fe2: 'Fe²⁺', Fe3: 'Fe³⁺', Zn: 'Zn²⁺', Pb: 'Pb²⁺', NH4: 'NH₄⁺' };
  const ANIONS = { CO3: 'CO₃²⁻', Cl: 'Cl⁻', Br: 'Br⁻', I: 'I⁻', NO3: 'NO₃⁻', SO3: 'SO₃²⁻', SO4: 'SO₄²⁻', S: 'S²⁻' };
  /* Real, reasonably stable salts only. wet: does not dissolve in water. */
  const SALTS = [
    ['Al', 'SO4', 'Aluminium sulfate'], ['Al', 'NO3', 'Aluminium nitrate'], ['Al', 'Cl', 'Aluminium chloride'],
    ['Ca', 'Cl', 'Calcium chloride'], ['Ca', 'Br', 'Calcium bromide'], ['Ca', 'NO3', 'Calcium nitrate'], ['Ca', 'CO3', 'Calcium carbonate', 1], ['Ca', 'SO3', 'Calcium sulfite', 1],
    ['Cu', 'SO4', 'Copper(II) sulfate'], ['Cu', 'Cl', 'Copper(II) chloride'], ['Cu', 'NO3', 'Copper(II) nitrate'], ['Cu', 'CO3', 'Copper(II) carbonate', 1],
    ['Fe2', 'SO4', 'Iron(II) sulfate'], ['Fe2', 'Cl', 'Iron(II) chloride'], ['Fe3', 'Cl', 'Iron(III) chloride'], ['Fe3', 'NO3', 'Iron(III) nitrate'], ['Fe3', 'SO4', 'Iron(III) sulfate'],
    ['Zn', 'SO4', 'Zinc sulfate'], ['Zn', 'Cl', 'Zinc chloride'], ['Zn', 'Br', 'Zinc bromide'], ['Zn', 'I', 'Zinc iodide'], ['Zn', 'NO3', 'Zinc nitrate'], ['Zn', 'CO3', 'Zinc carbonate', 1],
    ['Pb', 'NO3', 'Lead(II) nitrate'], ['Pb', 'CO3', 'Lead(II) carbonate', 1],
    ['NH4', 'Cl', 'Ammonium chloride'], ['NH4', 'Br', 'Ammonium bromide'], ['NH4', 'I', 'Ammonium iodide'], ['NH4', 'SO4', 'Ammonium sulfate'], ['NH4', 'CO3', 'Ammonium carbonate'], ['NH4', 'SO3', 'Ammonium sulfite'], ['NH4', 'S', 'Ammonium sulfide']
  ].map(([c, a, name, wet]) => ({ c, a, name, soluble: !wet, id: c + a }));

  const LIQUID = { Cu: '#6cc3ee', Fe2: '#cfe6c4', Fe3: '#e9b95c' }, CLEAR = '#e4f2f6';
  const SOLID = { Cu: ['#4fa9dd', 'blue or green'], Fe2: ['#a9cf9c', 'pale green'], Fe3: ['#d99a3e', 'yellow-brown'] };
  const P = { white: '#ffffff', blue: '#4f9fdc', green: '#6d9670', brown: '#a5512a', cream: '#f1e3b0', yellow: '#f1d233', black: '#232323', off: '#e8dcc6' };

  /* Outcome groups. Ions in the same group look the same in that test. */
  const NAOH = { Al: 'white, dissolves', Zn: 'white, dissolves', Pb: 'white, dissolves', Ca: 'white, stays', Cu: 'blue, stays', Fe2: 'green, stays', Fe3: 'brown, stays', NH4: 'none' };
  const AMM = { Al: 'white, stays', Pb: 'white, stays', Zn: 'white, dissolves', Ca: 'none', Cu: 'blue, deep blue', Fe2: 'green, stays', Fe3: 'brown, stays', NH4: 'none' };
  const KI = { Pb: 'yellow', Cu: 'brown with off-white solid', Fe3: 'brown' };
  const FLAME = { Ca: ['brick red', '#d8452a'], Cu: ['blue-green', '#2fbf9b'], Pb: ['pale grey-blue', '#b8c9e0'] };
  const GAS = { CO3: 'co2', SO3: 'so2', S: 'h2s' };
  const BARIUM = { SO4: 'white, stays', CO3: 'white, dissolves, co2', SO3: 'white, dissolves, so2' };
  const SILVER = { Cl: 'white, dissolves', Br: 'cream, partly', I: 'yellow, stays', S: 'black', CO3: 'fizz co2', SO3: 'fizz so2' };
  const RING = { NO3: 'ring', Br: 'brown all through', I: 'brown all through' };
  const LOOK = c => SOLID[c] ? c : 'white';

  const TESTS = {
    look: { name: 'Look at the sample', on: 'c', group: LOOK },
    water: { name: 'Shake with water', on: 'both' },
    naoh: { name: 'Add sodium hydroxide', on: 'c', group: c => NAOH[c] },
    amm: { name: 'Add ammonia solution', on: 'c', group: c => AMM[c] },
    warm: { name: 'Warm with sodium hydroxide', on: 'c', group: c => c === 'NH4' },
    ki: { name: 'Add potassium iodide', on: 'c', group: c => KI[c] || 'none' },
    flame: { name: 'Flame test', on: 'c', group: c => (FLAME[c] || ['none'])[0] },
    acid: { name: 'Add dilute HCl', on: 'a', group: a => GAS[a] || 'none' },
    barium: { name: 'Add barium nitrate', on: 'a', group: a => BARIUM[a] || 'none' },
    silver: { name: 'Add silver nitrate', on: 'a', group: a => SILVER[a] || 'none' },
    ring: { name: 'Brown ring test', on: 'a', group: a => RING[a] || 'none' }
  };
  /* An insoluble salt must be dissolved in acid, which destroys its anion, so only the solid can show the anion. */
  const spoiled = (test, salt) => !salt.soluble && ['barium', 'silver', 'ring'].includes(test);

  const GASTEXT = { co2: 'It fizzes. The gas has no smell and turns limewater milky.', so2: 'It fizzes on warming. The gas has a choking smell and turns orange dichromate paper green.', h2s: 'A gas with a rotten-egg smell comes off and turns lead(II) ethanoate paper black.' };
  const GASSHOW = { co2: { label: 'Limewater', liquid: '#f4f6f4', milky: true }, so2: { label: 'Dichromate paper', paper: '#4c9a5b' }, h2s: { label: 'Lead ethanoate paper', paper: '#232323' } };

  /* {text, why, tubes:[{label, liquid, solid, gas, ring, paper, flame, dry}]} */
  function react(test, salt) {
    const { c, a } = salt, liq = LIQUID[c] || CLEAR, g = TESTS[test].group?.(TESTS[test].on === 'a' ? a : c);
    if (spoiled(test, salt)) return { text: 'This salt had to be dissolved in dilute nitric acid. The acid drove off its anion and added nitrate ions, so this test tells you nothing.', why: 'Test the solid with dilute HCl instead.', tubes: [{ label: 'Acid solution', liquid: liq }], none: true };
    const two = (l1, l2, first, second) => [{ label: l1, ...first }, { label: l2, ...second }];
    if (test === 'look') { const [col, word] = SOLID[c] || ['#ffffff', 'white']; return { text: `The sample is ${word}.`, why: c in SOLID ? 'A coloured salt suggests a transition metal ion: blue or green for Cu²⁺, pale green for Fe²⁺, yellow-brown for Fe³⁺.' : 'A white salt means Cu²⁺, Fe²⁺ and Fe³⁺ are absent.', tubes: [{ label: 'Solid', dry: col }] }; }
    if (test === 'water') return salt.soluble ? { text: `It dissolves to give a ${LIQUID[c] ? { Cu: 'blue', Fe2: 'pale green', Fe3: 'yellow-brown' }[c] : 'colourless'} solution.`, why: 'Many salts dissolve in water, so this rules nothing out except by colour.', tubes: [{ label: 'With water', liquid: liq }] }
      : { text: 'It does not dissolve in water. It dissolves in dilute nitric acid, and that solution is used for the other tests.', why: 'All nitrates and all ammonium salts dissolve in water, so NO₃⁻ and NH₄⁺ are absent.', tubes: two('With water', 'With dilute HNO₃', { liquid: CLEAR, solid: (SOLID[c] || ['#ffffff'])[0] }, { liquid: liq, gas: true }) };
    if (test === 'naoh' || test === 'amm') {
      const name = test === 'naoh' ? 'sodium hydroxide' : 'ammonia';
      if (g === 'none') return { text: `No precipitate forms with a few drops or with excess ${name}.`, why: test === 'naoh' ? 'Only NH₄⁺ gives no precipitate. Warm it to check for ammonia gas.' : 'Ca²⁺ and NH₄⁺ give no precipitate.', tubes: two('A few drops', 'In excess', { liquid: liq }, { liquid: liq }) };
      const [col, end] = g.split(', '), word = { white: 'white', blue: 'blue', green: 'dirty green', brown: 'red-brown' }[col];
      const same = Object.keys(CATIONS).filter(k => TESTS[test].group(k) === g).map(k => CATIONS[k]).join(', ').replace(/, ([^,]*)$/, ' or $1');
      return { text: `A ${word} precipitate forms with a few drops. ` + (end === 'stays' ? 'It does not dissolve in excess.' : end === 'dissolves' ? 'It dissolves in excess to give a colourless solution.' : 'It dissolves in excess to give a deep blue solution.'), why: `This shows ${same}.`, tubes: two('A few drops', 'In excess', { liquid: CLEAR, solid: P[col] }, { liquid: end === 'deep blue' ? '#1f3fa8' : CLEAR, solid: end === 'stays' ? P[col] : null }) };
    }
    if (test === 'warm') return g ? { text: 'A gas with a sharp smell comes off. It turns damp red litmus paper blue.', why: 'The gas is ammonia, so NH₄⁺ is present.', tubes: two('Warmed', 'Damp red litmus', { liquid: liq, gas: true }, { paper: '#3f6fd0' }) } : { text: 'No gas comes off. Damp red litmus paper stays red.', why: 'NH₄⁺ is absent.', tubes: two('Warmed', 'Damp red litmus', { liquid: CLEAR, solid: { Ca: P.white, Cu: P.blue, Fe2: P.green, Fe3: P.brown }[c] || null }, { paper: '#d95a5a' }) };
    if (test === 'ki') return { Pb: { text: 'A bright yellow precipitate forms.', why: 'It is lead(II) iodide, so Pb²⁺ is present.', tubes: [{ label: 'Potassium iodide', liquid: CLEAR, solid: P.yellow }] }, Cu: { text: 'The mixture turns brown, with an off-white precipitate.', why: 'Cu²⁺ changes iodide to iodine (brown) and forms copper(I) iodide.', tubes: [{ label: 'Potassium iodide', liquid: '#b9793a', solid: P.off }] }, Fe3: { text: 'The solution turns brown. No precipitate forms.', why: 'Fe³⁺ changes iodide to iodine, which is brown.', tubes: [{ label: 'Potassium iodide', liquid: '#a9622a' }] } }[c] || { text: 'No change is seen.', why: 'Pb²⁺, Cu²⁺ and Fe³⁺ are absent.', tubes: [{ label: 'Potassium iodide', liquid: liq }] };
    if (test === 'flame') { const f = FLAME[c]; return { text: f ? `The flame turns ${f[0]}.` : 'The flame shows no special colour.', why: f ? `This colour suggests ${CATIONS[c]}.` : 'Ca²⁺, Cu²⁺ and Pb²⁺ are absent.', tubes: [{ label: 'Flame', flame: f ? f[1] : '#5a9cf0' }] }; }
    if (test === 'acid') return g === 'none' ? { text: 'No gas comes off, even on warming.', why: 'CO₃²⁻, SO₃²⁻ and S²⁻ are absent.', tubes: [{ label: 'Dilute HCl', liquid: liq }] } : { text: GASTEXT[g], why: { co2: 'The gas is carbon dioxide, so CO₃²⁻ is present.', so2: 'The gas is sulfur dioxide, so SO₃²⁻ is present.', h2s: 'The gas is hydrogen sulfide, so S²⁻ is present.' }[g], tubes: [{ label: 'Dilute HCl', liquid: liq, gas: true }, GASSHOW[g]] };
    if (test === 'barium') {
      if (g === 'none') return { text: 'No precipitate forms.', why: 'SO₄²⁻, SO₃²⁻ and CO₃²⁻ are absent.', tubes: two('Barium nitrate', '+ dilute acid', { liquid: liq }, { liquid: liq }) };
      const stays = g === 'white, stays';
      return { text: 'A white precipitate forms. ' + (stays ? 'It does not dissolve in dilute nitric acid.' : 'It dissolves in dilute nitric acid. ' + GASTEXT[g.split(', ')[2]]), why: stays ? 'It is barium sulfate, so SO₄²⁻ is present.' : `The gas shows ${a === 'CO3' ? 'CO₃²⁻' : 'SO₃²⁻'}.`, tubes: two('Barium nitrate', '+ dilute acid', { liquid: liq, solid: P.white }, { liquid: liq, solid: stays ? P.white : null, gas: !stays }) };
    }
    if (test === 'silver') {
      if (g === 'none') return { text: 'Dilute nitric acid is added first, then silver nitrate. No precipitate forms.', why: 'Cl⁻, Br⁻, I⁻ and S²⁻ are absent.', tubes: two('Acid + AgNO₃', '+ ammonia', { liquid: liq }, { liquid: liq }) };
      if (g.startsWith('fizz')) return { text: `Dilute nitric acid is added first. ${GASTEXT[g.slice(5)]} Silver nitrate then gives no precipitate.`, why: `The acid removes ${ANIONS[a]}, and no halide ion is present.`, tubes: two('Acid + AgNO₃', '+ ammonia', { liquid: liq, gas: true }, { liquid: liq }) };
      const [col, end] = { Cl: ['white', 'It dissolves in dilute ammonia.'], Br: ['cream', 'It dissolves only slightly in dilute ammonia.'], I: ['yellow', 'It does not dissolve in ammonia.'], S: ['black', 'The acid also gives a rotten-egg smell. The solid does not dissolve in ammonia.'] }[a];
      return { text: `Dilute nitric acid is added first, then silver nitrate. A ${col} precipitate forms. ${end}`, why: `This shows ${ANIONS[a]}.`, tubes: two('Acid + AgNO₃', '+ ammonia', { liquid: liq, solid: P[col], gas: a === 'S' }, { liquid: c === 'Cu' ? '#1f3fa8' : CLEAR, solid: a === 'Cl' ? ({ Al: P.white, Fe2: P.green, Fe3: P.brown }[c] || null) : P[col] }), extra: a === 'Cl' && ['Al', 'Fe2', 'Fe3'].includes(c) };
    }
    return g === 'ring' ? { text: 'Iron(II) sulfate is added, then concentrated sulfuric acid is poured slowly down the side. A brown ring forms where the layers meet.', why: 'The ring shows NO₃⁻.', tubes: [{ label: 'Brown ring', liquid: liq, ring: '#6b3a17' }] }
      : g === 'none' ? { text: 'Iron(II) sulfate is added, then concentrated sulfuric acid is poured slowly down the side. No brown ring forms.', why: 'NO₃⁻ is absent.', tubes: [{ label: 'Brown ring test', liquid: liq, ring: 'none' }] }
      : { text: 'Iron(II) sulfate is added, then concentrated sulfuric acid is poured slowly down the side. Brown colour spreads through the acid layer, but there is no ring.', why: 'The acid turns Br⁻ or I⁻ into brown bromine or iodine. This is not a nitrate.', tubes: [{ label: 'Brown ring test', liquid: '#b9793a', ring: 'none' }] };
  }
  /* Ions that fit every observation so far. done: list of test keys. */
  function possible(done, salt) {
    let c = Object.keys(CATIONS), a = Object.keys(ANIONS);
    for (const t of done) {
      if (spoiled(t, salt)) continue; const T = TESTS[t];
      if (t === 'water') { if (!salt.soluble) { c = c.filter(k => k !== 'NH4'); a = a.filter(k => k !== 'NO3'); } else c = c.filter(k => LOOK(k) === LOOK(salt.c)); }
      else if (T.on === 'c') c = c.filter(k => T.group(k) === T.group(salt.c)); else a = a.filter(k => T.group(k) === T.group(salt.a));
    }
    return { c, a };
  }
  const api = { VERSION, CATIONS, ANIONS, SALTS, TESTS, react, possible, spoiled };
  if (typeof module !== 'undefined') module.exports = api; else root.Analysis = api;
})(this);
