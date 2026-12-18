/* Magic Academy — motion and depth: the 3D faculty ring, card tilt, scroll reveal, gold dust. */
(() => {
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
const root = document.documentElement;
if (!calm) root.classList.add("fx");
const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;

/* ── Scroll reveal ── */
const io = "IntersectionObserver" in window && !calm ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -6% 0px" }) : null;
function reveal() {
  if (!io) return;
  const groups = new Map();
  document.querySelectorAll("#app .pcard, #app .paper, #app .hall article, #app .tl article, #app .museum figure, #app .theatre > div, #app .gl dl, #app .list .it, #app .badge, #app .lab, #app h3.year").forEach(el => {
    if (el.dataset.rv !== undefined) return;
    const p = el.parentNode, n = groups.get(p) || 0; groups.set(p, n + 1);
    el.dataset.rv = ""; el.style.setProperty("--d", Math.min(n, 8) * 55 + "ms");
    /* A sheet taller than the screen is shown at once: tilted, its top edge can project below the viewport and never intersect. */
    if (el.offsetHeight > innerHeight * .8) { el.classList.add("in"); return; }
    io.observe(el);
  });
}

/* ── Pointer tilt with glare ── */
let cur = null;
function tilt(el, x, y) {
  const r = el.getBoundingClientRect(), px = (x - r.left) / r.width, py = (y - r.top) / r.height;
  el.style.setProperty("--ry", ((px - .5) * 16).toFixed(2) + "deg"); el.style.setProperty("--rx", ((.5 - py) * 14).toFixed(2) + "deg");
  el.style.setProperty("--mx", (px * 100).toFixed(0) + "%"); el.style.setProperty("--my", (py * 100).toFixed(0) + "%");
}
function untilt(el) { el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg"); el.classList.remove("lift"); }
if (!calm) {
  document.addEventListener("pointermove", e => {
    const el = e.target.closest?.(".pcard, .tilt");
    if (cur && cur !== el) { untilt(cur); cur = null; }
    if (el && (fine || e.pointerType !== "mouse")) { cur = el; tilt(el, e.clientX, e.clientY); if (!fine) el.classList.add("lift"); }
  }, { passive: true });
  document.addEventListener("pointerdown", e => { const el = e.target.closest?.(".pcard, .tilt"); if (el && !fine) { cur = el; el.classList.add("lift"); tilt(el, e.clientX, e.clientY); } }, { passive: true });
  ["pointerup", "pointercancel", "pointerleave"].forEach(t => document.addEventListener(t, () => { if (cur) { untilt(cur); cur = null; } }, { passive: true }));
}

/* ── The faculty ring ── */
let ring = null, ang = 0, vel = -7, drag = null, moved = false, last = 0, raf = 0;
function loop(ts) {
  if (!ring || !ring.isConnected) { raf = 0; return; }
  const dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts;
  if (!drag) { ang += vel * dt; const idle = calm ? 0 : -7; vel += (idle - vel) * Math.min(1, dt * 1.2); }
  ring.style.setProperty("--a", ang.toFixed(2) + "deg");
  /* Cards turned away from the viewer show their back only: hides front text that would read mirrored. */
  const cs = ring.children, n = cs.length; for (let i = 0; i < n; i++) cs[i].classList.toggle("away", Math.cos((ang + i * 360 / n) * Math.PI / 180) < .1);
  raf = requestAnimationFrame(loop);
}
window.addEventListener("pointermove", e => { if (!drag || !ring || !ring.isConnected) return; const dx = e.clientX - drag.x; if (Math.abs(dx) > 6) moved = true;
  const now = performance.now(); ang = drag.a + dx * .32; vel = (e.clientX - drag.lx) * .32 / Math.max(.008, (now - drag.t) / 1000); drag.lx = e.clientX; drag.t = now; }, { passive: true });
const endDrag = () => { if (drag) { vel = Math.max(-220, Math.min(220, vel)); drag = null; } };
window.addEventListener("pointerup", endDrag); window.addEventListener("pointercancel", endDrag);
function initRing() {
  const scene = document.querySelector("[data-ring]"); ring = scene && scene.querySelector(".ring");
  if (!ring || scene.dataset.on) return; scene.dataset.on = 1;
  scene.addEventListener("pointerdown", e => { drag = { x: e.clientX, a: ang, t: performance.now(), lx: e.clientX }; moved = false; });
  scene.addEventListener("click", e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  scene.addEventListener("dragstart", e => e.preventDefault());
  if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
}

/* ── Gold dust drifting in the stage light ── */
function dust() {
  const c = document.getElementById("dust"); if (!c || calm) return;
  const g = c.getContext("2d"); let w, h, ps = [];
  const size = () => { const d = Math.min(2, devicePixelRatio || 1); w = c.width = innerWidth * d; h = c.height = innerHeight * d; };
  size(); addEventListener("resize", size);
  const n = innerWidth < 700 ? 26 : 54;
  for (let i = 0; i < n; i++) ps.push({ x: Math.random(), y: Math.random(), z: .3 + Math.random() * .7, s: Math.random() * 6.28, v: .004 + Math.random() * .01 });
  let sy = 0; addEventListener("scroll", () => sy = scrollY, { passive: true });
  let t0 = 0;
  (function draw(ts) {
    const dt = Math.min(.05, (ts - t0) / 1000 || 0); t0 = ts; g.clearRect(0, 0, w, h);
    for (const p of ps) {
      p.y -= p.v * dt * p.z; p.s += dt * .8; if (p.y < -.05) { p.y = 1.05; p.x = Math.random(); }
      const x = (p.x + Math.sin(p.s) * .012) * w, y = (((p.y - sy * .00018 * p.z) % 1.1) + 1.1) % 1.1 * h, r = 1.1 * p.z * (w / innerWidth);
      g.globalAlpha = .16 + .3 * p.z * (.6 + .4 * Math.sin(p.s * 2)); g.fillStyle = "#E6C77A"; g.beginPath(); g.arc(x, y, r * 1.6, 0, 6.3); g.fill();
    }
    if (!document.hidden) requestAnimationFrame(draw); else setTimeout(() => requestAnimationFrame(draw), 600);
  })(0);
}

MA.fx = { scan() { reveal(); initRing(); if (!calm) { const a = document.getElementById("app"); a.classList.remove("turn"); void a.offsetWidth; a.classList.add("turn"); } } };
if (document.readyState !== "loading") { MA.fx.scan(); dust(); } else addEventListener("DOMContentLoaded", () => { MA.fx.scan(); dust(); });
})();
