/* Ohm's law circuit model: battery (E, r), rheostat and one component in series. Volts, amperes, ohms. */
(function (root) {
  const VERSION = '1.0.0';
  const COMPONENTS = {
    a: { name: 'Resistor A', kind: 'resistor' }, b: { name: 'Resistor B', kind: 'resistor' },
    series: { name: 'A and B in series', kind: 'resistor' }, parallel: { name: 'A and B in parallel', kind: 'resistor' },
    lamp: { name: 'Filament lamp', kind: 'lamp' }, diode: { name: 'Diode, forward', kind: 'diode' }, reverse: { name: 'Diode, reversed', kind: 'reverse' }
  };
  const LAMP = { V: 4.5, I: 0.3, power: 0.55, cold: 2 }; // 4.5 V, 0.3 A lamp
  const DIODE = { Is: 5e-9, nVt: 0.045 };

  function resistance(comp, A, B) { return { a: A, b: B, series: A + B, parallel: A * B / (A + B) }[comp]; }
  /* Current through the component when the p.d. across it is V. */
  function current(comp, V, A, B) {
    const kind = COMPONENTS[comp].kind;
    if (V <= 0 || kind === 'reverse') return 0;
    if (kind === 'resistor') return V / resistance(comp, A, B);
    if (kind === 'diode') return DIODE.Is * (Math.exp(V / DIODE.nVt) - 1);
    const hot = LAMP.V ** LAMP.power / LAMP.I * V ** (1 - LAMP.power);  // working filament
    return V / (LAMP.cold ** 4 + hot ** 4) ** 0.25;                      // never below its cold resistance
  }
  /* s = {E, r, A, B, comp, rheostat, closed}. Returns current, p.d. across the component and terminal p.d. */
  function solve(s) {
    if (!s.closed) return { I: 0, V: 0, terminal: s.E };
    let lo = 0, hi = s.E;
    for (let i = 0; i < 60; i++) { const v = (lo + hi) / 2; if ((s.E - v) / (s.r + s.rheostat) > current(s.comp, v, s.A, s.B)) lo = v; else hi = v; }
    const V = (lo + hi) / 2, I = current(s.comp, V, s.A, s.B);
    return { I, V, terminal: s.E - I * s.r };
  }
  const api = { VERSION, COMPONENTS, LAMP, resistance, current, solve };
  if (typeof module !== 'undefined') module.exports = api; else root.Ohm = api;
})(this);
