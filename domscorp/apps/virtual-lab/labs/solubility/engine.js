/* Solubility model. Solubility in g of anhydrous salt per 100 g of water, temperature in C.
   Data points: https://en.wikipedia.org/wiki/Solubility_table (read December 2026). Between points: smooth monotone curve. */
(function (root) {
  const VERSION = '1.0.0';
  const SALTS = {
    KNO3: { name: 'Potassium nitrate', formula: 'KNO₃', molar: 101.1, data: [[0, 13.3], [10, 20.9], [20, 31.6], [30, 45.8], [40, 63.9], [50, 85.5], [60, 110], [70, 138], [80, 169], [90, 202], [100, 246]] },
    KClO3: { name: 'Potassium chlorate', formula: 'KClO₃', molar: 122.6, data: [[0, 3.3], [10, 5.2], [20, 7.3], [30, 10.1], [40, 13.9], [60, 23.8], [80, 37.5], [90, 46], [100, 56.3]] },
    NH4Cl: { name: 'Ammonium chloride', formula: 'NH₄Cl', molar: 53.5, data: [[0, 29.4], [10, 33.2], [20, 37.2], [30, 41.4], [40, 45.8], [50, 50.4], [60, 55.3], [70, 60.2], [80, 65.6], [90, 71.2], [100, 77.3]] },
    NaCl: { name: 'Sodium chloride', formula: 'NaCl', molar: 58.5, data: [[0, 35.65], [10, 35.72], [20, 35.89], [30, 36.09], [40, 36.37], [50, 36.69], [60, 37.04], [70, 37.46], [80, 37.93], [90, 38.47], [100, 38.99]] }
  };
  /* Fritsch-Carlson monotone cubic through the data points. */
  function solubility(salt, T) {
    const d = SALTS[salt].data, n = d.length, t = Math.min(100, Math.max(0, T));
    const slope = i => (d[i + 1][1] - d[i][1]) / (d[i + 1][0] - d[i][0]);
    const grad = i => { if (i === 0) return slope(0); if (i === n - 1) return slope(n - 2); const a = slope(i - 1), b = slope(i); return a * b <= 0 ? 0 : 2 * a * b / (a + b); };
    let i = 0; while (i < n - 2 && t > d[i + 1][0]) i++;
    const h = d[i + 1][0] - d[i][0], u = (t - d[i][0]) / h;
    return (1 + 2 * u) * (1 - u) ** 2 * d[i][1] + u * (1 - u) ** 2 * h * grad(i) + u * u * (3 - 2 * u) * d[i + 1][1] + u * u * (u - 1) * h * grad(i + 1);
  }
  /* Temperature at which a solution of this strength (g per 100 g water) is just saturated. */
  function saturationTemp(salt, s) {
    if (s <= solubility(salt, 0)) return 0; if (s >= solubility(salt, 100)) return 100;
    let a = 0, b = 100; for (let i = 0; i < 50; i++) { const m = (a + b) / 2; if (solubility(salt, m) < s) a = m; else b = m; } return (a + b) / 2;
  }
  const crystals = (salt, hot, cold, water) => (solubility(salt, hot) - solubility(salt, cold)) * water / 100;
  /* From weighings: empty dish, dish + saturated solution, dish + dry salt. */
  const fromWeights = (m1, m2, m3) => (m3 - m1) / (m2 - m3) * 100;
  const api = { VERSION, SALTS, solubility, saturationTemp, crystals, fromWeights };
  if (typeof module !== 'undefined') module.exports = api; else root.Solubility = api;
})(this);
