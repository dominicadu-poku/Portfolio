/* Draws the Step By Step Guide of one lab: Guide.html(id, lab). Formulas, equations and masses come from chem.js and chem-labs.js. */
window.Guide = (() => {
  const C = window.Chem, L = window.ChemLabs, D = window.GuideData;
  const ol = a => `<ol>${a.map(s => `<li>${s}</li>`).join('')}</ol>`, ul = a => `<ul>${a.map(s => `<li>${s}</li>`).join('')}</ul>`, cap = s => s[0].toUpperCase() + s.slice(1);
  const REAL = { L: ['In a real lab', 'Do this only in a school lab, with your teacher there.'], T: ['In a real lab: your teacher does this one', 'This experiment is too dangerous for learners. Watch from a safe distance and write down what you see.'], S: ['How scientists do it', 'A school lab cannot do this experiment. This is how it is done, with something you can try in class.'], M: ['Try it in class', 'You can do this with simple things. No lab is needed.'] };
  const formula = f => `<details><summary><b>${C.pretty(f)}</b> ${C.DICT[f].name}</summary>${ol(C.formulaSteps(f).steps)}</details>`;
  function equation([label, eq]) {
    const e = C.equationSteps(eq), ok = r => r[1] === r[2], steps = [`Write it in words: ${e.words}.`, `Change each name to its formula: ${e.start}.`];
    const table = `<table><thead><tr><th>Count</th>${e.ready ? '<th>Left</th><th>Right</th>' : '<th>Left before</th><th>Right before</th><th>Left after</th><th>Right after</th>'}</tr></thead><tbody>${e.rows.map(r => `<tr${ok(r) ? '' : ' class="off"'}><th>${r[0]}</th>${r.slice(1, e.ready ? 3 : 5).map(n => `<td>${String(n).replace('-', '−')}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    if (e.ready) steps.push('Count each atom on both sides. They already match, so no big numbers are needed.');
    else steps.push(`Count each atom on both sides. ${e.rows.filter(r => !ok(r)).map(r => r[0] === 'Charge' ? 'charge' : r[0]).join(', ')} ${e.rows.filter(r => !ok(r)).length > 1 ? 'do' : 'does'} not match yet.`, 'Put big numbers in front of the formulas until every row matches. Never change the small numbers inside a formula.');
    if (e.states) steps.push('Add the states: (s) solid, (l) liquid, (g) gas, (aq) dissolved in water.');
    return `<details><summary>${label}<b class="eq">${e.full}</b></summary>${ol(steps)}<div class="wide">${table}</div></details>`;
  }
  function solution([f, c, V]) {
    const M = C.mass(f), m = c * V / 1000 * M, n = C.DICT[f].name.replace(' crystals', ''), parts = Object.entries(C.atoms(f)).map(([k, x]) => `${x > 1 ? x + ' × ' : ''}${C.MASS[k]}`).join(' + '), hot = /OH$/.test(f) && f !== 'C2H5OH';
    return `<details><summary>${V} cm³ of ${c} mol/dm³ ${n.toLowerCase()}, <b>${C.pretty(f)}</b></summary>${ol([
      `Find the molar mass: ${parts} = ${+M.toFixed(1)} g/mol.`, `Mass = concentration × volume in dm³ × molar mass = ${c} × ${V / 1000} × ${+M.toFixed(1)} = <b>${m.toFixed(2)} g</b>.`,
      `Weigh ${m.toFixed(2)} g into a clean beaker.${hot ? ' Do not touch the pellets, because they burn skin.' : ''}`, `Add about ${V > 100 ? 100 : 50} cm³ of distilled water and stir until it all dissolves.${hot ? ' It gets hot, so let it cool.' : ''}`,
      `Pour it through a funnel into a ${V} cm³ volumetric flask. Rinse the beaker into the flask three times.`, 'Add water up to the line, the last part with a dropper. Put the stopper in and turn the flask over ten times.', 'Label it with the name, the concentration and the date.'])}</details>`;
  }
  function html(id, lab) {
    const g = D[id], c = L[id], real = REAL[g.kind], parts = [['app', 'In this app', ol(g.app)]];
    parts.push(['real', real[0], `<p>${real[1]}</p><h3>${g.kind === 'S' ? 'What is used' : 'You need'}</h3>${ul(g.need.map(cap))}<h3>Steps</h3>${ol(g.steps)}${g.care ? `<div class="care"><h3>Take care</h3><p>${g.care}</p></div>` : ''}`]);
    if (c) {
      parts.push(['formulas', 'Chemical formulas', `<p>Tap a formula to see how to write it.</p>${c.chem.split(' ').map(formula).join('')}${c.eq.length ? '' : `<p>${c.note}</p>`}`]);
      if (c.eq.length) parts.push(['equations', 'Balanced equations', `<p>Tap an equation to see how to balance it.</p>${c.eq.map(equation).join('')}${c.note ? `<p>${c.note}</p>` : ''}`]);
      if (c.make) parts.push(['solutions', 'Make the solutions', `<p>Tap a solution to see how to make it.</p>${c.make.map(solution).join('')}${/\b(HCl|HNO3|H2SO4|CH3COOH)\b/.test(c.chem) ? '<p>Your teacher makes the dilute acid from strong acid. The acid is always poured slowly into the water, never the water into the acid.</p>' : ''}`]);
    }
    return `<h2>Step By Step Guide</h2><p class="lead">${lab.name}: ${lab.finds}</p><nav class="row">${parts.map(p => `<button data-to="g-${p[0]}">${p[1].split(':')[0]}</button>`).join('')}</nav>${parts.map(p => `<section id="g-${p[0]}" tabindex="-1"><h2>${p[1]}</h2>${p[2]}</section>`).join('')}`;
  }
  return { html };
})();
