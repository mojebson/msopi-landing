// MSOPI Landing Page — Motion helpers (scroll reveals, ticker, seat counter, progress bar)
(function() {
  'use strict';

  // --- Scroll reveal via IntersectionObserver
  function initReveals() {
    // Hero is always in on first paint (it's above the fold)
    const hero = document.querySelector('.hero');
    if (hero) hero.classList.add('in');

    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal,.reveal--up,.reveal--left,.reveal--right,.reveal--scale,.reveal-stagger,.voice,.photo,.feature-quote,.hero,.host,.day')
        .forEach(el => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01, rootMargin: '0px 0px -40px 0px' });

    const selector = '.reveal, .reveal--up, .reveal--left, .reveal--right, .reveal--scale, .reveal-stagger, .voice, .photo, .feature-quote, .hero, .host, .day';
    document.querySelectorAll(selector).forEach(el => {
      // If it's already in the viewport at init time, mark it immediately
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      if (r.top < vh && r.bottom > 0) {
        el.classList.add('in');
      } else {
        io.observe(el);
      }
    });
  }

  // --- Reading progress bar
  function initProgressBar() {
    let bar = document.querySelector('.progress-bar');
    if (!bar) {
      bar = document.createElement('div');
      bar.className = 'progress-bar';
      document.body.appendChild(bar);
    }
    const update = () => {
      const h = document.documentElement;
      const scrolled = h.scrollTop;
      const total = h.scrollHeight - h.clientHeight;
      const pct = total > 0 ? Math.min(100, (scrolled / total) * 100) : 0;
      bar.style.width = pct + '%';
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  // --- Live seats-left counter (slowly ticks down to create urgency)
  function initSeatCounter() {
    const nodes = document.querySelectorAll('[data-seats]');
    if (!nodes.length) return;
    let seats = 37;
    const apply = (flash = false) => {
      nodes.forEach(n => {
        n.textContent = seats;
        if (flash) {
          n.classList.remove('flash');
          // reflow to restart animation
          void n.offsetWidth;
          n.classList.add('flash');
        }
      });
    };
    apply(false);
    // Tick down every 45–90s by 1, stop at 12
    const tick = () => {
      if (seats > 12) {
        seats -= 1;
        apply(true);
      }
      setTimeout(tick, 45000 + Math.random() * 45000);
    };
    setTimeout(tick, 18000 + Math.random() * 12000);
  }

  // --- "Just reserved" ticker
  function initTicker() {
    const entries = [
      { who: 'Hannah', where: 'Cardiff', init: 'HB' },
      { who: 'Tom & Rachel', where: 'Manchester', init: 'TK' },
      { who: 'Priya', where: 'London', init: 'PR' },
      { who: 'Graham', where: 'Bristol', init: 'GL' },
      { who: 'Sarah', where: 'Nottingham', init: 'SH' },
      { who: 'David', where: 'Leeds', init: 'DP' },
      { who: 'Aisha', where: 'Birmingham', init: 'AT' },
      { who: 'Margaret', where: 'Sheffield', init: 'MW' },
      { who: 'Brian', where: 'Newcastle', init: 'BM' },
      { who: 'Chris', where: 'Glasgow', init: 'CD' },
      { who: 'Elena', where: 'Edinburgh', init: 'ES' },
      { who: 'Michael', where: 'Peterborough', init: 'MO' },
    ];

    const node = document.createElement('div');
    node.className = 'ticker';
    node.innerHTML = `
      <div class="ticker__avatar"></div>
      <div>
        <div class="ticker__who"></div>
        <div class="ticker__sub">Just reserved a free seat</div>
      </div>
    `;
    document.body.appendChild(node);

    let i = Math.floor(Math.random() * entries.length);
    const show = () => {
      const e = entries[i % entries.length];
      node.querySelector('.ticker__avatar').textContent = e.init;
      node.querySelector('.ticker__who').innerHTML = `<b>${e.who}</b> from ${e.where}`;
      node.classList.add('in');
      setTimeout(() => {
        node.classList.remove('in');
      }, 4800);
      i += 1 + Math.floor(Math.random() * 2);
    };

    setTimeout(() => {
      show();
      setInterval(show, 11000 + Math.random() * 4000);
    }, 6500);
  }

  // --- Hero line wrappers (split headline into animatable lines)
  function wrapHeroLines() {
    const title = document.querySelector('.hero__title');
    if (!title || title.dataset.wrapped === '1') return;
    title.dataset.wrapped = '1';
    // Each direct child (or text node separated by <br>) becomes a .line > span
    const children = Array.from(title.childNodes);
    const lines = [[]];
    children.forEach(n => {
      if (n.nodeName === 'BR') {
        lines.push([]);
      } else {
        lines[lines.length - 1].push(n);
      }
    });
    title.innerHTML = '';
    lines.forEach(parts => {
      if (!parts.length) return;
      const line = document.createElement('span');
      line.className = 'line';
      const inner = document.createElement('span');
      parts.forEach(p => inner.appendChild(p));
      line.appendChild(inner);
      title.appendChild(line);
    });
  }

  // Run after React has mounted
  function init() {
    if (window.__motionInited) return;
    window.__motionInited = true;
    try { wrapHeroLines(); } catch(e) { console.error('[motion] wrapHeroLines', e); }
    try { initReveals(); } catch(e) { console.error('[motion] initReveals', e); }
    try { initProgressBar(); } catch(e) { console.error('[motion] initProgressBar', e); }
    try { initSeatCounter(); } catch(e) { console.error('[motion] initSeatCounter', e); }
    try { initTicker(); } catch(e) { console.error('[motion] initTicker', e); }
  }

  // Wait until the hero exists (React has rendered), then init.
  function waitAndInit(tries = 0) {
    try {
      if (document.querySelector('.hero')) {
        init();
        return;
      }
    } catch (e) { console.error('[motion] init failed', e); }
    if (tries > 80) { try { init(); } catch(e) { console.error('[motion]', e); } return; }
    setTimeout(() => waitAndInit(tries + 1), 100);
  }

  // Expose so App can re-run on headline change
  window.__motion = {
    init,
    rewrapHero: () => {
      const t = document.querySelector('.hero__title');
      if (t) { t.dataset.wrapped = ''; wrapHeroLines(); }
      // Re-add 'in' class after short delay for animation
      const hero = document.querySelector('.hero');
      if (hero) {
        hero.classList.remove('in');
        requestAnimationFrame(() => requestAnimationFrame(() => hero.classList.add('in')));
      }
    },
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => waitAndInit());
  } else {
    waitAndInit();
  }
})();
