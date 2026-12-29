/* ==========================================================================
   PW IOI Tech Club — Interactive Motion Engine
   Smooth Parallax · Rising Hill Reveal · Floating Embers Canvas · Ring Cursor
   Bento Spotlight Switcher · Scroll-Spy Chapters · Ambient Sound Synth
   ========================================================================== */

(function () {
  'use strict';

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;

  /* ------------------------------------------------------------------------
     1. Data Store (Arena Showcase + Tracks + Lab Reel)
     ------------------------------------------------------------------------ */
  const ARENA_ITEMS = [
    {
      index: '01 / 03',
      tag: '01 · BUILD LAB',
      title: 'THE NIGHT COURT',
      desc: 'Where prototypes evolve from midnight sketches into deployed campus platforms, AI tooling, and live systems.',
      img: 'assets/bento_arena.jpg',
      eyebrow: 'ARENA 01 · BUILD LAB',
      stats: ['24+ SHIPPED APPS', 'WEEKLY CRITIQUES', 'ROOM 304 LAB'],
      track: 'Full-Stack & Systems',
      points: [
        'Student-maintained campus utilities used by 1,000+ PW IOI learners.',
        'Weekly architecture reviews with senior leads and visiting engineers.',
        'Dedicated GPU & cloud sandbox credits for active cohort projects.'
      ]
    },
    {
      index: '02 / 03',
      tag: '02 · HACKATHONS',
      title: 'HACKATHONS',
      desc: '48-hour nocturnal sprints fueled by cold brew, mentorship pods, live demos, and national-level trophies.',
      img: 'assets/bento_hackathons.jpg',
      eyebrow: 'ARENA 02 · HACKATHONS',
      stats: ['18 WINS', '48-HR SPRINTS', 'MENTOR PODS'],
      track: 'AI & Applied ML',
      points: [
        'Flagship Midnight Hack series hosted every semester at PW IOI.',
        'Cross-functional teams pairing ML engineers, backend devs, and designers.',
        'Past winners shipped finalists at Smart India Hackathon & ETHGlobal.'
      ]
    },
    {
      index: '03 / 03',
      tag: '03 · OPEN SOURCE',
      title: 'OPEN SOURCE',
      desc: 'Public repositories, developer CLIs, and UI kits crafted by students and shared across the wider ecosystem.',
      img: 'assets/bento_opensource.jpg',
      eyebrow: 'ARENA 03 · OPEN SOURCE',
      stats: ['40+ REPOS', '1,200+ COMMITS', 'GSoC PREP'],
      track: 'Product & UI Craft',
      points: [
        'Guided first-PR sprints so every fresher ships real code in month one.',
        'Annual GSoC & LFX mentorship circles led by alumni contributors.',
        'Shared component libraries, starter templates, and campus APIs.'
      ]
    }
  ];

  const TRACK_DETAILS = {
    ai: {
      eyebrow: 'TRACK 01 · AI & APPLIED ML',
      title: 'AI & Applied ML',
      desc: 'Move beyond API wrappers. Build evaluation harnesses, local inference pipelines, computer vision systems, and multi-agent workflows grounded in engineering rigor.',
      img: 'assets/bento_arena.jpg',
      stats: ['142 BUILDERS', 'WEEKLY PAPER CLUB', 'GPU ACCESS'],
      track: 'AI & Applied ML',
      points: [
        'Fine-tuning LoRA adapters and benchmarking quantized open-weight models.',
        'Retrieval-augmented generation (RAG) systems with hybrid vector search.',
        'Real-time vision and multimodal hackathon deployments.'
      ]
    },
    systems: {
      eyebrow: 'TRACK 02 · FULL-STACK & SYSTEMS',
      title: 'Full-Stack & Systems',
      desc: 'Own the entire stack from database internals and distributed queues to crisp, low-latency TypeScript and Rust interfaces.',
      img: 'assets/hero_sanctuary.jpg',
      stats: ['118 BUILDERS', 'SYSTEM DESIGN LABS', 'CODE REVIEWS'],
      track: 'Full-Stack & Systems',
      points: [
        'Building resilient APIs, WebSocket collaboration servers, and CLI tools.',
        'Deep dives into Postgres indexing, caching, and load-testing.',
        'Production deployment habits with observability from day one.'
      ]
    },
    cloud: {
      eyebrow: 'TRACK 03 · CYBER & CLOUD',
      title: 'Cyber & Cloud',
      desc: 'Keep systems fast, isolated, and unbreakable. Hands-on Kubernetes, infrastructure-as-code, and adversarial Friday-night CTF drills.',
      img: 'assets/bento_hackathons.jpg',
      stats: ['74 BUILDERS', 'WEEKLY CTF', 'CLOUD CREDITS'],
      track: 'Cyber & Cloud',
      points: [
        'Docker, Kubernetes, Terraform, and zero-downtime CI/CD pipelines.',
        'Web exploitation, reverse engineering, and defensive threat modeling.',
        'Live incident-response simulations on student-hosted clusters.'
      ]
    },
    design: {
      eyebrow: 'TRACK 04 · PRODUCT & UI CRAFT',
      title: 'Product & UI Craft',
      desc: 'Interactive websites that feel alive. Master typography, dark chiaroscuro art direction, scroll choreography, motion physics, and WebGL shaders.',
      img: 'assets/bento_opensource.jpg',
      stats: ['66 BUILDERS', 'MOTION LABS', 'DESIGN CRITIQUE'],
      track: 'Product & UI Craft',
      points: [
        '60fps scroll-linked parallax, canvas particle systems, and SVG masks.',
        'Figma-to-code design token pipelines and accessible interaction patterns.',
        'Portfolio teardowns and real product shipping for campus clubs.'
      ]
    },
    robotics: {
      eyebrow: 'TRACK 05 · HARDWARE & ROBOTICS',
      title: 'Hardware & Robotics',
      desc: 'Bring code into the physical world with embedded firmware, edge computer vision, custom sensor arrays, and autonomous rovers.',
      img: 'assets/afterlight_pavilion.jpg',
      stats: ['50 BUILDERS', 'MAKER BENCH', 'HARDWARE KITS'],
      track: 'Hardware & Robotics',
      points: [
        'ESP32, Raspberry Pi, and STM32 sensor fusion prototypes.',
        'ROS2 navigation stacks and line-following / obstacle-avoiding bots.',
        'Live arena demos during PW IOI Innovation Week.'
      ]
    },
    reel: {
      eyebrow: 'PW IOI TECH CLUB · SHOWREEL',
      title: 'Inside the Night Lab',
      desc: 'Every semester at PW Institute of Innovation, builders gather after hours to turn raw curiosity into deployed software, interactive worlds, and winning hackathon builds.',
      img: 'assets/hero_sanctuary.jpg',
      stats: ['EST. PW IOI', '5 TRACKS', '450+ BUILDERS'],
      track: 'Full-Stack & Systems',
      points: [
        'Open to every PW IOI student regardless of prior experience.',
        'Weekly hands-on workshops — zero boring lectures.',
        'Join a squad, ship a flagship project, and build your portfolio.'
      ]
    }
  };

  /* ------------------------------------------------------------------------
     2. Generate Subtle Swaying Grass Blades on Foreground Hill
     ------------------------------------------------------------------------ */
  function buildGrassBlades() {
    const container = document.getElementById('heroGrass');
    if (!container) return;

    const count = window.innerWidth < 720 ? 34 : 78;
    const frag = document.createDocumentFragment();

    for (let i = 0; i < count; i++) {
      const blade = document.createElement('span');
      blade.className = 'grass-blade';
      const leftPct = Math.random() * 100;
      const heightPx = 22 + Math.random() * (leftPct < 45 ? 78 : 44);
      const tilt = 3 + Math.random() * 10;
      const dur = 3.2 + Math.random() * 3.4;
      const delay = -(Math.random() * 4);

      blade.style.left = leftPct.toFixed(2) + '%';
      blade.style.height = heightPx.toFixed(1) + 'px';
      blade.style.bottom = (leftPct < 48 ? 20 + Math.sin((leftPct / 48) * Math.PI) * 34 : 12 + Math.random() * 16) + '%';
      blade.style.opacity = (0.35 + Math.random() * 0.45).toFixed(2);
      blade.style.setProperty('--tilt', tilt.toFixed(1) + 'deg');
      blade.style.setProperty('--sway-dur', dur.toFixed(2) + 's');
      blade.style.animationDelay = delay.toFixed(2) + 's';
      frag.appendChild(blade);
    }

    container.appendChild(frag);
  }
  buildGrassBlades();

  /* ------------------------------------------------------------------------
     3. Floating Crimson Petals & Warm Lantern Embers Canvas
     ------------------------------------------------------------------------ */
  function initEmbersCanvas() {
    const canvas = document.getElementById('embersCanvas');
    if (!canvas || prefersReduced) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let pointerX = 0;
    let pointerY = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    window.addEventListener('mousemove', (e) => {
      pointerX = (e.clientX / width - 0.5) * 2;
      pointerY = (e.clientY / height - 0.5) * 2;
    }, { passive: true });

    const total = window.innerWidth < 720 ? 22 : 42;
    const particles = Array.from({ length: total }, (_, i) => {
      const isPetal = i % 3 === 0;
      return {
        isPetal,
        x: Math.random() * width,
        y: Math.random() * height,
        size: isPetal ? 3 + Math.random() * 4.2 : 1.1 + Math.random() * 2.1,
        vx: isPetal ? -0.35 - Math.random() * 0.45 : (Math.random() - 0.5) * 0.25,
        vy: isPetal ? 0.3 + Math.random() * 0.55 : -0.22 - Math.random() * 0.38,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.025,
        alpha: isPetal ? 0.28 + Math.random() * 0.42 : 0.2 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2
      };
    });

    function tick() {
      ctx.clearRect(0, 0, width, height);
      const t = performance.now() * 0.001;

      for (const p of particles) {
        p.x += p.vx + pointerX * (p.isPetal ? 0.18 : 0.08) + Math.sin(t + p.phase) * 0.14;
        p.y += p.vy + pointerY * 0.05;
        p.angle += p.spin;

        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;
        if (p.y < -20) p.y = height + 20;
        if (p.y > height + 20) p.y = -20;

        ctx.save();
        ctx.translate(p.x, p.y);

        if (p.isPetal) {
          ctx.rotate(p.angle);
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = '#E11D48';
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.48, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const flicker = 0.7 + 0.3 * Math.sin(t * 2.5 + p.phase);
          ctx.globalAlpha = p.alpha * flicker;
          ctx.fillStyle = '#FDE68A';
          ctx.shadowColor = '#F5B971';
          ctx.shadowBlur = 8;
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }
  initEmbersCanvas();

  /* ------------------------------------------------------------------------
     4. Custom Interactive Ring Cursor
     ------------------------------------------------------------------------ */
  function initCursor() {
    if (!isFinePointer || prefersReduced) return;

    const ring = document.getElementById('cursorRing');
    const dot = document.getElementById('cursorDot');
    const label = document.getElementById('cursorLabel');
    if (!ring || !dot || !label) return;

    document.body.classList.add('has-custom-cursor');

    let mx = -120;
    let my = -120;
    let rx = -120;
    let ry = -120;

    window.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
    }, { passive: true });

    document.addEventListener('mouseover', (e) => {
      const target = e.target.closest('[data-cursor], a, button');
      if (target) {
        const text = target.getAttribute('data-cursor') || '';
        label.textContent = text;
        ring.classList.add('is-hover');
      }
    });

    document.addEventListener('mouseout', (e) => {
      const target = e.target.closest('[data-cursor], a, button');
      if (target && !e.relatedTarget?.closest?.('[data-cursor], a, button')) {
        ring.classList.remove('is-hover');
        label.textContent = '';
      }
    });

    function animate() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
  }
  initCursor();

  /* ------------------------------------------------------------------------
     5. Smooth Scroll-Linked Parallax Engine (KAGE Rising Hill + Wordmark)
     ------------------------------------------------------------------------ */
  const navbar = document.getElementById('navbar');
  const heroBg = document.getElementById('heroBg');
  const heroWordmarkWrap = document.getElementById('heroWordmarkWrap');
  const heroHill = document.getElementById('heroHill');
  const afterlight = document.getElementById('afterlight');
  const afterlightBg = document.getElementById('afterlightBg');

  let ticking = false;

  function updateScrollEffects() {
    const sy = window.scrollY;
    const vh = window.innerHeight;

    // Navbar glass transition
    if (navbar) {
      navbar.classList.toggle('is-scrolled', sy > 36);
    }

    if (!prefersReduced) {
      // Hero multi-layer parallax: sky recedes, letters tuck down, mossy hill rises
      if (sy < vh * 1.35) {
        if (heroBg) {
          heroBg.style.transform = `translate3d(0, ${(sy * 0.24).toFixed(1)}px, 0)`;
        }
        if (heroWordmarkWrap) {
          const progress = Math.min(sy / vh, 1);
          const yShift = sy * 0.14;
          const opacity = Math.max(0.18, 1 - progress * 0.72);
          heroWordmarkWrap.style.transform = `translate3d(0, ${yShift.toFixed(1)}px, 0) scale(${(1 - progress * 0.04).toFixed(3)})`;
          heroWordmarkWrap.style.opacity = opacity.toFixed(3);
        }
        if (heroHill) {
          heroHill.style.transform = `translate3d(0, ${(-sy * 0.16).toFixed(1)}px, 0)`;
        }
      }

      // Afterlight subtle parallax + window illumination
      if (afterlight && afterlightBg) {
        const rect = afterlight.getBoundingClientRect();
        if (rect.top < vh && rect.bottom > 0) {
          const offset = (rect.top / vh) * 42;
          afterlightBg.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
          if (rect.top < vh * 0.78) {
            afterlight.classList.add('is-lit');
          }
        }
      }
    } else if (afterlight) {
      afterlight.classList.add('is-lit');
    }

    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateScrollEffects);
      ticking = true;
    }
  }, { passive: true });
  updateScrollEffects();

  /* ------------------------------------------------------------------------
     6. IntersectionObserver: Scroll Reveals, Animated Metrics & Chapter Spy
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    }
  }, { threshold: 0.14 });
  revealEls.forEach((el) => revealObserver.observe(el));

  // Metric Count-up Animation
  const metricEls = document.querySelectorAll('[data-count]');
  const metricObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const el = entry.target;
      const target = parseInt(el.getAttribute('data-count'), 10);
      const pad = parseInt(el.getAttribute('data-pad') || '0', 10);
      const suffix = el.getAttribute('data-suffix') || '';

      const start = performance.now();
      const duration = 1200;

      const step = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = Math.round(eased * target);
        const formatted = pad > 0 ? String(val).padStart(pad, '0') : String(val);
        el.textContent = formatted + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      metricObserver.unobserve(el);
    }
  }, { threshold: 0.5 });
  metricEls.forEach((el) => metricObserver.observe(el));

  // Scroll-Spy for Navbar & Hero Chapter Numbers
  const chapterSections = document.querySelectorAll('section[data-chapter]');
  const navLinks = document.querySelectorAll('[data-nav]');
  const chapterLinks = document.querySelectorAll('[data-chapter-link]');

  const spyObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const ch = entry.target.getAttribute('data-chapter');
      navLinks.forEach((a) => {
        a.classList.toggle('is-active', a.getAttribute('data-nav') === ch);
      });
      if (ch !== '00') {
        chapterLinks.forEach((a) => {
          a.classList.toggle('is-active', a.getAttribute('data-chapter-link') === ch);
        });
      }
    }
  }, { threshold: 0.35 });
  chapterSections.forEach((sec) => spyObserver.observe(sec));

  /* ------------------------------------------------------------------------
     7. Interactive Bento Spotlight Switcher (Chapter 02)
     ------------------------------------------------------------------------ */
  let activeSpotlight = 0;
  const spotlightImg = document.getElementById('spotlightImg');
  const spotlightTag = document.getElementById('spotlightTag');
  const spotlightTitle = document.getElementById('spotlightTitle');
  const spotlightDesc = document.getElementById('spotlightDesc');
  const arenaCounter = document.getElementById('arenaCounter');
  const arenaPills = document.querySelectorAll('.arena-pill');
  const spotlightTriggers = document.querySelectorAll('[data-spotlight-index]');

  function setSpotlight(idx) {
    const item = ARENA_ITEMS[idx];
    if (!item || !spotlightImg) return;
    activeSpotlight = idx;

    spotlightImg.classList.add('is-swapping');
    setTimeout(() => {
      spotlightImg.src = item.img;
      spotlightImg.alt = item.title;
      spotlightTag.textContent = item.tag;
      spotlightTitle.textContent = item.title;
      spotlightDesc.textContent = item.desc;
      if (arenaCounter) arenaCounter.textContent = item.index;
      spotlightImg.classList.remove('is-swapping');
    }, 180);

    arenaPills.forEach((pill) => {
      pill.classList.toggle('is-active', Number(pill.getAttribute('data-spotlight-index')) === idx);
    });
  }

  spotlightTriggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-spotlight-index'));
      if (idx === activeSpotlight && btn.classList.contains('bento-card')) {
        openDetailModal(ARENA_ITEMS[idx]);
      } else {
        setSpotlight(idx);
      }
    });
  });

  const bentoSpotlight = document.getElementById('bentoSpotlight');
  if (bentoSpotlight) {
    bentoSpotlight.addEventListener('click', () => openDetailModal(ARENA_ITEMS[activeSpotlight]));
    bentoSpotlight.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openDetailModal(ARENA_ITEMS[activeSpotlight]);
      }
    });
  }

  /* ------------------------------------------------------------------------
     8. Modals: Join Club / Event RSVP & Detail Drawer
     ------------------------------------------------------------------------ */
  const joinModal = document.getElementById('joinModal');
  const detailModal = document.getElementById('detailModal');
  const joinFormState = document.getElementById('joinFormState');
  const joinSuccessState = document.getElementById('joinSuccessState');
  const joinForm = document.getElementById('joinForm');
  const joinModalTitle = document.getElementById('joinModalTitle');
  const joinModalEyebrow = document.getElementById('joinModalEyebrow');
  const joinModalDesc = document.getElementById('joinModalDesc');
  const joinTrackSelect = document.getElementById('joinTrackSelect');
  const joinEventInput = document.getElementById('joinEventInput');
  const joinSuccessCopy = document.getElementById('joinSuccessCopy');

  function openJoinModal(opts = {}) {
    if (!joinModal) return;
    joinFormState.hidden = false;
    joinSuccessState.hidden = true;
    joinForm.reset();

    if (opts.event) {
      joinModalEyebrow.textContent = 'EVENT RSVP · PW IOI CAMPUS';
      joinModalTitle.textContent = opts.event;
      joinModalDesc.textContent = 'Reserve your seat in the Night Lab. We’ll send calendar details and prep notes to your inbox.';
      joinEventInput.value = opts.event;
    } else {
      joinModalEyebrow.textContent = 'PW IOI TECH CLUB · COHORT 2026';
      joinModalTitle.textContent = 'Cross the threshold.';
      joinModalDesc.textContent = 'Tell us what you love to build. You’ll receive your Discord invite and next lab session pass in your inbox.';
      joinEventInput.value = '';
    }

    if (opts.track && joinTrackSelect) {
      joinTrackSelect.value = opts.track;
    }

    joinModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function openDetailModal(data) {
    if (!detailModal || !data) return;
    document.getElementById('detailImg').src = data.img;
    document.getElementById('detailImg').alt = data.title;
    document.getElementById('detailEyebrow').textContent = data.eyebrow || data.tag;
    document.getElementById('detailTitle').textContent = data.title;
    document.getElementById('detailDesc').textContent = data.desc;

    const statsEl = document.getElementById('detailStats');
    statsEl.innerHTML = (data.stats || [])
      .map((s) => `<span class="detail-stat-chip">${s}</span>`)
      .join('');

    const listEl = document.getElementById('detailList');
    listEl.innerHTML = (data.points || [])
      .map((pt) => `<li>${pt}</li>`)
      .join('');

    const applyBtn = document.getElementById('detailApplyBtn');
    applyBtn.onclick = () => {
      closeAllModals();
      openJoinModal({ track: data.track });
    };

    detailModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeAllModals() {
    if (joinModal) joinModal.hidden = true;
    if (detailModal) detailModal.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-modal="join"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeMobileMenu();
      openJoinModal();
    });
  });

  document.querySelectorAll('[data-open-modal="reel"]').forEach((btn) => {
    btn.addEventListener('click', () => openDetailModal(TRACK_DETAILS.reel));
  });

  document.querySelectorAll('[data-track-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-track-id');
      openDetailModal(TRACK_DETAILS[id]);
    });
  });

  document.querySelectorAll('[data-rsvp]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openJoinModal({ event: btn.getAttribute('data-rsvp') });
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeAllModals);
  });

  [joinModal, detailModal].forEach((backdrop) => {
    if (!backdrop) return;
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeAllModals();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });

  if (joinForm) {
    joinForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(joinForm);
      const name = String(fd.get('name') || 'Builder').trim();
      const track = String(fd.get('track') || '');
      const eventName = String(fd.get('event') || '');

      joinFormState.hidden = true;
      joinSuccessState.hidden = false;
      joinSuccessCopy.textContent = eventName
        ? `See you at ${eventName}, ${name}. Your seat is confirmed — watch your PW IOI inbox for the room pass.`
        : `Welcome in, ${name}. Your application for ${track} is logged — watch your PW IOI inbox for the Discord invite.`;
    });
  }

  /* ------------------------------------------------------------------------
     9. Mobile Navigation Toggle
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  function closeMobileMenu() {
    if (!mobileMenu || !navToggle) return;
    mobileMenu.hidden = true;
    navToggle.setAttribute('aria-expanded', 'false');
  }

  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      const open = mobileMenu.hidden;
      mobileMenu.hidden = !open;
      navToggle.setAttribute('aria-expanded', String(open));
    });
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });
  }

  /* ------------------------------------------------------------------------
     10. Subtle Ambient Nocturnal Audio Synth (Optional Toggle in Navbar)
     ------------------------------------------------------------------------ */
  const soundBtn = document.getElementById('soundToggle');
  let audioCtx = null;
  let masterGain = null;
  let soundOn = false;

  function toggleAmbientSound() {
    if (!soundBtn) return;

    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      audioCtx = new AudioContextClass();

      masterGain = audioCtx.createGain();
      masterGain.gain.value = 0.0001;
      masterGain.connect(audioCtx.destination);

      // Soft nocturnal drone chord (low warm fifths, subtle low-pass filter)
      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 340;
      filter.connect(masterGain);

      [55, 82.41, 110].forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = i === 0 ? 'sine' : 'triangle';
        osc.frequency.value = freq;
        g.gain.value = i === 0 ? 0.5 : 0.16;
        osc.connect(g);
        g.connect(filter);
        osc.start();
      });
    }

    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    soundOn = !soundOn;
    soundBtn.classList.toggle('is-on', soundOn);
    soundBtn.setAttribute('aria-pressed', String(soundOn));

    const now = audioCtx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setTargetAtTime(soundOn ? 0.065 : 0.0001, now, 0.35);
  }

  if (soundBtn) {
    soundBtn.addEventListener('click', toggleAmbientSound);
  }
})();
