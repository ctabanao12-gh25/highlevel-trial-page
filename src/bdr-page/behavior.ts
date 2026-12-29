// @ts-nocheck
// Behavior for every campaign section. Each block is independent and does nothing
// when its section is not on the page.
export function startPage(): () => void {
  document.documentElement.classList.add('js');
  // Everything started here stops when the page is removed.
  const ending = new AbortController(), { signal } = ending;
  const listen = (el, type, fn, opts = {}) => el.addEventListener(type, fn, { ...opts, signal });
  const setTimeout = (fn, ms) => window.setTimeout(() => { if (!signal.aborted) fn(); }, ms);
  const setInterval = (fn, ms) => { const id = window.setInterval(fn, ms); signal.addEventListener('abort', () => window.clearInterval(id)); return id; };
  const stopping = Base => class extends Base { constructor(...args) { super(...args); signal.addEventListener('abort', () => this.disconnect()); } };
  const IntersectionObserver = stopping(window.IntersectionObserver), ResizeObserver = stopping(window.ResizeObserver);

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const wide = matchMedia('(min-width: 900px)');

  // Run once, the first time enough of an element is on screen.
  const onceSeen = (el, threshold, fn) => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); fn(); } }, { threshold });
    io.observe(el);
  };

  // ---- The visitor's name travels through every window on the page ----
  const keep = sel => new Map($$(sel).map(el => [el, el.textContent]));
  const initials = keep('[data-initials]'), communities = keep('[data-community]'), creators = keep('[data-creator]'), firsts = keep('[data-creator-first]');
  const showName = raw => {
    const name = raw.trim();
    const put = (map, value) => map.forEach((example, el) => { el.textContent = name ? value : example; });
    put(communities, `${name}’s community`);
    put(creators, name); put(firsts, name);
    put(initials, name ? [...name][0].toUpperCase() : '');
  };
  const store = { get: () => { try { return sessionStorage.getItem('first_name') || ''; } catch { return ''; } }, set: v => { try { sessionStorage.setItem('first_name', v); } catch {} } };

  // ---- Registration form ----
  const form = $('[data-lead-form]');
  if (!form) showName(store.get());

  // Navigation and closing buttons return to the form with the cursor in place.
  $$('[data-to-form]').forEach(a => listen(a, 'click', e => {
    if (!form) return;
    e.preventDefault();
    const first = form.elements.first_name;
    first.focus({ preventScroll: true });
    form.scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth', block: innerHeight > 620 ? 'center' : 'start' });
  }));

  // Preview builds only: say what a button is waiting for.
  const toast = $('[data-toast]');
  let toastTimer;
  $$('[data-missing]').forEach(a => listen(a, 'click', e => {
    e.preventDefault();
    if (!toast) return;
    toast.textContent = `Preview only: the ${a.dataset.missing} hasn’t been supplied yet.`;
    toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-on'), 3200);
  }));

  // ---- Navigation: glass once the page moves, dark or light to suit what is behind it ----
  const nav = $('[data-nav]');
  if (nav) {
    const dark = $$('[data-dark]'), sections = $$('[data-section]'), links = $$('#nav-links a'), menu = $('[data-nav-menu]');
    let queued = false;
    const read = () => {
      queued = false;
      const y = 40, inside = el => { const b = el.getBoundingClientRect(); return b.top <= y && b.bottom > y; };
      nav.classList.toggle('is-bar', scrollY > 24);
      // The pale end of each gradient needs dark text, so count only its deep part.
      nav.classList.toggle('on-page', !dark.some(el => { const b = el.getBoundingClientRect(); return el.matches('[data-closing]') ? b.top + b.height * .6 <= y && b.bottom > y : b.top <= y && b.top + b.height * (el.matches('[data-hero]') ? .74 : 1) > y; }));
      const here = sections.filter(el => el.getBoundingClientRect().top < innerHeight * .4).pop();
      const now = here && here.getBoundingClientRect().bottom > innerHeight * .25 ? here.id : '';
      links.forEach(a => a.getAttribute('href') === `#${now}` ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    };
    const ask = () => { if (!queued) { queued = true; requestAnimationFrame(read); } };
    listen(window, 'scroll', ask, { passive: true });
    listen(window, 'resize', ask);
    read();
    const open = on => { nav.classList.toggle('is-menu', on); menu.setAttribute('aria-expanded', on); };
    listen(menu, 'click', () => open(menu.getAttribute('aria-expanded') !== 'true'));
    listen(nav, 'click', e => { if (e.target.closest('a')) open(false); });
    listen(document, 'click', e => { if (!nav.contains(e.target)) open(false); });
    listen(nav, 'keydown', e => { if (e.key === 'Escape' && nav.classList.contains('is-menu')) { open(false); menu.focus(); } });
  }

  // ---- Hero: a new member arrives, then someone takes a look around ----
  // Each stop is [what to press, what happens, how long to look]. Stops hidden at this width are skipped.
  const tour = $('[data-tour]');
  if (tour) {
    const stage = $('[data-hero-app]', tour), app = $('.u-app', stage), fresh = $('[data-new]', stage), pointer = $('[data-pointer]', stage), pause = $('[data-pause]', tour);
    let stopped = false, away = true;
    const view = v => { app.dataset.view = v; $$('[data-tab]', app).forEach(t => t.classList.toggle('on', t.dataset.tab === (v === 'course' ? 'Learning' : 'Discussion'))); };
    const stops = [
      ['[data-new] [data-like]', el => el.classList.add('is-liked'), 1300],
      ['[data-chan="wins"]', () => view('wins'), 2000],
      ['[data-tab="Learning"]', () => view('course'), 1100],
      ['[data-lesson="1"]', () => app.classList.add('is-playing'), 3600],
      ['[data-tab="Discussion"]', () => { view('feed'); app.classList.remove('is-playing'); $$('.is-liked', app).forEach(el => el.classList.remove('is-liked')); }, 2400],
    ];
    // Waiting time only counts while the window is on screen and nobody has paused it.
    const rest = ms => new Promise(done => { let last = performance.now(); const tick = () => { const now = performance.now(); if (!stopped && !away) ms -= now - last; last = now; ms > 0 ? setTimeout(tick, 40) : done(); }; tick(); });
    const go = (x, y, ms) => { pointer.style.setProperty('--go', `${ms}ms`); pointer.style.setProperty('--x', `${x}px`); pointer.style.setProperty('--y', `${y}px`); };
    const run = async () => {
      let at = { x: stage.clientWidth * .62, y: Math.min(stage.clientHeight * .8, 420) };
      go(at.x, at.y, 0);
      await rest(2600);
      pointer.classList.add('is-on');
      for (;;) for (const [target, act, look] of stops) {
        const el = $$(target, app).find(e => e.offsetWidth);
        if (!el) continue;
        const b = el.getBoundingClientRect(), s = stage.getBoundingClientRect();
        const to = { x: b.left - s.left + Math.min(b.width * .74, 78), y: b.top - s.top + b.height * .58 };
        const ms = Math.round(Math.min(1250, 560 + Math.hypot(to.x - at.x, to.y - at.y) * .9));
        go(to.x, to.y, ms); at = to;
        await rest(ms - 120); el.classList.add('is-hover');
        await rest(360); pointer.classList.add('is-down');
        await rest(130); act(el);
        await rest(160); pointer.classList.remove('is-down');
        await rest(260); el.classList.remove('is-hover');
        await rest(look);
      }
    };
    if (calm.matches) pause.hidden = true;
    else {
      [stage, fresh].forEach(el => el.classList.add('is-waiting'));
      onceSeen(stage, .12, () => { setTimeout(() => [stage, fresh].forEach(el => el.classList.remove('is-waiting')), 1300); run(); });
      new IntersectionObserver(([e]) => { away = !e.isIntersecting; }, { threshold: .1 }).observe(stage);
      listen(pause, 'click', () => { stopped = !stopped; pause.setAttribute('aria-pressed', stopped); });
    }
  }

  // ---- Bridge: the people who commented become the people who joined ----
  const bridge = $('[data-bridge]');
  if (bridge) {
    const movers = $$('[data-to]', bridge);
    const spot = el => { let x = 0, y = 0; for (let n = el; n && n !== bridge; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; } return { x: x + el.offsetWidth / 2, y: y + el.offsetHeight / 2 }; };
    const place = () => movers.forEach(m => {
      const from = spot($(`[data-from="${m.dataset.to}"]`, bridge)), to = spot(m);
      m.style.setProperty('--fx', `${from.x - to.x}px`); m.style.setProperty('--fy', `${from.y - to.y}px`);
    });
    place();
    new ResizeObserver(place).observe(bridge);
    document.fonts?.ready.then(place);
    const set = s => { bridge.dataset.state = s; };
    if (!calm.matches) {
      set('empty');
      onceSeen($('.p-home', bridge), .45, () => setTimeout(() => set('filled'), 500));
    }
  }

  // ---- Reels: lists that play themselves, one item after another ----
  // The progress bar is the clock. When it fills, the next item starts. Anyone can pick an item or pause.
  const pace = { steps: [7.8, 5.2, 5.6] };
  $$('[data-reel]').forEach(root => {
    const items = $$('[data-item]', root), scenes = $$('[data-scene]', root), pause = $('[data-pause]', root);
    const stacked = () => root.dataset.reel === 'list' && !wide.matches;
    const times = pace[root.dataset.reel];
    items.forEach((li, i) => li.style.setProperty('--dur', `${times ? times[i] : 6.6}s`));
    let now = 0;
    const state = (li, on) => {
      const b = $('button', li);
      li.classList.toggle('is-on', on);
      b.setAttribute(b.hasAttribute('aria-expanded') ? 'aria-expanded' : 'aria-pressed', on);
    };
    const show = i => {
      now = i;
      [...items, ...scenes].forEach(el => el.classList.remove('is-on'));
      void root.offsetWidth; // lets the same item play again from its start
      items.forEach((li, n) => { state(li, n === i); li.classList.toggle('is-done', root.dataset.reel === 'steps' && n < i); });
      scenes.forEach((s, n) => s.classList.toggle('is-on', n === i));
      root.dispatchEvent(new CustomEvent('reel', { detail: i }));
    };
    items.forEach((li, i) => {
      listen(li.matches('.steps li') ? li : $('button', li), 'click', () => {
        if (stacked()) return state(li, !li.classList.contains('is-on'));
        root.classList.toggle('is-picked', root.classList.contains('is-stopped'));
        show(i);
      });
    });
    listen(root, 'animationend', e => { if (e.target.closest('.bar') && !stacked()) show((now + 1) % items.length); });
    listen(pause, 'click', () => {
      const stop = !root.classList.contains('is-stopped');
      root.classList.toggle('is-stopped', stop);
      pause.setAttribute('aria-pressed', stop);
      if (!stop && root.classList.contains('is-picked')) { root.classList.remove('is-picked'); show(now); }
    });
    listen(wide, 'change', () => { if (root.dataset.reel === 'list' && wide.matches) show(now); });
    if (calm.matches) { pause.hidden = true; return; }
    new IntersectionObserver(([e]) => {
      root.classList.toggle('is-away', !e.isIntersecting);
      if (e.isIntersecting && !root.classList.contains('is-running')) {
        root.classList.add('is-running');
        if (!stacked()) show(0);
      }
    }, { rootMargin: '-25% 0px -25% 0px' }).observe(root);
  });

  // ---- How it works, step 1: sign up, then click through the lessons ----
  // Reads its time from the step's own progress bar, so pausing or replaying the step does the same here.
  const player = $('[data-player]');
  if (player && !calm.matches) {
    const root = player.closest('[data-reel]'), scene = player.closest('[data-scene]'), pointer = $('[data-pointer]', scene), bar = $('.steps .bar b', root);
    const rows = $$('.jy-list li', player), title = $('[data-title]', player);
    const pick = (n, play) => {
      rows.forEach((li, i) => li.classList.toggle('on', i === n));
      title.textContent = rows[n].textContent; player.dataset.tone = n % 4;
      player.classList.remove('is-playing'); void player.offsetWidth; player.classList.toggle('is-playing', play);
    };
    const move = (el, ms) => {
      const b = el.getBoundingClientRect(), s = scene.getBoundingClientRect();
      pointer.style.setProperty('--go', `${ms}ms`);
      pointer.style.setProperty('--x', `${b.left - s.left + b.width * .62}px`); pointer.style.setProperty('--y', `${b.top - s.top + b.height * .6}px`);
    };
    const clicks = [[1500, $('.jy-form .u-btn', scene)], ...rows.slice(0, 5).map((li, i) => [2600 + i * 1000, li, i])];
    const script = clicks.flatMap(([t, el, n], i) => [
      [t - 620, () => { if (i === 0) { move(el, 0); } pointer.classList.add('is-on'); if (el.offsetWidth) move(el, 560); }],
      [t - 60, () => el.classList.add('is-hover')],
      [t, () => { if (!el.offsetWidth) return; pointer.classList.add('is-down'); if (n !== undefined) pick(n, true); }],
      [t + 170, () => { pointer.classList.remove('is-down'); el.classList.remove('is-hover'); }],
    ]);
    let next = 0, seen = 0;
    const reset = () => { next = 0; pick(0, false); pointer.classList.remove('is-on', 'is-down'); rows.forEach(li => li.classList.remove('is-hover')); };
    listen(root, 'reel', e => { if (e.detail === 0) { reset(); seen = 0; } });
    setInterval(() => {
      if (!scene.classList.contains('is-on') || root.matches('.is-away, .is-stopped')) return;
      const t = bar.getAnimations()[0]?.currentTime;
      if (t == null) return;
      if (t < seen) reset();
      seen = t;
      while (next < script.length && script[next][0] <= t) script[next++][1]();
    }, 40);
  }

  // ---- Cards: each plays once when it arrives, and again when pointed at ----
  $$('[data-card]').forEach(card => {
    let last = 0;
    const play = () => { last = Date.now(); card.classList.remove('is-on'); void card.offsetWidth; card.classList.add('is-on'); };
    if (calm.matches) { card.classList.add('is-on'); return; }
    onceSeen(card, .4, play);
    if (card.matches('[data-once]')) return;
    listen(card, 'pointerenter', e => { if (e.pointerType === 'mouse' && last && Date.now() - last > 5500) play(); });
  });

  return () => ending.abort();
}
