/* Moments on a metre rule resting on a pivot. Positions in cm along the rule, masses in g. */
(function (root) {
  const VERSION = '1.0.0', G = 9.8;
  const FEEL = 12; // the rule settles level when the net moment is within this many g cm
  /* loads = [{m, x}]; the rule itself is just another load at its centre of gravity. Positive = right side goes down. */
  const net = (loads, pivot) => loads.reduce((s, l) => s + l.m * (l.x - pivot), 0);
  const balanced = (loads, pivot) => Math.abs(net(loads, pivot)) <= FEEL;
  /* Pivot position that balances the loads. */
  const centre = loads => loads.reduce((s, l) => s + l.m * l.x, 0) / loads.reduce((s, l) => s + l.m, 0);
  /* Where a load of mass m must hang to balance the others about the pivot. */
  const place = (loads, pivot, m) => pivot - net(loads, pivot) / m;
  const tilt = (loads, pivot) => balanced(loads, pivot) ? 0 : 11 * Math.tanh(net(loads, pivot) / 500);
  const reaction = loads => loads.reduce((s, l) => s + l.m, 0) / 1000 * G; // upward push of the pivot, N
  const api = { VERSION, G, FEEL, net, balanced, centre, place, tilt, reaction };
  if (typeof module !== 'undefined') module.exports = api; else root.Moments = api;
})(this);
