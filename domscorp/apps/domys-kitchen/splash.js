// The opening: the name jumps out of the bowl. It sits right after its own markup, ahead of the recipes and
// the rest of the app, so it starts at once even on a slow connection. The page stays hidden until it is over.
(async () => {
  const LASTS = 4000; // from the first movement to the page, in milliseconds
  const root = document.documentElement, box = document.getElementById("splash"), line = box.querySelector(".line"), bowl = box.querySelector(".front"), tagline = box.querySelector("p");
  if (!box.animate) return box.remove();
  root.classList.add("opening");
  const ready = new Promise(done => document.readyState === "loading" ? addEventListener("DOMContentLoaded", done, { once: true }) : done());
  let gone = false;
  const leave = async () => {
    if (gone) return; gone = true;
    await ready; // never uncover a page that is still arriving
    root.classList.remove("opening");
    box.animate({ opacity: [1, 0] }, { duration: 260, fill: "forwards" }).onfinish = () => box.remove();
  };
  box.onclick = leave; // a tap skips it
  if (document.hidden) await new Promise(seen => document.addEventListener("visibilitychange", seen, { once: true }));
  try { await Promise.race([document.fonts.load("40px Sign", "Domy"), new Promise(late => setTimeout(late, 1200))]); } catch {}
  setTimeout(leave, LASTS);
  line.innerHTML = [..."Domy's Kitchen"].map(c => c === " " ? "<i> </i>" : `<b>${c}</b>`).join("");
  const letters = [...line.querySelectorAll("b")];
  line.style.visibility = "visible";
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { // phones set to fewer animations get a fade, for the same length of time
    line.animate({ opacity: [0, 1] }, { duration: 700, fill: "both" });
    return tagline.animate({ opacity: [0, 1] }, { duration: 700, delay: 900, fill: "both" });
  }
  const b = bowl.getBoundingClientRect(), size = b.width * .3 / parseFloat(getComputedStyle(line).fontSize);
  letters.forEach((el, i) => {
    const r = el.getBoundingClientRect(), first = i < 4;
    // "Domy" starts big, peeking over the rim. The rest wait hidden inside the bowl.
    const x = b.left + b.width * (first ? [.23, .42, .62, .79][i] : .3 + .4 * ((i * 7) % 9) / 8) - (r.left + r.width / 2), y = b.top + b.height * (first ? [.14, .1, .1, .06][i] : .5) - (r.top + r.height / 2);
    const from = first ? size : .7, tilt = first ? [-10, 5, -4, 10][i] : 0, at = (px, py, s, a, sy = s) => `translate(${px}px,${py}px) rotate(${a}deg) scale(${s},${sy})`;
    el.animate([
      { transform: at(x, y, from, tilt), easing: "ease-in" },
      { transform: at(x, y + 9, from * 1.06, tilt, from * .88), offset: .16, easing: "cubic-bezier(.2,.7,.4,1)" },
      { transform: at(x * .45, -b.height * .62, 1.15, i % 2 ? 14 : -14), offset: .58, easing: "cubic-bezier(.5,0,.8,.5)" },
      { transform: at(0, 0, 1.12, 0, .8), offset: .84, easing: "ease-out" }, { transform: at(0, -7, .97, 0, 1.06), offset: .92, easing: "ease-in" }, { transform: "none" }
    ], { duration: 760, delay: 550 + i * 100, fill: "both" });
  });
  box.querySelectorAll(".bowl").forEach(s => s.animate([0, -2.5, 2.5, -2, 2, -1, 0].map(a => ({ transform: `rotate(${a}deg)` })), { duration: 1450, delay: 630 }));
  tagline.animate({ opacity: [0, 1], transform: ["translateY(8px)", "none"] }, { duration: 320, delay: 2550, fill: "both" });
})();
