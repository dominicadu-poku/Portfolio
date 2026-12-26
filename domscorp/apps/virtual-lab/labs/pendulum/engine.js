// Pendulum science engine. No drawing and no AI in here: only calculations.
// Works in the browser (window.Pendulum) and in Node (require) so it can be tested alone.
(function (root) {
  const VERSION = '1.0.0'; // saved with every reading, so a result can always be traced to its model
  const PLACES = { Earth: 9.81, Moon: 1.62, Mars: 3.71, Jupiter: 24.79 }; // g in m/s²

  // Period in seconds for any angle. Length in metres, angle in degrees.
  // Exact pendulum formula, using the arithmetic-geometric mean.
  function period(length, g, angleDeg = 0) {
    let a = 1;
    let b = Math.cos((angleDeg * Math.PI) / 360);
    for (let i = 0; i < 12; i++) [a, b] = [(a + b) / 2, Math.sqrt(a * b)];
    return (2 * Math.PI * Math.sqrt(length / g)) / a;
  }

  // The school formula, T = 2π√(L/g), which is true for small angles.
  const simplePeriod = (length, g) => 2 * Math.PI * Math.sqrt(length / g);

  // Angle in degrees at time t after release.
  const angleAt = (t, startDeg, T) => startDeg * Math.cos((2 * Math.PI * t) / T);

  // Best straight line y = slope·x + intercept through [[x, y], ...].
  function fit(points) {
    const n = points.length;
    const mx = points.reduce((s, p) => s + p[0], 0) / n;
    const my = points.reduce((s, p) => s + p[1], 0) / n;
    const sxx = points.reduce((s, p) => s + (p[0] - mx) ** 2, 0);
    const sxy = points.reduce((s, p) => s + (p[0] - mx) * (p[1] - my), 0);
    const slope = sxy / sxx;
    return { slope, intercept: my - slope * mx };
  }

  // On a graph of T² against L the gradient is 4π²/g.
  const gFromSlope = (slope) => (4 * Math.PI ** 2) / slope;

  const api = { VERSION, PLACES, period, simplePeriod, angleAt, fit, gFromSlope };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Pendulum = api;
})(typeof window !== 'undefined' ? window : globalThis);
