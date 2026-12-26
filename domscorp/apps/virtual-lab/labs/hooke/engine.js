/* Hooke's law model. Forces in N, lengths in m, spring constants in N/m. */
(function (root) {
  const VERSION = '1.0.0', G = 9.8;
  const SPRINGS = {
    soft: { name: 'Soft', k: 25, limit: 5, length: 0.08 },
    medium: { name: 'Medium', k: 50, limit: 8, length: 0.08 },
    stiff: { name: 'Stiff', k: 100, limit: 12, length: 0.08 }
  };
  const SET = 0.15; // how quickly permanent stretch grows past the elastic limit, 1/N
  const ARRANGEMENTS = { single: { name: 'One spring', across: 1, down: 1 }, series: { name: 'Two in series', across: 1, down: 2 }, parallel: { name: 'Two in parallel', across: 2, down: 1 } };

  const weight = grams => grams / 1000 * G;
  const perSpring = (arr, load) => load / ARRANGEMENTS[arr].across;
  /* Permanent extension of one spring after the largest force it has carried. */
  const permanent = (k, limit, most) => most > limit ? SET * (most - limit) ** 2 / k : 0;
  /* s = {k, limit, arr, most}: most = largest force any one spring has carried so far. */
  function extension(s, load) {
    const f = perSpring(s.arr, load), most = Math.max(s.most || 0, f);
    return ARRANGEMENTS[s.arr].down * (f / s.k + permanent(s.k, s.limit, most));
  }
  const combined = (k, arr) => k * ARRANGEMENTS[arr].across / ARRANGEMENTS[arr].down;
  const limitLoad = (limit, arr) => limit * ARRANGEMENTS[arr].across;
  const energy = (load, ext) => load * ext / 2;
  const api = { VERSION, G, SPRINGS, ARRANGEMENTS, weight, perSpring, permanent, extension, combined, limitLoad, energy };
  if (typeof module !== 'undefined') module.exports = api; else root.Hooke = api;
})(this);
