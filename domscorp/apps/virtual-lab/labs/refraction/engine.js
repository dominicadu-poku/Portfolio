/* Refraction model: Snell's law for one colour of light. Angles in degrees, measured from the normal. */
(function (root) {
  const VERSION = '1.0.0', C = 3.0e8, rad = a => a * Math.PI / 180, deg = a => a * 180 / Math.PI;
  const BLOCKS = { glass: { name: 'Crown glass', n: 1.52 }, perspex: { name: 'Perspex', n: 1.49 }, water: { name: 'Water in a thin box', n: 1.33 }, mystery: { name: 'Mystery block', n: null } };
  /* Angle of refraction going from index n1 into n2, or null for total internal reflection. */
  function refract(n1, n2, i) { const s = n1 * Math.sin(rad(i)) / n2; return s > 1 ? null : deg(Math.asin(s)); }
  const critical = n => deg(Math.asin(1 / n));                               // from the block into air
  const index = (air, block) => Math.sin(rad(air)) / Math.sin(rad(block));   // from one pair of angles
  const shift = (t, i, r) => t * Math.sin(rad(i - r)) / Math.cos(rad(r));    // sideways shift through a parallel block
  /* Share of unpolarised light reflected at the surface. */
  function reflected(n1, n2, i) {
    const r = refract(n1, n2, i); if (r === null) return 1;
    const a = n1 * Math.cos(rad(i)), b = n2 * Math.cos(rad(r)), c = n1 * Math.cos(rad(r)), d = n2 * Math.cos(rad(i));
    return (((a - b) / (a + b)) ** 2 + ((c - d) / (c + d)) ** 2) / 2;
  }
  const speed = n => C / n;
  const api = { VERSION, BLOCKS, rad, deg, refract, critical, index, shift, reflected, speed };
  if (typeof module !== 'undefined') module.exports = api; else root.Refraction = api;
})(this);
