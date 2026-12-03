/**
 * VTR Portfolio — Interactive Behaviors
 */
(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Hero Split-Letter Reveal */
  function initHeroLetters() {
    $$('.k').forEach((el) => {
      const text = el.textContent;
      el.setAttribute('aria-label', text);
      el.innerHTML = [...text]
        .map((char, i) => `<span aria-hidden="true" style="--i:${i}">${char === ' ' ? '&nbsp;' : char}</span>`)
        .join('');
    });
  }

  /* 2. Marquee Population */
  function initMarquee() {
    const mq = $('#mq');
    if (!mq) return;
    const items = ['Dream Big', 'Build Bigger', 'Artificial Intelligence', 'Software Developer', 'Student Entrepreneur'];
    mq.innerHTML = items.map((t) => `<span>${t}</span><em>✺</em>`).join('').repeat(4);
  }

  /* 3. Preloader */
  function initPreloader() {
    const loader = $('#ld');
    const counter = $('#cn');
    if (!loader || !counter) return;

    const finish = () => {
      loader.classList.add('x');
      document.body.classList.add('go');
    };

    if (prefersReducedMotion) {
      counter.textContent = '100';
      finish();
      return;
    }

    let n = 0;
    const timer = setInterval(() => {
      n = Math.min(100, n + Math.ceil(Math.random() * 7));
      counter.textContent = String(n).padStart(3, '0');
      if (n >= 100) {
        clearInterval(timer);
        setTimeout(finish, 300);
      }
    }, 45);
  }

  /* 4. Intersection Observer Reveals */
  function initRevealObserver() {
    const targets = $$('.rv');
    if (!targets.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('v'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('v');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    targets.forEach((el) => observer.observe(el));
  }

  /* 5. Custom Cursor */
  function initCursor() {
    const cursor = $('#cu');
    if (!cursor) return;

    window.addEventListener('pointermove', (e) => {
      cursor.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
    });

    $$('a,button,.row,.sk b,input,textarea,.gp').forEach((el) => {
      el.addEventListener('pointerenter', () => cursor.classList.add('big'));
      el.addEventListener('pointerleave', () => cursor.classList.remove('big'));
    });
  }

  /* 6. Hero Portrait Spotlight & Parallax */
  function initSpotlight() {
    const frame = $('#ph');
    if (!frame) return;
    const imgs = $$('img', frame);

    frame.addEventListener('pointermove', (e) => {
      const rect = frame.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      frame.style.setProperty('--x', `${x * 100}%`);
      frame.style.setProperty('--y', `${y * 100}%`);
      imgs.forEach((img) => {
        img.style.transform = `translate(${(0.5 - x) * 22}px,${(0.5 - y) * 22}px)`;
      });
    });
  }

  /* 7. Selected Work Accordions & Floating Preview */
  function initProjectRows() {
    const preview = $('#pv');

    $$('.row').forEach((row) => {
      const toggle = () => {
        const isOpen = row.classList.toggle('o');
        row.setAttribute('aria-expanded', String(isOpen));
        if (preview && isOpen) preview.style.opacity = 0;
      };

      row.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        toggle();
      });
      row.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggle();
        }
      });

      if (preview) {
        const thumb = $('.im img', row);
        if (thumb) {
          row.addEventListener('pointerenter', () => {
            if (row.classList.contains('o')) return;
            preview.src = thumb.src;
            preview.style.opacity = 1;
          });
          row.addEventListener('pointerleave', () => {
            preview.style.opacity = 0;
          });
          row.addEventListener('pointermove', (e) => {
            if (row.classList.contains('o')) return;
            preview.style.transform = `translate(${e.clientX + 36}px,${e.clientY - 120}px) rotate(-4deg)`;
          });
        }
      }
    });
  }

  /* 8. Day / Night Gallery */
  function initGallery() {
    const panels = $$('.gp');
    panels.forEach((panel) => {
      const activate = () => panels.forEach((p) => p.classList.toggle('a', p === panel));
      panel.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'mouse') activate();
      });
      panel.addEventListener('click', activate);
      panel.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activate();
        }
      });
    });
  }

  /* 9. Scroll-Driven Word Highlight, Timeline, Navbar & Progress Bar */
  function initScrollEffects() {
    const sc = $('#sc');
    const tl = $('#tl');
    const nv = $('#nv');
    const pg = $('#pg');

    let words = [];
    if (sc) {
      sc.innerHTML = sc.textContent
        .split(' ')
        .map((w) => `<span>${w}</span>`)
        .join(' ');
      words = $$('span', sc);
    }

    let lastY = 0;

    const onScroll = () => {
      const h = window.innerHeight;

      if (sc && words.length) {
        const r = sc.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (h * 0.85 - r.top) / (r.height + h * 0.3)));
        words.forEach((w, i) => w.classList.toggle('on', i / words.length < p));
      }

      if (tl) {
        const t = tl.getBoundingClientRect();
        const pct = t.height > 0 ? Math.min(100, Math.max(0, ((h * 0.7 - t.top) / t.height) * 100)) : 0;
        tl.style.setProperty('--p', `${pct}%`);
      }

      if (nv) {
        nv.classList.toggle('h', window.scrollY > lastY && window.scrollY > 300);
        lastY = window.scrollY;
      }

      if (pg) {
        const maxScroll = document.documentElement.scrollHeight - h;
        const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
        pg.style.transform = `scaleX(${progress})`;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* 10. Ambient Particle Canvas */
  function initParticles() {
    const canvas = $('#cv');
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    let W = 0;
    let H = 0;

    const resize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const count = window.innerWidth < 700 ? 22 : 48;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.6 + 0.4,
      v: Math.random() * 0.25 + 0.05,
      o: Math.random() * 6,
      c: Math.random() < 0.18 ? '255,79,46' : '184,242,58',
    }));

    const frame = (t) => {
      if (!document.hidden) {
        ctx.clearRect(0, 0, W, H);
        particles.forEach((p) => {
          p.y -= p.v;
          p.x += Math.sin(t / 2000 + p.o) * 0.25;
          if (p.y < -5) {
            p.y = H + 5;
            p.x = Math.random() * W;
          }
          ctx.fillStyle = `rgba(${p.c},${0.15 + 0.35 * Math.abs(Math.sin(t / 900 + p.o))})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        });
      }
      requestAnimationFrame(frame);
    };

    requestAnimationFrame(frame);
  }

  /* 11. Contact Form (Mailto) */
  function initContactForm() {
    const form = $('#fm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#n').value.trim();
      const email = $('#e').value.trim();
      const message = $('#m').value.trim();
      window.location.href = `mailto:baddamvishwa2008@gmail.com?subject=${encodeURIComponent(
        `Hello from ${name}`
      )}&body=${encodeURIComponent(`${message}\n\n— ${name} (${email})`)}`;
    });
  }

  /* Boot */
  initHeroLetters();
  initMarquee();
  initPreloader();
  initRevealObserver();
  initCursor();
  initSpotlight();
  initProjectRows();
  initGallery();
  initScrollEffects();
  initParticles();
  initContactForm();
})();

