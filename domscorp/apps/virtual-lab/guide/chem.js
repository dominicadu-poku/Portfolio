/* Formulas and equations for the Step by Step Guide. The steps for writing a formula and for balancing an equation are worked out here from the ions and the atoms,
   so the numbers cannot be typed wrongly. chem.test.js checks every formula and every equation. */
(function (root) {
  /* formula | name | ions that make it (cross their charges), or = and a sentence that explains it */
  const LIST = `
HCl|Hydrochloric acid|H^+ Cl^-
HBr|Hydrogen bromide|H^+ Br^-
HNO3|Nitric acid|H^+ NO3^-
H2SO4|Sulfuric acid|H^+ SO4^2-
H3PO4|Phosphoric(V) acid|H^+ PO4^3-
H2O|Water|=Oxygen needs 2 more electrons and each hydrogen can share 1, so one O joins with two H.
H2O2|Hydrogen peroxide|=Two H atoms and two O atoms: H–O–O–H. Do not divide it down to HO, because the molecule really has four atoms.
H2S|Hydrogen sulfide|H^+ S^2-
H2Se|Hydrogen selenide|=Selenium is under sulfur in group 16. It needs 2 electrons, so it joins with two H.
H2Te|Hydrogen telluride|=Tellurium is also in group 16. It needs 2 electrons, so it joins with two H.
NaOH|Sodium hydroxide|Na^+ OH^-
KOH|Potassium hydroxide|K^+ OH^-
LiOH|Lithium hydroxide|Li^+ OH^-
Ca(OH)2|Calcium hydroxide (limewater)|Ca^2+ OH^-
Mg(OH)2|Magnesium hydroxide|Mg^2+ OH^-
Cu(OH)2|Copper(II) hydroxide|Cu^2+ OH^-
Fe(OH)2|Iron(II) hydroxide|Fe^2+ OH^-
Fe(OH)3|Iron(III) hydroxide|Fe^3+ OH^-
Al(OH)3|Aluminium hydroxide|Al^3+ OH^-
Zn(OH)2|Zinc hydroxide|Zn^2+ OH^-
NaCl|Sodium chloride|Na^+ Cl^-
KCl|Potassium chloride|K^+ Cl^-
KBr|Potassium bromide|K^+ Br^-
KI|Potassium iodide|K^+ I^-
NaF|Sodium fluoride|Na^+ F^-
KSCN|Potassium thiocyanate|K^+ SCN^-
CaCl2|Calcium chloride|Ca^2+ Cl^-
MgCl2|Magnesium chloride|Mg^2+ Cl^-
CuCl2|Copper(II) chloride|Cu^2+ Cl^-
FeCl3|Iron(III) chloride|Fe^3+ Cl^-
AlCl3|Aluminium chloride|Al^3+ Cl^-
CaF2|Calcium fluoride|Ca^2+ F^-
PbBr2|Lead(II) bromide|Pb^2+ Br^-
PbI2|Lead(II) iodide|Pb^2+ I^-
AgCl|Silver chloride|Ag^+ Cl^-
AgBr|Silver bromide|Ag^+ Br^-
AgI|Silver iodide|Ag^+ I^-
NH4Cl|Ammonium chloride|NH4^+ Cl^-
NH4Br|Ammonium bromide|NH4^+ Br^-
NH4I|Ammonium iodide|NH4^+ I^-
(NH4)2SO3|Ammonium sulfite|NH4^+ SO3^2-
(NH4)2S|Ammonium sulfide|NH4^+ S^2-
NH4VO3|Ammonium trioxovanadate(V)|NH4^+ VO3^-
NaNO3|Sodium nitrate|Na^+ NO3^-
KNO3|Potassium nitrate|K^+ NO3^-
AgNO3|Silver nitrate|Ag^+ NO3^-
Pb(NO3)2|Lead(II) nitrate|Pb^2+ NO3^-
KClO3|Potassium chlorate|K^+ ClO3^-
Na2SO4|Sodium sulfate|Na^+ SO4^2-
CuSO4|Copper(II) sulfate|Cu^2+ SO4^2-
CuSO4.5H2O|Copper(II) sulfate crystals|=Cu²⁺ and SO₄²⁻ cancel one to one, giving CuSO₄. The dot shows that five water molecules are held in the crystal for each CuSO₄.
FeSO4|Iron(II) sulfate|Fe^2+ SO4^2-
ZnSO4|Zinc sulfate|Zn^2+ SO4^2-
Al2(SO4)3|Aluminium sulfate|Al^3+ SO4^2-
BaSO4|Barium sulfate|Ba^2+ SO4^2-
Na2CO3|Sodium carbonate|Na^+ CO3^2-
CaCO3|Calcium carbonate|Ca^2+ CO3^2-
MgCO3|Magnesium carbonate|Mg^2+ CO3^2-
SrCO3|Strontium carbonate|Sr^2+ CO3^2-
BaCO3|Barium carbonate|Ba^2+ CO3^2-
Na2S2O3|Sodium thiosulfate|Na^+ S2O3^2-
Na2S2O3.5H2O|Sodium thiosulfate crystals|=Two Na⁺ balance one S₂O₃²⁻, giving Na₂S₂O₃. The dot shows five water molecules held in the crystal.
K2Cr2O7|Potassium dichromate(VI)|K^+ Cr2O7^2-
KMnO4|Potassium manganate(VII)|K^+ MnO4^-
Na2O|Sodium oxide|Na^+ O^2-
MgO|Magnesium oxide|Mg^2+ O^2-
CaO|Calcium oxide|Ca^2+ O^2-
SrO|Strontium oxide|Sr^2+ O^2-
BaO|Barium oxide|Ba^2+ O^2-
Al2O3|Aluminium oxide|Al^3+ O^2-
Cu2O|Copper(I) oxide|Cu^+ O^2-
Fe2O3|Iron(III) oxide|Fe^3+ O^2-
Fe2O3.H2O|Hydrated iron(III) oxide (rust)|=Two Fe³⁺ (6+) balance three O²⁻ (6−), giving Fe₂O₃. The dot shows water held in the rust. The amount of water varies.
MnO2|Manganese(IV) oxide|=The (IV) means Mn has a charge of 4+. Two O²⁻ give 4−, so one Mn joins with two O.
SiO2|Silicon dioxide|="Di" means two: one Si and two O. It is a giant structure, so this is only its simplest ratio.
P4O10|Phosphorus(V) oxide|=Its simplest ratio is P₂O₅, but the real molecule is twice this: P₄O₁₀.
SO2|Sulfur dioxide|="Di" means two: one S and two O.
SO3|Sulfur trioxide|="Tri" means three: one S and three O.
CO2|Carbon dioxide|="Di" means two: one C and two O.
CO|Carbon monoxide|="Mono" means one: one C and one O.
Na2SiO3|Sodium silicate|Na^+ SiO3^2-
NaAl(OH)4|Sodium aluminate|=The ion is Al(OH)₄⁻: Al³⁺ with four OH⁻ leaves a charge of 1−. One Na⁺ balances it.
NH3|Ammonia|=Nitrogen needs 3 more electrons and each hydrogen can share 1, so one N joins with three H.
PCl5|Phosphorus pentachloride|="Penta" means five: one P and five Cl.
SF6|Sulfur hexafluoride|="Hexa" means six: one S and six F.
BF3|Boron trifluoride|="Tri" means three: one B and three F.
BeCl2|Beryllium chloride|=Beryllium has 2 outer electrons to share, so it joins with two Cl.
CCl4|Tetrachloromethane|="Tetra" means four: one C and four Cl.
H2|Hydrogen|=Hydrogen gas goes about in pairs, so write H₂ and not H.
O2|Oxygen|=Oxygen gas goes about in pairs, so write O₂ and not O.
N2|Nitrogen|=Nitrogen gas goes about in pairs, so write N₂ and not N.
F2|Fluorine|=The halogens go about in pairs, so write F₂.
Cl2|Chlorine|=The halogens go about in pairs, so write Cl₂.
Br2|Bromine|=The halogens go about in pairs, so write Br₂.
I2|Iodine|=The halogens go about in pairs, so write I₂.
Li|Lithium|=A metal is written with its symbol alone.
Na|Sodium|=A metal is written with its symbol alone. Na comes from its Latin name, natrium.
K|Potassium|=A metal is written with its symbol alone. K comes from its Latin name, kalium.
Mg|Magnesium|=A metal is written with its symbol alone.
Ca|Calcium|=A metal is written with its symbol alone.
Zn|Zinc|=A metal is written with its symbol alone.
Fe|Iron|=A metal is written with its symbol alone. Fe comes from its Latin name, ferrum.
Cu|Copper|=A metal is written with its symbol alone. Cu comes from its Latin name, cuprum.
Ag|Silver|=A metal is written with its symbol alone. Ag comes from its Latin name, argentum.
Pb|Lead|=A metal is written with its symbol alone. Pb comes from its Latin name, plumbum.
S|Sulfur|=Sulfur is written as S in equations, although its real molecule is S₈.
C|Carbon|=Carbon is a giant structure, so it is written with its symbol alone.
Cl|Chlorine atom|=One single atom, not the Cl₂ molecule.
CH4|Methane|=Meth- means 1 carbon. Alkanes are CₙH₂ₙ₊₂, so H = 2 × 1 + 2 = 4.
C2H6|Ethane|=Eth- means 2 carbons. Alkanes are CₙH₂ₙ₊₂, so H = 2 × 2 + 2 = 6.
C3H8|Propane|=Prop- means 3 carbons. Alkanes are CₙH₂ₙ₊₂, so H = 2 × 3 + 2 = 8.
C6H14|Hexane|=Hex- means 6 carbons. Alkanes are CₙH₂ₙ₊₂, so H = 2 × 6 + 2 = 14.
C2H4|Ethene|=Eth- means 2 carbons. Alkenes are CₙH₂ₙ, so H = 4.
C3H6|Propene|=Prop- means 3 carbons. Alkenes are CₙH₂ₙ, so H = 6.
C6H12|Hex-1-ene|=Hex- means 6 carbons. Alkenes are CₙH₂ₙ, so H = 12.
C2H2|Ethyne|=Eth- means 2 carbons. Alkynes are CₙH₂ₙ₋₂, so H = 2.
C8H8|Styrene|=Ethene with one H replaced by a benzene ring, C₆H₅: C₆H₅CH=CH₂.
C2H3Cl|Chloroethene (vinyl chloride)|=Ethene, C₂H₄, with one H replaced by Cl.
CH3OH|Methanol|=Meth- means 1 carbon and -ol means an OH group: CH₃ and OH.
C2H5OH|Ethanol|=Eth- means 2 carbons and -ol means an OH group: C₂H₅ and OH.
C3H7OH|Propan-1-ol|=Prop- means 3 carbons and -ol means an OH group. The 1 says that the OH is on the end carbon.
CH3CH(OH)CH3|Propan-2-ol|=Prop- means 3 carbons. The 2 says that the OH is on the middle carbon.
(CH3)3COH|2-Methylpropan-2-ol|=A chain of 3 carbons with CH₃ and OH both on the middle one, so that carbon carries three CH₃ groups.
C4H9OH|Butan-1-ol|=But- means 4 carbons and -ol means an OH group: C₄H₉ and OH.
C5H11OH|Pentan-1-ol|=Pent- means 5 carbons and -ol means an OH group: C₅H₁₁ and OH.
CH3CHO|Ethanal|=Eth- means 2 carbons and -al means a CHO group. The CHO carbon is one of the 2.
CH3COCH3|Propanone|=Prop- means 3 carbons and -one means a C=O in the middle of the chain.
HCOOH|Methanoic acid|=Meth- means 1 carbon and -oic acid means a COOH group. Its only carbon is in the COOH.
CH3COOH|Ethanoic acid|=Eth- means 2 carbons and -oic acid means a COOH group. One carbon is in the COOH, which leaves CH₃.
C3H7COOH|Butanoic acid|=But- means 4 carbons. One is in the COOH, which leaves C₃H₇.
CH3COONa|Sodium ethanoate|=Na⁺ takes the place of the acid H of CH₃COOH.
C2H5ONa|Sodium ethoxide|=Na⁺ takes the place of the H in the OH group of ethanol.
HCOOCH3|Methyl methanoate|=Methyl comes from the alkanol (CH₃) and methanoate from the acid (HCOO).
CH3COOC2H5|Ethyl ethanoate|=Ethyl comes from the alkanol (C₂H₅) and ethanoate from the acid (CH₃COO).
C3H7COOC5H11|Pentyl butanoate|=Pentyl comes from the alkanol (C₅H₁₁) and butanoate from the acid (C₃H₇COO).
C6H12O6|Glucose|=A single sugar unit: 6 C, 12 H and 6 O.
C12H22O11|Sucrose (table sugar)|=Two single sugars joined, with one H₂O lost: 2 × C₆H₁₂O₆ − H₂O.
C10H8|Naphthalene|=Two benzene rings that share one side: 10 C and 8 H.
CO(NH2)2|Urea|=One C=O joined to two NH₂ groups.
C10H16|Limonene|=10 C and 16 H, with two C=C bonds and one ring.
C18H30O2|Linolenic acid|=18 carbons with a COOH at one end and three C=C bonds.
C6H12Br2|1,2-Dibromohexane|=Hexene with one Br on each carbon of the old double bond.
C10H16Br4|Tetrabromide of limonene|=Limonene has two C=C bonds, and each takes two Br.
C18H30O2Br6|Hexabromide of linolenic acid|=Three C=C bonds take two Br each, so six Br.
C17H33COOH|Oleic acid|=A long chain with one C=C bond and a COOH group.
C17H35COOH|Stearic acid|=The same chain with no C=C bond, so it has two more H.
C3H5(OOCC15H31)3|A fat (glyceryl tripalmitate)|=Glycerol gives C₃H₅, and three palmitate groups, C₁₅H₃₁COO, are joined to it.
C15H31COOK|Potassium palmitate (soap)|=K⁺ takes the place of the acid H of palmitic acid, C₁₅H₃₁COOH.
C3H5(OH)3|Glycerol|=Three carbons, each with one OH group.
[Cu(H2O)6]^2+|Copper(II) in water|=Six neutral water molecules round one Cu²⁺, so the charge stays 2+.
[Cu(NH3)4(H2O)2]^2+|Copper(II) with ammonia|=Four NH₃ and two H₂O round one Cu²⁺. All are neutral, so the charge stays 2+.
[Ag(NH3)2]^+|Silver with ammonia|=Two neutral NH₃ molecules round one Ag⁺, so the charge stays 1+.
[Al(H2O)6]^3+|Aluminium ion in water|=Six neutral water molecules round one Al³⁺, so the charge stays 3+.
[Al(OH)(H2O)5]^2+|Hydroxo-aluminium ion|=One water has lost H⁺ and become OH⁻, so the charge falls from 3+ to 2+.
FeSCN^2+|Iron(III) thiocyanate ion|=Fe³⁺ joined to one SCN⁻: 3 − 1 = 2, so the charge is 2+.
FeF6^3-|Hexafluoroferrate(III) ion|=Fe³⁺ with six F⁻: 3 − 6 = −3, so the charge is 3−.`;
  const IONS = 'H^+|hydrogen ion;H3O^+|oxonium ion;Li^+|lithium ion;Na^+|sodium ion;K^+|potassium ion;Ag^+|silver ion;Cu^+|copper(I) ion;NH4^+|ammonium ion;Mg^2+|magnesium ion;Ca^2+|calcium ion;Sr^2+|strontium ion;Ba^2+|barium ion;Zn^2+|zinc ion;Cu^2+|copper(II) ion;Fe^2+|iron(II) ion;Pb^2+|lead(II) ion;Fe^3+|iron(III) ion;Al^3+|aluminium ion;Cr^3+|chromium(III) ion;V^2+|vanadium(II) ion;V^3+|vanadium(III) ion;VO^2+|vanadium(IV) ion;VO2^+|vanadium(V) ion;Cl^+|chlorine ion, 1+;Cl^-|chloride ion;Br^-|bromide ion;I^-|iodide ion;F^-|fluoride ion;OH^-|hydroxide ion;NO3^-|nitrate ion;ClO3^-|chlorate ion;MnO4^-|manganate(VII) ion;SCN^-|thiocyanate ion;VO3^-|trioxovanadate(V) ion;O^2-|oxide ion;S^2-|sulfide ion;SO4^2-|sulfate ion;SO3^2-|sulfite ion;CO3^2-|carbonate ion;HCO3^-|hydrogencarbonate ion;SiO3^2-|silicate ion;S2O3^2-|thiosulfate ion;Cr2O7^2-|dichromate(VI) ion;PO4^3-|phosphate ion;HCOO^-|methanoate ion;CH3COO^-|ethanoate ion;C6H11O7^-|gluconate ion;e^-|electron';
  const DICT = {}, ION = Object.fromEntries(IONS.split(';').map(s => s.split('|')));
  for (const l of LIST.trim().split('\n')) { const [f, name, how] = l.split('|'); DICT[f] = { name, how }; }
  const MASS = { H: 1, C: 12, N: 14, O: 16, Na: 23, S: 32, Cl: 35.5, K: 39, Cu: 63.5, Ca: 40, Mg: 24, Br: 80, I: 127 };

  const SUB = '₀₁₂₃₄₅₆₇₈₉', SUP = { '+': '⁺', '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶' };
  const pretty = f => { const [a, q] = f.split('^'); return a.split('.').map((p, i) => (i ? '·' : '') + (i ? p.match(/^\d*/)[0] : '') + p.slice(i ? p.match(/^\d*/)[0].length : 0).replace(/\d/g, d => SUB[d])).join('') + (q ? q.replace(/./g, c => SUP[c]) : ''); };
  const charge = f => { const q = f.split('^')[1]; return !q ? 0 : (+q.slice(0, -1) || 1) * (q.endsWith('-') ? -1 : 1); };
  /* Counts the atoms in a formula, with brackets and water of crystallisation. */
  function atoms(f) {
    const out = {}, put = (o, n, to) => { for (const k in o) to[k] = (to[k] || 0) + o[k] * n; };
    if (f === 'e^-') return out;
    for (const bit of f.split('^')[0].split('.')) {
      const lead = +(bit.match(/^\d+/)?.[0] || 1), stack = [{}]; let m; const re = /([A-Z][a-z]?)(\d*)|([([])|([)\]])(\d*)/y, s = bit.replace(/^\d+/, ''); re.lastIndex = 0;
      while (re.lastIndex < s.length) { if (!(m = re.exec(s))) throw Error('cannot read ' + f); if (m[1]) put({ [m[1]]: 1 }, +(m[2] || 1), stack.at(-1)); else if (m[3]) stack.push({}); else { const o = stack.pop(); put(o, +(m[5] || 1), stack.at(-1)); } }
      put(stack[0], lead, out);
    }
    return out;
  }
  const mass = f => Object.entries(atoms(f)).reduce((s, [k, n]) => s + MASS[k] * n, 0);
  const nameOf = f => DICT[f]?.name.replace(/ \(.*\)$/, x => /^ \([IVX]+\)/.test(x) ? x : '') || ION[f];
  /* "2HCl(aq) + Na2CO3(aq) -> 2NaCl(aq) + CO2(g) + H2O(l)" */
  function parse(eq) {
    const [l, arrow, r] = eq.split(/\s(->|<=>)\s/), side = s => s.split(' + ').map(t => { const m = t.trim().match(/^(\d*)(.+?)(?:\((s|l|g|aq)\))?$/); return { n: +(m[1] || 1), f: m[2], state: m[3] || '' }; });
    return { left: side(l), right: side(r), arrow: arrow === '->' ? '→' : '⇌' };
  }
  const count = side => { const o = {}; for (const { n, f } of side) for (const [k, v] of Object.entries(atoms(f))) o[k] = (o[k] || 0) + n * v; return o; };
  const total = side => side.reduce((s, t) => s + t.n * charge(t.f), 0);
  const write = (side, big = true, states = true) => side.map(t => (big && t.n > 1 ? t.n : '') + pretty(t.f) + (states && t.state ? `(${t.state})` : '')).join(' + ');
  /* The steps for one formula. */
  function formulaSteps(f) {
    const d = DICT[f]; if (d.how[0] === '=') return { steps: [d.how.slice(1)] };
    const [p, n] = d.how.split(' '), a = charge(p), b = -charge(n), g = (x, y) => y ? g(y, x % y) : x, k = g(a, b), x = b / k, y = a / k, one = i => i.split('^')[0], many = i => /[A-Z].*[A-Z]|\d/.test(one(i)), out = [`Write the two ions with their charges: ${ION[p]} ${pretty(p)} and ${ION[n]} ${pretty(n)}.`];
    if (x === 1 && y === 1) out.push(`The charges are ${a}+ and ${b}−. They already cancel, so you need one of each.`);
    else out.push(`Make the charges cancel. You need ${x} × ${a}+ = ${x * a}+ and ${y} × ${b}− = ${y * b}−, so take ${x} ${pretty(p)} and ${y} ${pretty(n)}.`);
    if ((x > 1 && many(p)) || (y > 1 && many(n))) out.push('An ion made of more than one atom goes in brackets when you need more than one of it.');
    out.push(`Write the positive ion first and leave the charges out: ${pretty(f)}.`);
    return { steps: out, make: (many(p) && x > 1 ? `(${one(p)})` : one(p)) + (x > 1 ? x : '') + (many(n) && y > 1 ? `(${one(n)})` : one(n)) + (y > 1 ? y : '') };
  }
  /* The steps for one equation. */
  function equationSteps(eq) {
    const e = parse(eq), bare = s => s.map(t => ({ ...t, n: 1 })), L = count(bare(e.left)), R = count(bare(e.right)), els = [...new Set([...Object.keys(L), ...Object.keys(R)])], q = [...e.left, ...e.right].some(t => charge(t.f)), words = s => s.map(t => nameOf(t.f)).join(' + ');
    const rows = els.map(k => [k, L[k] || 0, R[k] || 0, count(e.left)[k], count(e.right)[k]]); if (q) rows.push(['Charge', total(bare(e.left)), total(bare(e.right)), total(e.left), total(e.right)]);
    return { words: `${words(e.left)} ${e.arrow} ${words(e.right)}`, start: `${write(e.left, false, false)} ${e.arrow} ${write(e.right, false, false)}`, full: `${write(e.left)} ${e.arrow} ${write(e.right)}`, rows, ready: rows.every(r => r[1] === r[2]), states: [...e.left, ...e.right].some(t => t.state) };
  }
  const api = { DICT, ION, atoms, charge, pretty, mass, parse, count, total, formulaSteps, equationSteps, nameOf, MASS };
  if (typeof module !== 'undefined') module.exports = api; else root.Chem = api;
})(this);
