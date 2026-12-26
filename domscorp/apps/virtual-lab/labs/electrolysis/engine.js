/* Electrolysis: which substances form at each electrode, and how much (Faraday's laws). */
(function (root) {
  const VERSION = '1.0.0', F = 96500, MOLAR = 22400; // C per mol of electrons; cm³ per mol of gas at s.t.p.
  /* n: moles of electrons for one mole of product. M: g per mol. */
  const PRODUCTS = {
    H2: { name: 'Hydrogen', gas: true, n: 2, M: 2, eq: '2H⁺ + 2e⁻ → H₂', seen: 'Colourless gas bubbles form. The gas burns with a pop.' },
    Cu: { name: 'Copper', n: 2, M: 63.5, eq: 'Cu²⁺ + 2e⁻ → Cu', seen: 'A red-brown layer of copper forms.', color: '#b8623a' },
    Ag: { name: 'Silver', n: 1, M: 108, eq: 'Ag⁺ + e⁻ → Ag', seen: 'A shiny grey layer of silver forms.', color: '#dfe5ea' },
    Pb: { name: 'Lead', n: 2, M: 207, eq: 'Pb²⁺ + 2e⁻ → Pb', seen: 'Grey molten lead collects.', color: '#7f8992' },
    Na: { name: 'Sodium' }, K: { name: 'Potassium' },
    O2: { name: 'Oxygen', gas: true, n: 4, M: 32, eq: '4OH⁻ → 2H₂O + O₂ + 4e⁻', seen: 'Colourless gas bubbles form. The gas relights a glowing splint.' },
    Cl2: { name: 'Chlorine', gas: true, n: 2, M: 71, eq: '2Cl⁻ → Cl₂ + 2e⁻', seen: 'A pale green gas forms. It bleaches damp litmus paper.' },
    Br2: { name: 'Bromine', n: 2, M: 160, eq: '2Br⁻ → Br₂ + 2e⁻', seen: 'Red-brown bromine vapour comes off.' },
    I2: { name: 'Iodine', n: 2, M: 254, eq: '2I⁻ → I₂ + 2e⁻', seen: 'The solution near the anode turns brown.' },
    CuA: { name: 'Copper', dissolves: true, n: 2, M: 63.5, eq: 'Cu → Cu²⁺ + 2e⁻', seen: 'The copper anode gets thinner. No gas forms.' },
    AgA: { name: 'Silver', dissolves: true, n: 1, M: 108, eq: 'Ag → Ag⁺ + e⁻', seen: 'The silver anode gets thinner. No gas forms.' }
  };
  /* metal: element of the cation; low: cation below hydrogen; halogen: product of the halide; weak: halide too dilute to win. */
  const CELLS = {
    cuso4: { name: 'Copper(II) sulfate solution', cat: 'Cu²⁺', an: 'SO₄²⁻', metal: 'Cu', low: true, active: 'Cu', liquid: '#4fb0e6' },
    cucl2: { name: 'Copper(II) chloride solution, concentrated', cat: 'Cu²⁺', an: 'Cl⁻', metal: 'Cu', low: true, halogen: 'Cl2', liquid: '#5cc3c6' },
    agno3: { name: 'Silver nitrate solution', cat: 'Ag⁺', an: 'NO₃⁻', metal: 'Ag', low: true, active: 'Ag', liquid: '#e2f1f6' },
    h2so4: { name: 'Dilute sulfuric acid', cat: 'H⁺', an: 'SO₄²⁻', metal: 'H2', acid: true, liquid: '#e2f1f6' },
    nacl: { name: 'Sodium chloride solution, concentrated', cat: 'Na⁺', an: 'Cl⁻', metal: 'Na', halogen: 'Cl2', liquid: '#e2f1f6' },
    naclw: { name: 'Sodium chloride solution, very dilute', cat: 'Na⁺', an: 'Cl⁻', metal: 'Na', halogen: 'Cl2', weak: true, liquid: '#e2f1f6' },
    ki: { name: 'Potassium iodide solution, concentrated', cat: 'K⁺', an: 'I⁻', metal: 'K', halogen: 'I2', liquid: '#e2f1f6' },
    pbbr2: { name: 'Lead(II) bromide, molten', cat: 'Pb²⁺', an: 'Br⁻', metal: 'Pb', halogen: 'Br2', molten: true, liquid: '#e6b65a' }
  };
  /* active: true when the electrodes are made of the same metal as the ions. */
  function products(key, active) {
    const c = CELLS[key], hydrogen = !c.molten && !c.low;
    const cathode = hydrogen ? 'H2' : c.metal, live = !!(active && c.active);
    const anode = live ? c.active + 'A' : c.halogen && !c.weak ? c.halogen : 'O2';
    const whyC = c.molten ? `The only positive ion in the molten salt is ${c.cat}.` : c.acid ? 'H⁺ is the only positive ion present.' : hydrogen ? `${c.cat} and H⁺ are both there. ${PRODUCTS[c.metal].name} is far more reactive than hydrogen, so H⁺ gains the electrons.` : `${c.cat} and H⁺ are both there. ${PRODUCTS[c.metal].name} is less reactive than hydrogen, so ${c.cat} gains the electrons.`;
    const whyA = live ? `The anode is made of ${PRODUCTS[c.active].name.toLowerCase()}. Its atoms lose electrons more easily than the ions in the solution do.` : c.molten ? `The only negative ion in the molten salt is ${c.an}.` : c.weak ? `The solution has very little ${c.an}, so OH⁻ from the water loses electrons instead.` : c.halogen ? `The solution has a lot of ${c.an} and very little OH⁻, so ${c.an} loses the electrons.` : `${c.an} is very hard to discharge, so OH⁻ from the water loses electrons instead.`;
    return { cathode, anode, whyC, whyA };
  }
  const charge = (I, minutes) => I * minutes * 60;
  const moles = (p, Q) => Q / (PRODUCTS[p].n * F);
  const mass = (p, Q) => moles(p, Q) * PRODUCTS[p].M;                 // g
  const volume = (p, Q) => PRODUCTS[p].gas ? moles(p, Q) * MOLAR : 0; // cm³ at s.t.p.
  const amount = (p, Q) => PRODUCTS[p].gas ? volume(p, Q) : mass(p, Q);
  /* Faraday constant from the gradient of amount against charge. */
  const faraday = (p, gradient) => (PRODUCTS[p].gas ? MOLAR : PRODUCTS[p].M) / (PRODUCTS[p].n * gradient);
  /* Comment on a wrong prediction. */
  function clash(key, side, pick) {
    const c = CELLS[key];
    if (side === 'cathode') return pick === c.metal || (pick === 'H2' && !c.molten) ? '' : pick === 'H2' ? 'There is no water, so there are no H⁺ ions.' : `There are no ${PRODUCTS[pick].name.toLowerCase()} ions here.`;
    if (pick === 'metal') return c.active ? '' : 'Inert electrodes do not dissolve.';
    if (pick === 'O2') return c.molten ? 'There is no water, so there are no OH⁻ ions.' : '';
    return pick === c.halogen ? '' : `There are no ${{ Cl2: 'chloride', Br2: 'bromide', I2: 'iodide' }[pick]} ions here.`;
  }
  const api = { VERSION, F, MOLAR, PRODUCTS, CELLS, products, charge, moles, mass, volume, amount, faraday, clash };
  if (typeof module !== 'undefined') module.exports = api; else root.Electrolysis = api;
})(this);
