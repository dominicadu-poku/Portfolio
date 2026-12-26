/* Reaction rate models. Times in s, gas volumes in cm3 at room temperature, concentrations in mol/dm3.
   Rate constants are typical values chosen to give realistic classroom times. They are not measured data. */
(function (root) {
  const VERSION = '1.0.0', MOLAR = 24000, R = 8.314;
  const speedUp = (Ea, T) => Math.exp(Ea * 1000 / R * (1 / 293.15 - 1 / (T + 273.15))); // relative to 20 C
  const MARBLE = { mass: 0.40, acid: 50, Ea: 48, k: { large: 0.008, small: 0.02, powder: 0.1 } };
  const PEROXIDE = { volume: 20, Ea: 50, perGram: 0.15, none: 2e-6 };
  const CROSS = { stock: 0.15, total: 55, Ea: 47, k: 1 / (60 * 0.15 * 50 / 55) };  // 50 cm3 of stock at 20 C takes 60 s

  /* CaCO3 + 2HCl -> CaCl2 + H2O + CO2. Rate follows acid concentration and the shrinking surface of the solid. */
  function marble({ conc, temp, form }, t) {
    const n0 = MARBLE.mass / 100, k = MARBLE.k[form] * speedUp(MARBLE.Ea, temp), dt = 0.05; let n = n0;
    for (let i = 0, N = Math.round(t / dt); i < N && n > 0; i++) { const h = conc - 2 * (n0 - n) / (MARBLE.acid / 1000); n = Math.max(0, n - k * Math.max(0, h) * n0 * (n / n0) ** (2 / 3) * dt); if (n < n0 * 1e-6) n = 0; }
    return (n0 - n) * MOLAR;
  }
  /* 2H2O2 -> 2H2O + O2, first order, catalysed by MnO2. */
  function peroxide({ conc, temp, cat }, t) {
    const n0 = conc * PEROXIDE.volume / 1000, k = (PEROXIDE.none + PEROXIDE.perGram * cat) * speedUp(PEROXIDE.Ea, temp);
    return n0 / 2 * (1 - Math.exp(-k * t)) * MOLAR;
  }
  /* Na2S2O3 + 2HCl -> 2NaCl + H2O + SO2 + S. Time for the cross to vanish. */
  const thio = vol => CROSS.stock * vol / CROSS.total;                         // concentration after mixing
  const vanish = (vol, temp) => 1 / (CROSS.k * speedUp(CROSS.Ea, temp) * thio(vol));
  const full = (exp, s) => exp === 'marble' ? MARBLE.mass / 100 * MOLAR : s.conc * PEROXIDE.volume / 1000 / 2 * MOLAR;
  const api = { VERSION, MOLAR, MARBLE, PEROXIDE, CROSS, speedUp, marble, peroxide, thio, vanish, full };
  if (typeof module !== 'undefined') module.exports = api; else root.Rate = api;
})(this);
