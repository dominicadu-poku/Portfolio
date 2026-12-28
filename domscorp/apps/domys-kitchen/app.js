"use strict";
const $ = (s, el = document) => el.querySelector(s);
const view = $("#view"), timerBar = $("#timer");
const byId = id => id === "mine" ? ownDish(new Set(kitchen)) : RECIPES.find(r => r.id === id);

// Small, safe wrapper: private browsing can make localStorage throw.
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem("gr:" + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem("gr:" + k, JSON.stringify(v)); } catch {} }
};
let saved = store.get("saved", []), shopping = store.get("shopping", []);
let kitchen = store.get("kitchen", []).filter(k => NAME[k]), missing = store.get("missing", {}); // missing: dish id -> places in its ingredient list
let query = "", cat = "", servings = {}, homeScroll = 0, featured = Math.floor(Math.random() * RECIPES.length), ticked = {};

const icon = (d => n => `<svg viewBox="0 0 24 24" aria-hidden="true">${d[n]}</svg>`)({
  pot: '<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 12h2M20 12h2M9 6c0-1.500 1.500-1.500 1.500-3M14 6c0-1.500 1.500-1.500 1.500-3"/>',
  swap: '<path d="M4 8h15l-4-4M20 16H5l4 4"/>', check: '<path d="M5 13l4 4L19 7"/>',
  heart: '<path d="M12 20s-8-4.700-8-10.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 8 2.500C20 15.300 12 20 12 20z"/>',
  basket: '<path d="M3 10h18l-2 10H5zM8 10l3-6M16 10l-3-6"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.500v.1"/>',
  search: '<circle cx="11" cy="11" r="6.500"/><path d="M16 16l5 5"/>',
  shuffle: '<path d="M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5"/>',
  back: '<path d="M15 5l-7 7 7 7"/>', close: '<path d="M6 6l12 12M18 6L6 18"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.500 2"/>',
  level: '<path d="M5 20v-5M12 20V10M19 20V4"/>',
  place: '<path d="M12 21s7-6.500 7-11.500a7 7 0 0 0-14 0C5 14.500 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.300"/>',
  play: '<path d="M7 4l13 8-13 8z"/>', plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>',
  bin: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'
});
let toastOff;
function toast(text) {
  const t = $("#toast"); t.textContent = text; t.classList.add("show");
  clearTimeout(toastOff); toastOff = setTimeout(() => t.classList.remove("show"), 1900);
}
function drawNav(tab) {
  $("#nav").innerHTML = [["home", "", "pot", "Recipes"], ["saved", "saved", "heart", "Saved", saved.length], ["shopping", "shopping", "basket", "Shopping", shopping.length], ["about", "about", "info", "About"]]
    .map(([id, to, ic, name, n]) => `<a href="#/${to}" data-tab="${id}"${id === tab ? ' aria-current="page"' : ""}>${icon(ic)}${name}${n ? `<em>${n}</em>` : ""}</a>`).join("");
}
const heart = r => r.own ? "" : `<button class="heart" data-save="${r.id}" aria-pressed="${saved.includes(r.id)}" aria-label="Save ${r.name}">${icon("heart")}</button>`;
function toggleSave(b) {
  const r = byId(b.dataset.save), on = !saved.includes(r.id);
  saved = on ? [...saved, r.id] : saved.filter(x => x !== r.id);
  store.set("saved", saved);
  document.querySelectorAll(`[data-save="${r.id}"]`).forEach(x => x.setAttribute("aria-pressed", on));
  toast(on ? r.name + " saved" : r.name + " removed");
  drawNav($("#nav [aria-current]")?.dataset.tab);
  if (on) r.pics.forEach(p => fetch(photo(p[0]), { mode: "cors" }).catch(() => {})); // the service worker keeps these for offline use
}

/* ---------- photos, amounts ---------- */
const COMMONS = "https://upload.wikimedia.org/wikipedia/commons/";
function photo(path) {
  const file = path.split("/").pop();
  return file.endsWith(".png") ? COMMONS + path : COMMONS + "thumb/" + path + "/500px-" + file;
}
const img = (p, lazy = true) => !p ? `<div class="nopic">${icon("pot")}</div>` :
  `<img src="${photo(p[0])}" alt="${p[3]}" crossorigin="anonymous"${lazy ? ' loading="lazy"' : ""} decoding="async">`;

function amount([n, unit], factor) {
  if (n == null) return "to taste";
  let v = n * factor;
  if (unit === "g" || unit === "ml") {
    v = v >= 50 ? Math.round(v / 5) * 5 : Math.round(v);
    return v >= 1000 ? +(v / 1000).toFixed(2) + (unit === "g" ? " kg" : " litres") : v + " " + unit;
  }
  if (unit === "kg") return +v.toFixed(2) + " kg";
  if (unit === "litre" || unit === "litres") { v = +v.toFixed(1); return v + (v === 1 ? " litre" : " litres"); }
  v = Math.max(0.25, Math.round(v * 4) / 4);
  const whole = Math.floor(v), part = { 0.25: "¼", 0.5: "½", 0.75: "¾" }[v - whole] || "";
  const u = unit.startsWith("thumb") ? (v > 1 ? "thumbs" : "thumb") : unit;
  return ((whole || "") + part + " " + u).trim();
}
const hours = m => m < 60 ? m + " min" : Math.floor(m / 60) + " hr" + (m % 60 ? " " + (m % 60) + " min" : "");

/* ---------- pages ---------- */
const total = r => hours(r.prep + r.cook) + (r.wait ? " + waiting" : "");
const dish = r => `<div class="dish"><a href="#/r/${r.id}"><div class="ph">${img(r.pics[0])}</div><h3>${r.name}</h3><p>${r.local}<br>${total(r)}</p></a>${heart(r)}</div>`;
function matches(r) {
  const text = [r.name, r.local, r.region, r.find, r.cat, ...r.ing.map(i => i[2] + " " + (i[3] || ""))].join(" ").toLowerCase();
  return query.toLowerCase().split(/[\s,]+/).filter(Boolean).every(w => text.includes(w));
}
function menu() {
  const list = RECIPES.filter(r => (!cat || r.cat === cat) && matches(r));
  if (query) { // dishes that go by the words typed come before those that only contain them
    const named = r => [r.name, r.local, r.find].join(" ").toLowerCase().includes(query.toLowerCase());
    list.sort((a, b) => named(b) - named(a));
  }
  if (!list.length) return `<p class="none">Nothing here for that search. Try one ingredient, such as plantain or groundnut.</p>`;
  if (query || cat || innerWidth >= 700) return `<h2 class="group">${query ? list.length + (list.length === 1 ? " dish" : " dishes") : cat || "All dishes"}</h2><div class="menu">${list.map(dish).join("")}</div>`;
  return CATS.map(c => `<h2 class="group">${c}</h2><div class="menu">${list.filter(r => r.cat === c).map(dish).join("")}</div>`).join("");
}
function drawPick() {
  const r = RECIPES[featured];
  $(".pick").innerHTML = `${img(r.pics[0], false)}<a href="#/r/${r.id}"><h2>${r.name}</h2><p>${r.local}, ${total(r)}</p></a>
    <button class="shuffle">${icon("shuffle")}Pick another</button>`;
  $(".shuffle").onclick = () => { featured = (featured + 1 + Math.floor(Math.random() * (RECIPES.length - 1))) % RECIPES.length; drawPick(); $(".shuffle").focus({ preventScroll: true }); };
}
function home() {
  view.innerHTML = `
    <div class="board"><div class="wrap"><h1>Domy's Kitchen</h1><p class="tag">Authentic Ghanaian Dishes</p>
      <div class="search">${icon("search")}<input id="q" type="search" placeholder="Search a dish or ingredient" aria-label="Search for a dish or ingredient" autocomplete="off"></div></div></div>
    <div class="wrap"><div class="pick"></div><a class="havelink" href="#/have">${icon("swap")}<span><b>Cook with what I have</b>Enter your ingredients and get ideas</span></a><div id="install"></div>
      <div class="cats" role="group" aria-label="Kind of dish"><button data-cat="" aria-pressed="${!cat}"><i>${icon("pot")}</i>All</button>${CATS.map(c =>
        `<button data-cat="${c}" aria-pressed="${c === cat}"><img src="${photo(RECIPES.filter(r => r.cat === c).pop().pics[0][0])}" alt="" crossorigin="anonymous">${c}</button>`).join("")}</div>
      <div id="menu">${menu()}</div></div>`;
  drawPick();
  const q = $("#q"); q.value = query;
  q.oninput = () => { query = q.value.trim(); if (query && cat) setCat(""); $("#menu").innerHTML = menu(); if (query) $("#menu").scrollIntoView({ block: "nearest" }); };
  const setCat = c => { cat = c; view.querySelectorAll(".cats button").forEach(x => x.setAttribute("aria-pressed", x.dataset.cat === c)); };
  $(".cats").onclick = e => {
    const b = e.target.closest("button"); if (!b) return;
    setCat(b.dataset.cat === cat ? "" : b.dataset.cat); query = q.value = "";
    $("#menu").innerHTML = menu();
  };
  showInstall();
  scrollTo(0, homeScroll);
}

const thumb = id => `<img src="https://i.ytimg.com/vi/${id}/mqdefault.jpg" alt="" loading="lazy" onerror="this.style.visibility='hidden'">`;
function player(r, i = 0) {
  const [id, by] = r.vids[i];
  return `<div class="vid" data-r="${r.id}" data-v="${i}">${thumb(id)}<button data-play aria-label="Play ${by}'s video"><b>${icon("play")}</b><span></span></button></div>`;
}
const picks = r => `<div class="picks" role="group" aria-label="Choose a video">${r.vids.map(([id, by, m], i) =>
  `<button data-pick="${i}" aria-pressed="${!i}">${thumb(id)}<span>${by}</span><small>${m} min</small></button>`).join("")}</div>`;

const PANELS = {
  Ingredients(r, el) {
    const on = ticked[r.id] = ticked[r.id] || new Set();
    const draw = () => {
      const k = servings[r.id] || r.serves;
      const gone = missing[r.id];
      el.innerHTML = `<div class="serves"><span>Cooking for</span><div><button data-n="-1" aria-label="Fewer people">${icon("minus")}</button><output>${k}</output><button data-n="1" aria-label="More people">${icon("plus")}</button></div></div>
        ${gone ? swapPanel(r) : `${r.own ? "" : `<button class="plain ask" id="short">${icon("swap")}I don't have everything</button>`}
        <ul class="ing">${r.ing.map((i, x) => `<li><label><input type="checkbox" data-x="${x}"${on.has(x) ? " checked" : ""}><span>${i[2]}${i[3] ? `<small>${i[3]}</small>` : ""}</span><b>${amount(i, k / r.serves)}</b></label></li>`).join("")}</ul>
        ${r.own ? "" : `<button class="plain" id="shop">${icon("basket")}Add to shopping list</button>`}`}
        <p class="warn"><b>Allergies.</b> ${r.allergy}${gone ? " Swaps can change this, so check what you put in." : ""}</p>`;
      if (gone) entry($(".entry", el), draw);
    };
    draw();
    el.onchange = e => {
      const x = +e.target.dataset.x, has = e.target.dataset.has;
      if (has) { haveIt(r, +has, e.target.checked); draw(); $(`[data-has="${has}"]`, el).focus({ preventScroll: true }); return; }
      if (e.target.dataset.x == null) return;
      e.target.checked ? on.add(x) : on.delete(x); if (on.size === r.ing.length) toast("Everything is ready"); };
    el.onclick = e => {
      const b = e.target.closest("button"); if (!b) return;
      const k = servings[r.id] || r.serves;
      if (b.dataset.n) { servings[r.id] = Math.min(30, Math.max(1, k + +b.dataset.n)); draw(); $(`[data-n="${b.dataset.n}"]`, el).focus({ preventScroll: true }); }
      else if (b.id === "short") { missing[r.id] = kitchen.length ? notIn(r) : []; keepSwaps(); draw(); }
      else if (b.id === "full") { delete missing[r.id]; keepSwaps(); draw(); }
      else if (b.id === "shop") {
        shopping = shopping.filter(s => s.r !== r.id).concat({ r: r.id, n: k, got: [] });
        store.set("shopping", shopping); drawNav("home"); toast("Added for " + (k === 1 ? "1 person" : k + " people"));
      }
    };
  },
  Steps(r, el) {
    el.innerHTML = `<ol class="steps">${r.steps.map(([h, t, m], i) =>
      `<li><a href="#/cook/${r.id}/${i + 1}"><i>${i + 1}</i><div><h3>${h}</h3><p>${t}</p>${m ? `<p class="mins">${icon("clock")}${hours(m)}</p>` : ""}</div></a></li>`).join("")}</ol>
      <h2>Good to know</h2><ul class="tips">${r.tips.map(t => `<li>${t}</li>`).join("")}</ul>`;
    el.onclick = el.onchange = null;
  },
  Watch(r, el) {
    el.innerHTML = `${player(r)}${picks(r)}<p class="note">Each cook does it a little differently, so amounts may not match this recipe. Videos play from YouTube and use data.</p>
      <h2>Photos</h2><div class="shots">${r.pics.map(p => `<figure>${img(p)}<figcaption>${p[3]}. Photo: ${p[1]}, ${p[2]}</figcaption></figure>`).join("")}</div>`;
    el.onclick = el.onchange = null;
  }
};
function recipe(r) {
  view.innerHTML = `<article><div class="top">${img(r.pics[0], false)}<a class="round" href="#/${fromHave ? "have" : ""}" aria-label="Back to recipes">${icon("back")}</a>${heart(r)}</div>
    <div class="sheet"><h1>${r.name}</h1><p class="sub">${r.local}</p>
      <div class="facts"><span>${icon("clock")}${hours(r.prep + r.cook)}${r.wait ? ", plus " + r.wait : ""}</span><span>${icon("level")}${r.level}</span><span>${icon("place")}${r.region}</span></div>
      <p>${r.about}</p>
      <div class="tabs${r.own ? " two" : ""}" role="tablist">${Object.keys(PANELS).filter(p => p !== "Watch" || r.vids.length).map((p, i) => `<button role="tab" id="tab-${p}" aria-controls="panel" aria-selected="${!i}">${p}</button>`).join("")}</div>
      <div class="panel" id="panel" role="tabpanel"></div></div>
    <a class="cta" href="#/cook/${r.id}/1">${icon("play")}Start cooking</a></article>`;
  const open = b => {
    const tabs = $(".tabs"), stuck = tabs.getBoundingClientRect().top <= 0;
    view.querySelectorAll(".tabs button").forEach(x => { x.setAttribute("aria-selected", x === b); x.tabIndex = x === b ? 0 : -1; });
    const old = $("#panel"), el = old.cloneNode(false); // a fresh element replays the short fade
    old.replaceWith(el); el.setAttribute("aria-labelledby", b.id);
    PANELS[b.textContent](r, el);
    if (stuck) scrollTo(0, $(".sheet").offsetTop + tabs.previousElementSibling.offsetTop + tabs.previousElementSibling.offsetHeight + 18);
  };
  $(".tabs").onclick = e => { const b = e.target.closest("button"); if (b) open(b); };
  $(".tabs").onkeydown = e => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return;
    const all = [...e.currentTarget.children], b = all[(all.indexOf(document.activeElement) + d + all.length) % all.length];
    open(b); b.focus();
  };
  open($(".tabs button"));
}

function cook(r, n, dir = "") {
  const last = r.steps.length, i = Math.min(Math.max(n, 1), last + 1);
  const step = (k, d) => { history.replaceState(null, "", `#/cook/${r.id}/${k}`); cook(r, k, d); scrollTo(0, 0); view.focus({ preventScroll: true }); };
  const header = `<header><a class="round" href="#/r/${r.id}" aria-label="Stop cooking">${icon("close")}</a><span>${r.name}</span>${i > last ? "" : `<b>${i} of ${last}</b>`}</header>
    <div class="bar">${r.steps.map((s, k) => `<button data-go="${k + 1}" class="${k < i ? "on" : ""}" aria-label="Step ${k + 1}: ${s[0]}"></button>`).join("")}</div>`;
  if (i > last) {
    view.innerHTML = `<div class="cook">${header}<div class="grow end">${img(r.pics[0], false)}<h1>${r.name}</h1><p class="say">It's ready. Enjoy your meal.</p>
      ${r.own || saved.includes(r.id) ? "" : `<button class="plain" id="keep">${icon("heart")}Save this recipe</button>`}</div>
      <div class="go"><button class="prev" aria-label="Previous step">${icon("back")}</button><a class="next" href="#/">Done</a></div></div>`;
    const k = $("#keep"); if (k) k.onclick = () => { k.dataset.save = r.id; toggleSave(k); k.remove(); };
  } else {
    const [h, t, m] = r.steps[i - 1];
    view.innerHTML = `<div class="cook">${header}<div class="grow ${dir}"><h1>${h}</h1><p class="say">${t}</p>${swapNotes(r, h + " " + t)}
      ${m ? `<button class="dial" data-key="${r.id}/${i}" data-m="${m}" data-label="${h}"><span class="ring"><svg viewBox="0 0 108 108" aria-hidden="true"><circle cx="54" cy="54" r="48"/><circle cx="54" cy="54" r="48" pathLength="100" stroke-dasharray="100"/></svg><b></b></span><em></em></button>` : ""}
      <div class="more"><button data-x="ing" aria-expanded="false">${icon("basket")}Ingredients</button>${r.vids.length ? `<button data-x="vid" aria-expanded="false">${icon("play")}Video</button>` : ""}</div><div class="extra"></div></div>
      <div class="go"><button class="prev" aria-label="Previous step"${i === 1 ? " disabled" : ""}>${icon("back")}</button><button class="next">${i === last ? "Finish" : "Next step"}</button></div></div>`;
    $("button.next").onclick = () => step(i + 1, "fwd");
    const dial = $(".dial"); if (dial) dial.onclick = () => tapDial(dial);
    $(".more").onclick = e => {
      const b = e.target.closest("button"); if (!b) return;
      const open = b.getAttribute("aria-expanded") !== "true";
      view.querySelectorAll(".more button").forEach(x => x.setAttribute("aria-expanded", x === b && open));
      $(".extra").innerHTML = !open ? "" : b.dataset.x === "vid" ? player(r) :
        `<ul>${r.ing.map((x, k) => `<li><span>${x[2]}${shortSwap(r, k)}</span><b>${amount(x, (servings[r.id] || r.serves) / r.serves)}</b></li>`).join("")}</ul>`;
      if (open) $(".extra").scrollIntoView({ block: "nearest", behavior: "smooth" });
    };
  }
  $(".prev").onclick = () => step(i - 1, "back");
  $(".bar").onclick = e => { const k = +e.target.dataset.go; if (k && k !== i) step(k, k > i ? "fwd" : "back"); };
  // Swipe left for the next step, right for the one before.
  let x0, y0; const box = $(".cook");
  box.ontouchstart = e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; };
  box.ontouchend = e => {
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    if (Math.abs(dx) < 60 || Math.abs(dx) < 2 * Math.abs(dy)) return;
    if (dx < 0 && i <= last) step(i + 1, "fwd"); else if (dx > 0 && i > 1) step(i - 1, "back");
  };
  awake(true); drawTimer();
}

/* ---------- what is in the kitchen ---------- */
const keepSwaps = () => { store.set("missing", missing); store.set("kitchen", kitchen); };
const hold = (k, on = true) => { kitchen = kitchen.filter(x => x !== k); if (on) kitchen.push(k); };
// Places in the list that nothing in the kitchen covers. Salt and water are never asked about.
const notIn = r => needs(r).flatMap((n, x) => n.keys.length && !n.keys.some(k => kitchen.includes(k)) ? [x] : []);
// Everything to hand for one dish: the kitchen, plus whatever on its list is not marked as missing.
function toHand(r) {
  const gone = missing[r.id] || [], out = new Set(kitchen);
  needs(r).forEach((n, x) => { if (!gone.includes(x)) n.keys.forEach(k => out.add(k)); });
  gone.forEach(x => needs(r)[x].keys.forEach(k => out.delete(k)));
  return out;
}
function haveIt(r, x, on) {
  missing[r.id] = missing[r.id].filter(m => m !== x).concat(on ? [] : x);
  const keys = needs(r)[x].keys;
  if (on) hold(keys[0]); else keys.forEach(k => hold(k, false));
  keepSwaps();
}
const lc = k => NAME[k];
function advice(p) {
  if (p.kind === "swap") return `<p class="fix good"><b>Use your ${lc(p.alt)}.</b> ${p.how}</p>`;
  const other = p.options.length ? `${p.kind === "skip" ? " Or use " : "Try "}${p.options.map(o => lc(o[0])).join(", ").replace(/, ([^,]*)$/, " or $1")}${p.kind === "skip" ? "." : ` instead. For ${lc(p.options[0][0])}: ${p.options[0][1]}`}` : "";
  return p.kind === "skip" ? `<p class="fix">${p.how}${other}</p>` : `<p class="fix must"><b>The dish needs this.</b> ${other || "Nothing else gives the same result."}</p>`;
}
function swapPanel(r) {
  const k = toHand(r), k2 = servings[r.id] || r.serves, plans = r.ing.map((_, x) => missing[r.id].includes(x) ? plan(r, x, k) : { kind: "have" });
  const buy = plans.filter(p => p.kind === "need").length, out = plans.filter(p => p.kind !== "have").length;
  return `<div class="swapbox"><h2>What do you have?</h2><p>Untick what's missing below. Add anything else in your kitchen that could stand in.</p><div class="entry"></div></div>
    <p class="verdict ${buy ? "no" : ""}" role="status">${!out ? "You have it all." : buy ? `${buy === 1 ? "One thing" : buy + " things"} you still need. <a href="#/have">See what else you can cook</a>` : "You can still make this."}</p>
    <ul class="ing own">${r.ing.map((i, x) => needs(r)[x].keys.length ? `<li><label><input type="checkbox" data-has="${x}"${plans[x].kind === "have" ? " checked" : ""}><span>${i[2]}</span><b>${amount(i, k2 / r.serves)}</b></label>${plans[x].kind === "have" ? "" : advice(plans[x])}</li>` : "").join("")}</ul>
    <button class="plain" id="full">${icon("check")}Back to the full recipe</button>`;
}
const swapFor = (r, x) => missing[r.id]?.includes(x) ? plan(r, x, toHand(r)) : null;
const shortSwap = (r, x) => { const p = swapFor(r, x); return !p ? "" : `<small>${p.kind === "swap" ? "use " + lc(p.alt) : p.kind === "skip" ? "leave out" : "still needed"}</small>`; };
// While cooking, remind people of a swap on the steps that mention the missing thing.
function swapNotes(r, text) {
  const said = keysIn(text), notes = (missing[r.id] || []).filter(x => needs(r)[x].keys.some(k => said.includes(k))).map(x => [r.ing[x][2].split(/,| \(/)[0], swapFor(r, x)])
    .filter(n => n[1].kind !== "need").map(([name, p]) => `<li><b>No ${name}:</b> ${p.kind === "swap" ? `use ${lc(p.alt)}. ${p.how}` : p.how}</li>`);
  return notes.length ? `<ul class="swapnote">${notes.join("")}</ul>` : "";
}
// The box for typing ingredients, used on the kitchen page and inside a recipe.
function entry(box, changed) {
  box.innerHTML = `<form><input type="text" placeholder="e.g. spinach, eggs, rice" aria-label="Add ingredients you have" autocomplete="off" autocapitalize="none" enterkeyhint="done"><button>Add</button></form><div class="hints"></div><p class="oops" role="status"></p>
    <div class="chips">${kitchen.map(k => `<button type="button" data-out="${k}" aria-label="Remove ${lc(k)}">${lc(k)}${icon("close")}</button>`).join("")}</div>`;
  const input = $("input", box), hints = $(".hints", box);
  const done = () => { keepSwaps(); changed(); $(".entry input")?.focus({ preventScroll: true }); };
  const got = keys => { keys.forEach(k => { hold(k); for (const id in missing) missing[id] = missing[id].filter(x => !needs(byId(id))[x].keys.includes(k)); }); };
  input.oninput = () => {
    const w = input.value.split(",").pop().trim().toLowerCase();
    hints.innerHTML = w.length < 2 ? "" : PANTRY.filter(p => p.key && !kitchen.includes(p.key) && p.label.split(" ").some(x => x.startsWith(w))).slice(0, 4).map(p => `<button type="button" data-in="${p.key}">${p.label}</button>`).join("");
  };
  hints.onclick = e => {
    const k = e.target.dataset.in; if (!k) return;
    const before = input.value.split(",").slice(0, -1).flatMap(readItem); got([...before, k]); done();
  };
  $("form", box).onsubmit = e => {
    e.preventDefault(); e.stopPropagation();
    const parts = input.value.split(/[,;\n]| and /i).map(x => x.trim()).filter(Boolean), bad = [];
    if (!parts.length) return;
    parts.forEach(p => { const keys = readItem(p); keys.length ? got(keys) : PANTRY[0].rx.test(p) || bad.push(p); });
    done();
    if (bad.length) $(".entry .oops").textContent = `Not in the app yet, so left out: ${bad.join(", ")}.`;
  };
  $(".chips", box).onclick = e => { const b = e.target.closest("[data-out]"); if (b) { hold(b.dataset.out, false); done(); } };
}
function havePage() {
  view.innerHTML = `<div class="page"><h1>What do you have?</h1><p>Type your ingredients or tap them. Salt and water are taken as given.</p>
    <div class="entry"></div><div class="quick" role="group" aria-label="Common ingredients"></div><div id="ideas"></div></div>`;
  const draw = () => {
    entry($(".entry"), draw);
    $(".quick").innerHTML = COMMON.filter(k => !kitchen.includes(k)).map(k => `<button data-in="${k}">${icon("plus")}${lc(k)}</button>`).join("");
    const set = new Set(kitchen), own = ownDish(set), fits = whatFits(set).filter(f => f.share >= .4 || !f.buy.length && f.share >= .3);
    const now = fits.filter(f => !f.buy.length).slice(0, 6), near = fits.filter(f => f.buy.length && f.buy.length < 3).slice(0, 4);
    const say = f => [f.buy.length ? "Buy " + f.buy.map(n => lc(n.keys[0])).join(" and ") : "", f.swap.length ? f.swap.slice(0, 2).map(n => `${lc(n.alt)} for ${lc(n.keys[0])}`).join(", ") : "", f.skip.length ? `without ${f.skip.slice(0, 3).map(n => lc(n.keys[0])).join(", ")}${f.skip.length > 3 ? ` and ${f.skip.length - 3} more` : ""}` : ""].filter(Boolean).join(". ").replace(/^./, c => c.toUpperCase()).replace(/\. ./g, c => c.toUpperCase()) || "You have everything";
    const rows = l => `<ul class="fits">${l.map(f => `<li><a href="#/r/${f.r.id}" data-use="${f.r.id}">${img(f.r.pics[0])}<span><b>${f.r.name}</b>${say(f)}</span></a></li>`).join("")}</ul>`;
    $("#ideas").innerHTML = (own ? `<a class="mine" href="#/r/mine">${icon("pot")}<span><small>Made up from your list</small><b>${own.name}</b>${own.local}, ${hours(own.prep + own.cook)}</span></a>` : "") +
      (now.length ? `<h2>You can cook now</h2>${rows(now)}` : "") + (near.length ? `<h2>Nearly there</h2>${rows(near)}` : "") +
      (!own && !now.length && !near.length ? `<p class="none">${kitchen.length ? "Add one main thing, such as eggs, fish, beans or a vegetable, and a tomato or onion." : "Your ideas will show up here."}</p>` : "") +
      (kitchen.length ? `<button class="plain" id="wipe">${icon("bin")}Clear my list</button>` : "");
  };
  view.firstChild.onclick = e => {
    const add = e.target.closest(".quick [data-in]"), use = e.target.closest("[data-use]");
    if (add) { hold(add.dataset.in); keepSwaps(); draw(); }
    else if (use) { const r = byId(use.dataset.use), gone = notIn(r); gone.length ? missing[r.id] = gone : delete missing[r.id]; keepSwaps(); }
    else if (e.target.closest("#wipe")) { kitchen = []; keepSwaps(); draw(); }
  };
  draw();
}

const emptyPage = (ic, text) => `<div class="empty">${icon(ic)}<p>${text}</p></div>`;
const cardsPage = (title, list, empty) => view.innerHTML =
  `<div class="page broad"><h1>${title}</h1>${list.length ? `<div class="menu">${list.map(dish).join("")}</div>` : emptyPage("heart", empty)}</div>`;

function shoppingPage() {
  view.innerHTML = `<div class="page"><h1>Shopping list</h1>${shopping.length ? "" : emptyPage("basket", "Nothing to buy yet. Open a recipe and tap Add to shopping list.")}
    ${shopping.map((s, si) => { const r = byId(s.r); return r ? `<div class="head"><h2>${r.name} for ${s.n}</h2><button data-drop="${si}" aria-label="Remove ${r.name}">${icon("bin")}</button></div><ul class="ing">${r.ing.map((x, k) =>
      `<li><label><input type="checkbox" data-s="${si}" data-k="${k}"${s.got.includes(k) ? " checked" : ""}><span>${x[2]}</span><b>${amount(x, s.n / r.serves)}</b></label></li>`).join("")}</ul>` : ""; }).join("")}</div>`;
  view.firstChild.onchange = e => {
    const { s, k } = e.target.dataset, got = shopping[s].got;
    shopping[s].got = e.target.checked ? [...got, +k] : got.filter(x => x !== +k);
    store.set("shopping", shopping);
  };
  view.firstChild.onclick = e => {
    const b = e.target.closest("[data-drop]"); if (!b) return;
    shopping.splice(b.dataset.drop, 1); store.set("shopping", shopping); shoppingPage(); drawNav("shopping");
  };
}

function about() {
  view.innerHTML = `<div class="page"><h1>About</h1>
    <p>Domy's Kitchen is a small cookbook of ${RECIPES.length} Ghanaian dishes. Recipes, your saved dishes, your ingredients and your shopping list stay on this phone and work without internet. Photos you have already seen do too. Videos need a connection.</p>
    <p>These are first versions of the recipes and have not been test cooked for this app yet. Taste as you go, and trust your eyes over the clock.</p>
    <h2>Put it on your home screen</h2>
    <p><b>Android:</b> open the browser menu and tap Install app or Add to Home screen.</p>
    <p><b>iPhone:</b> open this page in Safari, tap Share, then Add to Home Screen.</p>
    <h2>Privacy</h2><p>No account, no adverts and no tracking by this app. Photos load from Wikimedia Commons and videos from YouTube, so those sites see your visit when you open them.</p>
    <h2>Photo credits</h2><p>Photos are shown at a smaller size and may be cropped to fit.</p>
    <ul class="credits">${RECIPES.flatMap(r => r.pics).map(p => {
      const lic = p[2] === "CC0" ? "https://creativecommons.org/publicdomain/zero/1.0/" : `https://creativecommons.org/licenses/${p[2].includes("SA") ? "by-sa" : "by"}/${p[2].slice(-3)}/`;
      return `<li><a href="https://commons.wikimedia.org/wiki/File:${p[0].split("/").pop()}">${p[3]}</a>, ${p[1]}, <a href="${lic}">${p[2]}</a></li>`; }).join("")}</ul></div>`;
}

/* ---------- video: nothing loads from YouTube's player until it is tapped ---------- */
document.addEventListener("click", e => {
  const save = e.target.closest(".heart");
  if (save) return toggleSave(save);
  const pick = e.target.closest("[data-pick]"), play = e.target.closest("[data-play]");
  if (pick) {
    const r = byId($(".vid", view).dataset.r);
    pick.parentNode.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b === pick));
    $(".vid", view).outerHTML = player(r, +pick.dataset.pick);
  } else if (play) {
    const box = play.closest(".vid"), [id, by] = byId(box.dataset.r).vids[box.dataset.v];
    if (!navigator.onLine) { $("span", play).textContent = "You are offline. Videos need internet."; return; }
    box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0" title="Video by ${by}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
  }
});

/* ---------- timer: keeps going while you move between steps ---------- */
let timer = null, tick, audio;
const clock = s => { const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = String(s % 60).padStart(2, "0"); return h ? `${h}:${String(m).padStart(2, "0")}:${x}` : `${m}:${x}`; };
const left = () => !timer ? 0 : timer.paused ?? Math.max(0, Math.ceil((timer.end - Date.now()) / 1000));
function stopTimer() { timer = null; clearInterval(tick); drawTimer(); }
function tapDial(d) {
  // The sound must be prepared inside a tap or iPhones will not play it.
  try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); } catch {}
  if (timer?.key === d.dataset.key && !timer.rang) {
    if (timer.paused == null) { timer.paused = left(); clearInterval(tick); }
    else { timer.end = Date.now() + timer.paused * 1000; timer.paused = null; tick = setInterval(drawTimer, 500); }
  } else {
    clearInterval(tick);
    timer = { key: d.dataset.key, label: d.dataset.label, all: d.dataset.m * 60, end: Date.now() + d.dataset.m * 60000, paused: null, rang: false };
    tick = setInterval(drawTimer, 500);
  }
  drawTimer();
}
function drawTimer() {
  const s = left(), dial = $(".dial"), mine = dial && timer?.key === dial.dataset.key;
  if (timer && !s && !timer.rang) { timer.rang = true; clearInterval(tick); ring(); }
  if (dial) {
    const all = dial.dataset.m * 60, now = mine ? s : all;
    $("b", dial).textContent = clock(now);
    $("circle:last-child", dial).style.strokeDashoffset = 100 - 100 * now / all;
    $("em", dial).textContent = !mine ? "Start timer" : timer.rang ? "Time's up. Start again" : timer.paused != null ? "Paused. Tap to go on" : "Tap to pause";
    dial.classList.toggle("done", !!mine && timer.rang);
  }
  // On any other screen the running timer floats above the buttons.
  timerBar.hidden = !timer || !!mine;
  document.body.classList.toggle("timing", !timerBar.hidden);
  if (!timer || mine) return;
  if (!$("b", timerBar)) { timerBar.innerHTML = `<b></b><span></span><button aria-label="Stop timer">${icon("close")}</button>`; $("button", timerBar).onclick = stopTimer; }
  timerBar.classList.toggle("done", timer.rang);
  $("b", timerBar).textContent = timer.rang ? "Time's up" : clock(s);
  $("span", timerBar).textContent = timer.label + (timer.paused != null ? " (paused)" : "");
}
function ring() {
  navigator.vibrate?.([400, 200, 400, 200, 400]);
  if (audio) for (let k = 0; k < 6; k++) {
    const o = audio.createOscillator(), g = audio.createGain(), at = audio.currentTime + k * 0.5;
    o.frequency.value = 880; g.gain.setValueAtTime(0.4, at); g.gain.exponentialRampToValueAtTime(0.001, at + 0.35);
    o.connect(g).connect(audio.destination); o.start(at); o.stop(at + 0.4);
  }
}

/* ---------- keep the screen on while cooking ---------- */
let lock = null;
async function awake(on) {
  try {
    if (on && !lock && document.visibilityState === "visible") {
      lock = await navigator.wakeLock?.request("screen");
      lock?.addEventListener("release", () => { lock = null; });
      if (!location.hash.startsWith("#/cook")) lock?.release();
    } else if (!on && lock) await lock.release();
  } catch {}
}
document.addEventListener("visibilitychange", () => { if (location.hash.startsWith("#/cook")) awake(true); drawTimer(); });

/* ---------- install ---------- */
let prompt = null;
addEventListener("beforeinstallprompt", e => { e.preventDefault(); prompt = e; showInstall(); });
addEventListener("appinstalled", () => { prompt = null; showInstall(); });
function showInstall() {
  const box = $("#install"); if (!box) return;
  box.innerHTML = prompt ? `<div class="install"><span>Keep it on your home screen and cook offline.</span><button>Install</button></div>` : "";
  if (prompt) $("button", box).onclick = async () => { prompt.prompt(); await prompt.userChoice; prompt = null; showInstall(); };
}

/* ---------- which page to show ---------- */
let lastPage = "", fromHave = false;
function route() {
  const [, page = "", id, n] = location.hash.split("/"), r = byId(id);
  if (lastPage === "home") homeScroll = window.__y || 0;
  document.body.classList.toggle("cooking", page === "cook" && !!r);
  let tab = "home";
  if (page === "have") fromHave = true; else if (page !== "r" && page !== "cook") fromHave = false;
  if (page === "r" && r) recipe(r);
  else if (page === "have") havePage();
  else if (page === "cook" && r) cook(r, +n || 1);
  else if (page === "saved") { tab = page; cardsPage("Saved", saved.map(byId).filter(Boolean), "Nothing saved yet. Open a recipe and tap Save."); }
  else if (page === "shopping") { tab = page; shoppingPage(); }
  else if (page === "about") { tab = page; about(); }
  else home();
  const isHome = !!$("#menu");
  if (page !== "cook") awake(false);
  document.title = (r ? r.name + " | " : "") + "Domy's Kitchen";
  drawNav(tab); drawTimer();
  if (!isHome) scrollTo(0, 0);
  lastPage = isHome ? "home" : page;
}
addEventListener("scroll", () => { if (lastPage === "home" && $("#menu")) window.__y = scrollY; }, { passive: true });
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
addEventListener("hashchange", route);
route();

if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
