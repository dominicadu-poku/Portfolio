// Titration science engine. No drawing and no AI in here: only calculations.
// Acid is added from the burette to a base in the flask, at 25 °C.
// Ideal solutions: activity effects are ignored, and dissolved CO2 stays in the flask.
(function (root) {
  const VERSION = '1.0.0'; // saved with every reading
  const KW = 1e-14;
  const ACIDS = { HCl: { name: 'hydrochloric acid', strong: true }, CH3COOH: { name: 'ethanoic acid', ka: 1.74e-5 } };
  // Each base takes up H+ in steps; pKa values are for the protonated forms, first uptake first.
  const BASES = {
    NaOH: { name: 'sodium hydroxide', molar: 40.0, cation: 1, pKa: [], uptake: 1 },
    NH3: { name: 'ammonia', molar: 17.0, cation: 0, pKa: [9.25], uptake: 1, neutral: true },
    Na2CO3: { name: 'sodium carbonate', molar: 106.0, cation: 2, pKa: [10.33, 6.35], uptake: 2 }
  };
  // Working range, the pH where the end point is judged when acid is added, and pK for the colour mix.
  const INDICATORS = {
    'Methyl orange': { low: 3.1, high: 4.4, end: 3.8, pK: 3.7, acid: 'red', mid: 'orange', base: 'yellow' },
    'Bromothymol blue': { low: 6.0, high: 7.6, end: 6.8, pK: 6.8, acid: 'yellow', mid: 'green', base: 'blue' },
    Phenolphthalein: { low: 8.3, high: 10.0, end: 8.3, pK: 9.1, acid: 'colourless', mid: 'pale pink', base: 'pink' }
  };

  // Net charge of the solution at a trial pH. It is zero at the real pH.
  function charge(pH, s, added) {
    const H = 10 ** -pH, V = s.Vb + added, A = ACIDS[s.acid], B = BASES[s.base];
    const ca = (s.Ca * added) / V, cb = (s.Cb * s.Vb) / V;
    let q = H - KW / H + B.cation * cb;
    q -= A.strong ? ca : (ca * A.ka) / (A.ka + H);
    if (B.neutral) q += (cb * H) / (H + 10 ** -B.pKa[0]);
    else if (B.pKa.length === 2) {
      const k2 = 10 ** -B.pKa[0], k1 = 10 ** -B.pKa[1], d = H * H + H * k1 + k1 * k2;
      q -= (cb * (H * k1 + 2 * k1 * k2)) / d;
    }
    return q;
  }
  // s = { acid, Ca, base, Cb, Vb }: concentrations in mol/dm³, volumes in cm³.
  function pH(s, added) {
    let lo = -1, hi = 15; // charge falls as pH rises
    for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (charge(m, s, added) > 0) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }
  // Volume of acid at the equivalence point for 1 or 2 moles of H+ per mole of base.
  const equivalence = (s, ratio = BASES[s.base].uptake) => (ratio * s.Cb * s.Vb) / s.Ca;
  // Volume at which the pH falls to a given value, or null if a 50 cm³ burette cannot reach it.
  function volumeAt(s, target) {
    if (pH(s, 50) > target) return null;
    let lo = 0, hi = 50;
    for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (pH(s, m) > target) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }
  // Moles of acid per mole of base when this indicator changes.
  const ratioFor = (base, ind) => (base === 'Na2CO3' && ind === 'Phenolphthalein' ? 1 : BASES[base].uptake);
  function judge(s, ind) {
    const I = INDICATORS[ind], end = volumeAt(s, I.end), a = volumeAt(s, I.high), b = volumeAt(s, I.low);
    const eq = equivalence(s, ratioFor(s.base, ind));
    const error = end === null ? null : (end - eq) / eq, spread = a === null || b === null ? null : b - a;
    const accurate = error !== null && Math.abs(error) <= 0.01, sharp = spread !== null && spread <= 0.02 * eq;
    return { end, eq, error, spread, accurate, sharp, suitable: accurate && sharp };
  }
  // Share of the indicator in its basic colour, 0 to 1, and the colour in words.
  const basicShare = (ind, p) => 1 / (1 + 10 ** (INDICATORS[ind].pK - p));
  const colourName = (ind, p) => { const I = INDICATORS[ind]; return p <= I.low ? I.acid : p >= I.high ? I.base : I.mid; };
  const baseConcentration = (Ca, titre, ratio, Vb) => (Ca * titre) / (ratio * Vb);

  const api = { VERSION, ACIDS, BASES, INDICATORS, pH, equivalence, volumeAt, ratioFor, judge, basicShare, colourName, baseConcentration };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Titration = api;
})(typeof window !== 'undefined' ? window : globalThis);
