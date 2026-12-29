// @ts-nocheck
// Behavior only the BDR page needs. Loads after campaign.js, which runs the navigation, the steps and the cards.
export function startRep(): () => void {
  // Everything started here stops when the page is removed.
  const ending = new AbortController(), { signal } = ending;
  const listen = (el, type, fn, opts = {}) => el.addEventListener(type, fn, { ...opts, signal });
  const setTimeout = (fn, ms) => window.setTimeout(() => { if (!signal.aborted) fn(); }, ms);
  const setInterval = (fn, ms) => { const id = window.setInterval(fn, ms); signal.addEventListener('abort', () => window.clearInterval(id)); return id; };
  const stopping = Base => class extends Base { constructor(...args) { super(...args); signal.addEventListener('abort', () => this.disconnect()); } };
  const IntersectionObserver = stopping(window.IntersectionObserver), ResizeObserver = stopping(window.ResizeObserver);

  const run = () => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  // ---- The rep's name, from ?utm_rep=Name or ?rep=Name ----
  const query = new URLSearchParams(location.search);
  const full = (query.get('utm_rep') || query.get('rep') || '')
    .replace(/[^\p{L}' -]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 24).trim()
    .split(' ').filter(Boolean).map(w => w[0].toUpperCase() + w.slice(1));
  if (full.length) {
    const [first] = full;
    document.documentElement.classList.add('has-rep');
    $$('[data-rep]').forEach(el => { el.textContent = first; });
    const hero = $('[data-photos]'), photos = JSON.parse(hero?.dataset.photos || '{}'), key = first.toLowerCase();
    if (Object.hasOwn(photos, key)) $$('[data-rep-photo]').forEach(el => el.replaceChildren(Object.assign(new Image(), { src: hero.dataset.up + photos[key], alt: '' })));
    const title = $('[data-title-rep]')?.dataset.titleRep;
    if (title) document.title = title.replace('{rep}', first);
  }

  // The plan links carry the visitor's tracking parameters along.
  const plans = $('[data-plans]')?.dataset.plans;
  if (plans && location.search && !plans.startsWith('#'))
    $$('a.btn').filter(a => a.getAttribute('href') === plans).forEach(a => { a.href = plans + (plans.includes('?') ? '&' : '?') + location.search.slice(1); });

  // ---- Set up: each dot fills when its step is reached, and the line fills on the way to the next ----
  const path = $('[data-path]');
  if (path && !calm.matches) { // with reduced motion they are simply full
    const legs = $$('[data-leg]', path);
    let queued = false;
    const read = () => {
      queued = false;
      const mark = innerHeight * .6, tops = legs.map(l => l.getBoundingClientRect().top + 20);
      legs.forEach((l, i) => {
        l.classList.toggle('is-reached', tops[i] <= mark);
        const end = i + 1 < legs.length ? tops[i + 1] : l.getBoundingClientRect().bottom;
        l.style.setProperty('--fill', Math.max(0, Math.min(1, (mark - tops[i]) / (end - tops[i]))).toFixed(3));
      });
    };
    const ask = () => { if (!queued) { queued = true; requestAnimationFrame(read); } };
    listen(window, 'scroll', ask, { passive: true });
    listen(window, 'resize', ask);
    path.classList.add('is-tracking');
    read();
  }

  // ---- Hero: two people build one workflow ----
  const stage = $('[data-builder]');
  if (!stage) return;
  const pause = $('[data-pause]', stage.parentElement);
  if (calm.matches) { pause.hidden = true; return; } // the finished workflow is already on the page

  let stopped = false, away = true;
  new IntersectionObserver(([e]) => { away = !e.isIntersecting; }, { threshold: .15 }).observe(stage);
  listen(pause, 'click', () => { stopped = !stopped; pause.setAttribute('aria-pressed', stopped); });
  // Waiting time only counts while the window is on screen and nobody has paused it.
  const rest = ms => new Promise(done => { let last = performance.now(); const tick = () => { const now = performance.now(); if (!stopped && !away) ms -= now - last; last = now; ms > 0 ? setTimeout(tick, 40) : done(); }; tick(); });

  const app = $('.wf', stage), publish = $('[data-publish]', stage);
  const cursors = Object.fromEntries($$('[data-cursor]', stage).map(el => [el.dataset.cursor, { el, ghost: $('[data-ghost]', el), x: 0, y: 0 }]));
  const place = (c, x, y, ms) => { c.x = x; c.y = y; for (const [k, v] of [['--go', `${ms}ms`], ['--x', `${x}px`], ['--y', `${y}px`]]) c.el.style.setProperty(k, v); };
  // Move to a point inside an element and say how long it takes. Hidden elements are skipped.
  const move = (c, el, fx, fy) => {
    if (!el.offsetWidth) return 0;
    const b = el.getBoundingClientRect(), s = app.getBoundingClientRect();
    const x = b.left - s.left + b.width * fx, y = b.top - s.top + b.height * fy;
    const ms = Math.round(Math.min(1150, 480 + Math.hypot(x - c.x, y - c.y) * .9));
    place(c, x, y, ms);
    return ms;
  };
  const press = async (c, act) => { c.el.classList.add('is-down'); await rest(130); act(); await rest(150); c.el.classList.remove('is-down'); };
  const parts = key => $$(`[data-node="${key}"], [data-line="${key}"]`, stage);

  const steps = [['rep', 'sms'], ['you', 'email'], ['rep', 'wait'], ['you', 'opp']];
  const clear = () => { stage.classList.remove('is-live'); steps.forEach(([, key]) => parts(key).forEach(el => el.classList.remove('is-in'))); };

  const add = async ([id, key], next) => {
    const c = cursors[id], item = $(`[data-pick="${key}"]`, stage), slot = $(`[data-slot="${key}"]`, stage);
    const ms = move(c, item, .62, .6);
    if (ms) {
      await rest(ms); item.classList.add('is-hover'); await rest(160);
      await press(c, () => { c.ghost.innerHTML = item.innerHTML; c.el.classList.add('is-carrying'); });
      item.classList.remove('is-hover');
    }
    slot.classList.add('is-target');
    const trip = move(c, slot, .5, .55);
    // the other person is already on their way to the next action
    if (next && next[0] !== id) setTimeout(() => move(cursors[next[0]], $(`[data-pick="${next[1]}"]`, stage), .7, .6), 260);
    await rest(trip + 60);
    await press(c, () => { c.el.classList.remove('is-carrying'); slot.classList.remove('is-target'); parts(key).forEach(el => el.classList.add('is-in')); });
    await rest(380);
  };

  (async () => {
    clear();
    const canvas = $('.wf-canvas', stage);
    const home = () => { place(cursors.rep, canvas.offsetLeft + app.clientWidth * .2, 330, 0); place(cursors.you, canvas.offsetLeft + app.clientWidth * .46, 400, 0); };
    home();
    await rest(700);
    Object.values(cursors).forEach(c => c.el.classList.add('is-on'));
    await rest(500);
    for (;;) {
      for (const [i, step] of steps.entries()) await add(step, steps[i + 1]);
      move(cursors.rep, $('[data-slot="sms"]', stage), .3, 1.5);
      await rest(move(cursors.you, publish, .5, .6) + 160);
      await press(cursors.you, () => stage.classList.add('is-live'));
      await rest(500);
      move(cursors.you, $('[data-slot="email"]', stage), .8, 1.5);
      await rest(5200);
      clear();
      await rest(900);
    }
  })();
  };
  run();

  return () => ending.abort();
}
