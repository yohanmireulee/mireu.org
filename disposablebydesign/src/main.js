// Disposable by Design. Every page is a short deck of steps: one scroll notch, swipe, key press or
// click on the arrow moves exactly one step, and the step locks in with a single smooth transition.
import { createStage } from './stage.js';
import { startWater } from './water.js';
import { audio } from './audio.js';
import { HERO_DEK, THESIS, ESSAY, INDEX_NOTE, ITEMS, WORKS_CITED } from './content.js';

const $ = (s, el = document) => el.querySelector(s);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const NUM = ['I', 'II', 'III', 'IV', 'V', 'VI'];
const pad = (n) => String(n).padStart(2, '0');
const md = (t) => t.replace(/\*(.+?)\*/g, '<em>$1</em>');
const money = (n) => '$' + n.toLocaleString('en-US');
const mobile = () => innerWidth < 820;

startWater($('#water'));
const stage = createStage($('#stage'));
stage.rate = 3.6;                               // about a second for the object to come apart
const view = $('#view');
const veil = $('#veil');

// ------------------------------------------------------------------ sound toggles
function bindToggle(id, get, set) {
  const b = $(id);
  const sync = () => { b.classList.toggle('on', get()); b.setAttribute('aria-pressed', get()); };
  b.addEventListener('click', () => { set(!get()); sync(); audio.play('toggle'); });
  sync();
}
bindToggle('#t-music', () => audio.music, (v) => audio.setMusic(v));
bindToggle('#t-ui', () => audio.ui, (v) => audio.setUi(v));

// ------------------------------------------------------------------ the deck: one input, one step
const deck = { n: 0, i: 0, show: null, lock: 0, acc: 0, last: 0, quiet: false, after: null };
const arrowNext = $('#next'), arrowPrev = $('#prev'), dots = $('#dots');

function setDeck(n, show, { start = 0, after = null } = {}) {
  Object.assign(deck, { n, i: start, show, after, acc: 0 });
  dots.innerHTML = Array.from({ length: n }, (_, k) => `<button type="button" aria-label="Step ${k + 1}"></button>`).join('');
  show(start, 0, true);
  paintNav();
}
function paintNav() {
  [...dots.children].forEach((d, k) => d.classList.toggle('on', k === deck.i));
  arrowPrev.classList.toggle('off', deck.i === 0);
  const last = deck.i === deck.n - 1;
  const first = deck.i === 0 && deck.n > 1;      // on the opening step the arrow says how to move on
  arrowNext.classList.toggle('off', last && !deck.after);
  arrowNext.classList.toggle('wide', last && !!deck.after);
  arrowNext.classList.toggle('hint', first);
  $('.nx-label', arrowNext).textContent = last && deck.after ? deck.after.label
    : first ? (matchMedia('(pointer: coarse)').matches ? 'Swipe up' : 'Scroll') : '';
}
function step(to) {
  if (to < 0 || busy) return;
  if (to >= deck.n) { if (deck.after) deck.after.go(); return; }
  if (to === deck.i) return;
  const dir = Math.sign(to - deck.i);
  deck.i = to;
  audio.play(dir > 0 ? 'step' : 'back');
  deck.show(to, dir, false);
  deck.lock = performance.now() + 900;
  paintNav();
}
dots.addEventListener('click', (e) => { const k = [...dots.children].indexOf(e.target); if (k >= 0) step(k); });
arrowNext.addEventListener('click', () => step(deck.i + 1));
arrowPrev.addEventListener('click', () => step(deck.i - 1));
// A click only fires when the button comes back up, so a sound tied to it lands a beat late.
// Sound on the press instead; the action still happens on the click.
addEventListener('pointerdown', (e) => {
  if (e.button !== 0 || busy) return;
  const t = e.target.closest?.('#next, #prev, #dots button, #t-music, #t-ui, a[href]');
  if (!t) return;
  if (t.id === 'next') { if (deck.i < deck.n - 1) audio.play('step'); else if (deck.after) audio.play('click'); }
  else if (t.id === 'prev') { if (deck.i > 0) audio.play('back'); }
  else if (t.closest('#dots')) { const k = [...dots.children].indexOf(t); if (k !== deck.i) audio.play(k > deck.i ? 'step' : 'back'); }
  else if (t.id === 't-music' || t.id === 't-ui') { if (audio.ui) audio.play('toggle'); }
  else audio.play('click');
}, { capture: true, passive: true });

// a scroll inside a panel that can still scroll belongs to the panel
function scrollsInside(target, dy) {
  const el = target.closest?.('.scroll, .panel');
  if (!el || !scrolls(el)) return false;
  return dy > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0;
}
addEventListener('wheel', (e) => {
  const dy = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
  if (scrollsInside(e.target, dy)) return;
  e.preventDefault();
  const now = performance.now();
  const gap = now - deck.last;
  deck.last = now;
  if (now < deck.lock) { deck.quiet = true; return; }
  // a trackpad keeps sending momentum after a flick; wait for a pause before the next step
  if (deck.quiet && gap < 180) return;
  deck.quiet = false;
  deck.acc += dy;
  if (Math.abs(deck.acc) > 24) { step(deck.i + Math.sign(deck.acc)); deck.acc = 0; deck.quiet = true; }
}, { passive: false });
addEventListener('keydown', (e) => {
  if (e.target.closest?.('input, textarea')) return;
  if (['ArrowDown', 'PageDown', ' ', 'ArrowRight'].includes(e.key)) { e.preventDefault(); step(deck.i + 1); }
  else if (['ArrowUp', 'PageUp', 'ArrowLeft'].includes(e.key)) { e.preventDefault(); step(deck.i - 1); }
  else if (e.key === 'Home') step(0);
  else if (e.key === 'End') step(deck.n - 1);
});
let touch = null;
addEventListener('touchstart', (e) => {
  const p = e.target.closest?.('.scroll, .panel');
  touch = { y: e.touches[0].clientY, x: e.touches[0].clientX, t: e.target, p, top: p ? p.scrollTop : 0 };
}, { passive: true });
addEventListener('touchend', (e) => {
  if (!touch) return;
  const dy = touch.y - e.changedTouches[0].clientY, dx = touch.x - e.changedTouches[0].clientX;
  const t = touch.t, moved = touch.p && touch.p.scrollTop !== touch.top; touch = null;
  if (Math.abs(dy) < 45 || Math.abs(dy) < Math.abs(dx)) return;
  if (t.closest?.('#stage')) return;                     // dragging the model
  if (moved || scrollsInside(t, dy)) return;
  step(deck.i + Math.sign(dy));
}, { passive: true });

// show one slide, hide the rest, in the direction of travel
function slides(root) {
  const all = [...root.querySelectorAll('.slide')];
  return (i) => all.forEach((s, k) => {
    s.classList.toggle('on', k === i);
    s.classList.toggle('above', k < i);
    s.classList.toggle('below', k > i);
    if (k === i) { const p = s.querySelector('.panel'); if (p) { p.scrollTo(0, 0); more(p); } }
  });
}

// a panel with more text below its fold fades out at the bottom edge
const scrolls = (el) => /auto|scroll/.test(getComputedStyle(el).overflowY) && el.scrollHeight - el.clientHeight > 12;
function more(p) {
  p.classList.toggle('more', scrolls(p) && p.scrollTop + p.clientHeight < p.scrollHeight - 2);
}
addEventListener('scroll', (e) => { if (e.target.classList?.contains('panel')) more(e.target); }, true);
const moreAll = () => document.querySelectorAll('.slide.on > .panel').forEach(more);
addEventListener('resize', moreAll);
addEventListener('transitionend', (e) => { const p = e.target.closest?.('.slide.on > .panel'); if (p) more(p); });
document.fonts?.ready.then(moreAll);

// ------------------------------------------------------------------ the floating selector
function buildDock() {
  const dock = $('#dock');
  dock.innerHTML = `
    <a class="dock-home" href="#/" data-route="/" aria-label="Essay"><span class="dock-ring"></span><span class="dock-tip">The essay</span></a>
    <span class="dock-rule" aria-hidden="true"></span>
    ${ITEMS.map((it, i) => `
      <a class="dock-item" href="#/${it.slug}" data-route="/${it.slug}" aria-label="${it.name}">
        <span class="spr" style="background-image:url(img/turn-${it.slug}.webp);--d:${9 + i * 0.7}s"></span>
        <span class="dock-tip">${pad(i + 1)} · ${it.name}</span>
      </a>`).join('')}`;
  dock.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-route]');
    if (!a) return;
    e.preventDefault();
    if (location.hash === '#' + a.dataset.route) { step(0); return; }
    a.classList.add('pop'); clearTimeout(a._pop); a._pop = setTimeout(() => a.classList.remove('pop'), 1400);
    audio.play('click');
    go(a.dataset.route);
  });
  dock.querySelectorAll('a').forEach((a) => a.addEventListener('pointerenter', () => audio.play('hover')));
}
function markDock(route) {
  document.querySelectorAll('#dock a').forEach((a) => a.classList.toggle('on', a.dataset.route === route));
}

// ------------------------------------------------------------------ routing
let busy = false;
async function go(route) {
  if (busy) return;
  busy = true;
  veil.classList.remove('out'); veil.classList.add('in');
  await new Promise((r) => setTimeout(r, 520));
  location.hash = '#' + route;
  await render(route);
  veil.classList.remove('in'); veil.classList.add('out');
  setTimeout(() => { veil.classList.remove('out'); busy = false; }, 620);
}
const routeOf = () => location.hash.replace(/^#/, '') || '/';
async function render(route) {
  markDock(route);
  const item = ITEMS.find((it) => '/' + it.slug === route);
  document.body.dataset.view = item ? 'item' : 'essay';
  stage.select([]);
  if (item) await itemPage(item); else await essayPage();
  document.title = item ? `${item.name} · Disposable by Design` : 'Disposable by Design';
}
addEventListener('hashchange', () => { if (!busy) render(routeOf()); });
function wireLinks(root) {
  root.querySelectorAll('a[data-route]').forEach((a) => {
    a.addEventListener('click', (e) => { e.preventDefault(); audio.play('click'); go(a.dataset.route); });
    a.addEventListener('pointerenter', () => audio.play('hover'));
  });
}

// Close-up of a pentalobe head beside a Phillips head, for the screw stations.
function lobePath(cx, cy, R) {
  const pts = [];
  for (let k = 0; k < 180; k++) {
    const a = (k / 180) * Math.PI * 2;
    const r = R * (0.74 + 0.26 * Math.cos(5 * a));
    pts.push(`${(cx + r * Math.sin(a)).toFixed(1)},${(cy - r * Math.cos(a)).toFixed(1)}`);
  }
  return 'M' + pts.join('L') + 'Z';
}
function screwDetail() {
  return `
    <figure class="c-detail" aria-label="A pentalobe screw head next to a Phillips screw head">
      <svg viewBox="0 0 320 124" role="img">
        <defs>
          <radialGradient id="hd" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#eef0f2"/><stop offset="0.55" stop-color="#9da2a8"/><stop offset="1" stop-color="#4c5056"/></radialGradient>
          <radialGradient id="rc" cx="62%" cy="68%" r="80%"><stop offset="0" stop-color="#3a3d42"/><stop offset="1" stop-color="#0b0c0e"/></radialGradient>
        </defs>
        <g transform="translate(80 62)">
          <circle r="56" fill="url(#hd)"/><circle r="56" fill="none" stroke="#2a2d31" stroke-width="1.4"/>
          <path d="${lobePath(0, 0, 33)}" fill="url(#rc)" stroke="#16181b" stroke-width="1"/>
          <circle r="4.5" fill="#26292d"/>
        </g>
        <g transform="translate(240 62)">
          <circle r="56" fill="url(#hd)"/><circle r="56" fill="none" stroke="#2a2d31" stroke-width="1.4"/>
          <path d="M-8,-36 L8,-36 L8,-8 L36,-8 L36,8 L8,8 L8,36 L-8,36 L-8,8 L-36,8 L-36,-8 L-8,-8Z" fill="url(#rc)" stroke="#16181b" stroke-width="1"/>
        </g>
      </svg>
      <figcaption><span>Pentalobe</span><span>Phillips</span></figcaption>
      <p class="c-detail-n">Actual size: about 1.5 mm across.</p>
    </figure>`;
}

// ------------------------------------------------------------------ the essay
async function essayPage() {
  const key = (t) => t.replace(/^(<[^>]+>|[“"‘\s])+/, '');
  const cited = WORKS_CITED.slice().sort((a, b) => key(a).localeCompare(key(b)));
  view.innerHTML = `
    <section class="slide hero">
      <div class="panel">
        <p class="eyebrow">A visual essay in five teardowns</p>
        <h1 class="hero-title"><span class="ht-line">Disposable</span><span class="ht-by">by</span><span class="ht-line">Design</span></h1>
        <p class="hero-dek">${HERO_DEK}</p>
        <p class="hero-by">Yohan Mireu Lee</p>
      </div>
    </section>
    <section class="slide thesis"><div class="panel"><p class="thesis-t">${THESIS}</p></div></section>
    ${ESSAY.map((ch, i) => `
      <section class="slide chapter${ch.asks ? ' demands' : ''}"><div class="panel${ch.asks ? ' scroll' : ''}">
        <p class="ch-label"><span>${NUM[i]}</span><em>${ch.label}</em></p>
        <p class="ch-text">${md(ch.text)}</p>
        ${ch.asks ? `<ol class="asks">${ch.asks.map(([h, t]) => `<li><strong>${h}</strong> ${md(t)}</li>`).join('')}</ol>` : ''}
        ${ch.close ? `<p class="ch-close">${md(ch.close)}</p>` : ''}
      </div></section>`).join('')}
    <section class="slide index"><div class="panel">
      <p class="ch-label"><span>${NUM[ESSAY.length]}</span><em>Five objects</em></p>
      <p class="index-note">${INDEX_NOTE}</p>
      <ol class="objects">
        ${ITEMS.map((it, i) => `
          <li><a href="#/${it.slug}" data-route="/${it.slug}">
            <span class="o-num">${pad(i + 1)}</span>
            <span class="o-text"><span class="o-name">${it.name}</span><span class="o-dek">${it.dek}</span></span>
            <span class="spr" style="background-image:url(img/turn-${it.slug}.webp);--d:${12 + i}s"></span>
          </a></li>`).join('')}
      </ol>
    </div></section>
    <section class="slide cited"><div class="panel scroll">
      <p class="ch-label"><span>—</span><em>Works cited</em></p>
      <ol>${cited.map((w) => `<li>${w}</li>`).join('')}</ol>
      <p class="foot"><a href="https://mireu.org/" class="back">← mireu.org</a><span>Disposable by Design · Yohan Mireu Lee · 2026</span></p>
    </div></section>`;
  wireLinks(view);
  stage.visible = 0;                     // the essay is type over water; the objects wait for their own pages
  const show = slides(view);
  setDeck(view.querySelectorAll('.slide').length, (i) => show(i));
}

// ------------------------------------------------------------------ an object
async function itemPage(item) {
  const idx = ITEMS.indexOf(item);
  const next = ITEMS[(idx + 1) % ITEMS.length];
  const n = item.stations.length;
  const max = Math.max(...item.economics.bars.map((b) => b[1]));
  const total = +(item.facts.find((f) => f[0] === 'Parts') || [0, 0])[1];
  view.innerHTML = `
    <section class="slide intro"><div class="panel">
      <p class="eyebrow">Object ${pad(idx + 1)} of ${pad(ITEMS.length)} · ${item.kicker}</p>
      <h1 class="i-title">${item.name}</h1>
      <p class="i-dek">${item.dek}</p>
      <p class="i-lede">${md(item.lede)}</p>
      <dl class="facts">${item.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
    </div></section>
    <section class="slide apart"><div class="panel">
      <p class="gc-count"><span class="gc-n">0</span><span class="gc-of">parts</span></p>
      <p class="gc-t"><em>Taken apart.</em> Drag to turn it over. The arrow takes you through it one part at a time.</p>
    </div></section>
    ${item.stations.map((s, i) => `
      <section class="slide station"><div class="panel card">
        <p class="c-label"><span>${pad(i + 1)} / ${pad(n)}</span>${s.parts.length > 1 ? s.parts.slice(0, 3).join(', ') + (s.parts.length > 3 ? '…' : '') : s.parts[0]}</p>
        <h2 class="c-title">${md(s.title)}</h2>
        ${s.detail === 'pentalobe' ? screwDetail() : ''}
        <p class="c-body">${md(s.cost)}</p>
        <p class="c-fix"><span>The fix</span>${md(s.fix)}</p>
      </div></section>`).join('')}
    <section class="slide econ"><div class="panel scroll">
      <p class="eyebrow">Back together · ${item.name}</p>
      <h2 class="e-title">${item.economics.title}</h2>
      <div class="bars">
        ${item.economics.bars.map(([label, v, kind]) => `
          <div class="bar ${kind}">
            <p class="b-label">${label}</p>
            <div class="b-track"><span class="b-fill" style="--w:${(v / max * 100).toFixed(1)}%"></span><span class="b-val">${money(v)}</span></div>
          </div>`).join('')}
      </div>
      <p class="e-body">${md(item.economics.body)}</p>
    </div></section>`;
  wireLinks(view);

  stage.zoom = 1;
  stage.visible = 1;
  stage.explode = 0; stage.jump();
  await stage.show(item.model, item.view);
  const show = slides(view);
  const count = $('.gc-n', view);
  let countRaf = 0;
  const countTo = (target) => {
    cancelAnimationFrame(countRaf);
    const t0 = performance.now();
    const tick = (now) => {
      const k = clamp((now - t0) / 900);
      count.textContent = Math.round(target * (1 - Math.pow(1 - k, 3)));
      if (k < 1) countRaf = requestAnimationFrame(tick);
    };
    countRaf = requestAnimationFrame(tick);
  };
  const lastStep = n + 2;
  setDeck(n + 3, (i, dir, first) => {
    show(i);
    if (mobile()) frameAbove(view.querySelectorAll('.slide')[i], i === 0 || i === lastStep ? 0.42 : 0.5);
    else { stage.offset = [0.2, 0]; stage.zoom = 1; }
    if (i === 0) { stage.explode = 0; stage.select([]); }
    else if (i === 1) { stage.explode = 1; stage.select([]); countTo(total); if (!first && dir > 0) audio.play('apart'); }
    else if (i < lastStep) { stage.explode = 1; stage.select(item.stations[i - 2].parts); }
    else { stage.explode = 0; stage.select([]); }
    view.querySelector('.econ').classList.toggle('shown', i === lastStep);
  }, { after: { label: `Next: ${next.name}`, go: () => { audio.play('click'); go('/' + next.slug); } } });
}

// On a phone the text sits in a card along the bottom, so the object is framed in the
// space between the header and the top of that card, however tall the card is.
function frameAbove(slide, fill) {
  const H = innerHeight, head = 52;
  const p = slide?.querySelector('.panel');
  const top = p ? slide.getBoundingClientRect().top + p.offsetTop : H * 0.6;
  const band = Math.max(H * 0.22, top - head);
  stage.offset = [0, 0.5 - (head + band / 2) / H];
  stage.zoom = Math.min(2.4, Math.max(0.9, (H * fill) / band));
}

// ------------------------------------------------------------------ turntables
// Sprites turn only while their link is hovered, focused or just clicked, and
// ease in and out of the spin instead of snapping.
const SPR = { n: 144, cols: 12, period: 5.5 };
const sprState = new WeakMap();
let sprLast = performance.now();
function sprTick(now) {
  const dt = Math.min(0.05, (now - sprLast) / 1000);
  sprLast = now;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.spr').forEach((el) => {
    let st = sprState.get(el);
    if (!st) { st = { p: 0, v: 0, f: -1 }; sprState.set(el, st); }
    const a = el.closest('a');
    const on = !still && a && (a.matches(':hover') || a.matches(':focus-visible') || a.classList.contains('pop'));
    st.v += ((on ? 1 / SPR.period : 0) - st.v) * Math.min(1, dt * 3.5);
    st.p = (st.p + st.v * dt) % 1;
    const f = Math.floor(st.p * SPR.n) % SPR.n;
    if (f !== st.f) {
      st.f = f;
      const c = f % SPR.cols, r = Math.floor(f / SPR.cols), last = SPR.cols - 1;
      el.style.backgroundPosition = `${(c / last) * 100}% ${(r / last) * 100}%`;
    }
  });
  requestAnimationFrame(sprTick);
}
requestAnimationFrame(sprTick);

// ------------------------------------------------------------------ start
buildDock();
render(routeOf()).then(() => document.body.classList.add('ready'));
