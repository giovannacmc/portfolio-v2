// @ts-nocheck
/* Giovanna Carolina — interações do portfólio (idioma, tema, menu, animações) */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

export function initPortfolio() {
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches ;
  if (reduced) root.classList.add('reduced');
  const store = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const read = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  let veilBase = 0;

  /* ---------- liquid glass layers ---------- */
  $$('.lg').forEach((el) => el.insertAdjacentHTML('afterbegin', '<span class="lg__fx" aria-hidden="true"></span><span class="lg__tint" aria-hidden="true"></span><span class="lg__shine" aria-hidden="true"></span>'));

  /* ---------- word splitting (keeps inner elements) ---------- */
  function split(el) {
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((p) => {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); return; }
            const w = document.createElement('span'); w.className = 'w';
            const i = document.createElement('span'); i.className = 'wi'; i.textContent = p;
            w.appendChild(i); frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && !n.classList.contains('w')) walk(n);
      });
    };
    walk(el);
    return $$('.wi', el);
  }

  /* ---------- language ---------- */
  const EN = {
    skip: 'Skip to content', navLabel: 'Main',
    nav1: 'About', nav2: 'Technologies', nav3: 'Experience', nav4: 'Projects', nav5: 'Certifications', nav6: 'Contact',
    c4: 'Scroll to explore',
    tag: 'Open to internships and junior roles', hi: 'Hi, I’m', role: 'Aspiring Front-End Developer',
    lead: 'I’m studying Systems Analysis and Development, with a goal of building my career in Front-End development. I’m also interested in Full-Stack development to understand how projects come together from end to end.',
    cv: 'Download résumé', seeProjects: 'View projects',
    ck1: 'focus', ck2: 'interest', ck3: 'location', badge: 'Systems Analysis at Facens, 4th semester',
    t1: 'About <span class="hl">me</span>',
    t1i: 'My background combines technology education, experience working with people, and a passion for design. Together, they shape how I build interfaces.',
    a1: 'I love seeing an interface come to life: the layout, responsive details, and subtle animations that make it enjoyable to use.',
    a2: 'My background in customer service and technical support taught me to communicate clearly and solve problems thoughtfully.',
    a3: 'I’m also passionate about art in all its forms, and that shows in the attention I give to color, spacing, and the little details in every project.',
    f1: 'Education', f1a: 'Systems Analysis and Development', f1b: '4th semester · Expected graduation: July 2027',
    f2: 'Languages', f2a: 'Portuguese', f2b: 'Native', f2c: 'English', f2d: 'Intermediate',
    f3: 'Beyond coding', h1: 'Drawing', h2: 'Crochet', h3: 'Gaming', h4: 'TV series',
    t2: 'Technologies<span class="hl">.</span>',
    t2i: 'Technologies, libraries, and core skills I use in projects, coursework, and professional experience. These categories also include tools I’m currently exploring in greater depth.',
    k1: 'Front-End', k2: 'Libraries', k3: 'Data &amp; AI', k4: 'Quality assurance', k5: 'Tools', k6: 'Currently learning',
    d1: 'Technologies for building responsive interfaces.', d2: 'Frameworks and libraries used in my projects.',
    d3: 'Databases and artificial intelligence integration.', d4: 'Testing and development quality assurance.',
    d5: 'Development and version control tools.', d6: 'Technologies and skills I’m currently developing.',
    i1: 'Semantic HTML5', i2: 'CSS variables', i3: 'Manual QA testing', i4: 'Advanced React', i5: 'Advanced Git',
    t3: 'Experience<span class="hl">.</span>',
    t3i: 'My path spans customer service, fraud analysis and a technology internship. Each step strengthened my communication, my attention to detail and how I understand the needs of the people who use a product.',
    j1: 'Customer service and technical support', j1d: 'Remote customer support: diagnosing technical issues and guiding people step by step, with clear communication and quick, reliable answers.',
    j2: 'Fraud analysis', j2d: 'Investigated banking cases and identified signs of fraud through careful analysis of information, where every detail counts.',
    j3: 'Technology internship', j3d: 'QA testing and interface prototyping in Figma, working closely with the development team from the first prototype to validating each screen.',
    t4: 'Featured <span class="hl">projects</span>',
    t4i: 'From concept to interface: two distinct projects built with a focus on user experience and the technology behind each solution.',
    p1t: 'University hackathon', p1k: 'Web application • Full-Stack',
    p1d: 'A vehicle platform featuring a catalog, model comparisons, lead capture, and an admin dashboard. It also includes an AI assistant powered by Gemini and RAG to answer questions about the vehicles.',
    p2t: 'Personal project',
    p2d: 'A landing page showcasing handmade crochet pieces. I developed its semantic structure, visual design, and responsive layout, with intuitive navigation and a warm identity that puts the products in the spotlight.',
    code: 'Explore the code', live: 'View live site',
    more: 'Other studies and experiments are also part of my learning journey.', moreCta: 'See more on GitHub',
    t5: 'Certifications<span class="hl">.</span>',
    t5i: 'Courses I’m taking to deepen my knowledge of Front-End development, interface design, and web development. I’ll add certificates as I complete them.',
    c1t: 'Front-End Training: HTML, CSS, JavaScript, React, and more',
    c2t: 'Figma: Collaborative Design from Basics to Responsive Prototypes',
    c3t: 'Git and GitHub: From Basics to Advanced, with Gist and GitHub Pages',
    c4t: 'Node.js: From Beginner to Advanced, with Hands-On Projects',
    c5t: 'EF SET | English Certificate',
    c5m: 'EF SET · 77/100 · C2 · Reading: C2 (95) · Listening: B2 (58) · Issued Nov 12, 2026',
    after: 'Certificate upon completion', prog: 'In progress', done: 'Completed', cert: 'View certificate',
    mt: '&lt; continuous learning /&gt;', ml: 'Learning, practicing, and growing with every project.',
    ct: 'Let’s connect!',
    cx: 'I’m looking for internship or junior opportunities in Front-End development, combining code, creativity, and attention to user experience. I’m also interested in Full-Stack development and QA testing because I like understanding how applications work from end to end and how to make them more reliable. Let’s build something together!',
    mail: 'Send an email', cvLabel: 'Résumé', cvVal: 'Download PDF', top: 'Back to top',
    tc1: 'cat education.txt', tc2: 'cat languages.json', tc3: 'ls beyond-coding/',
    gRead: 'Reading', gListen: 'Listening', issued: 'Issued Nov 12, 2026',
    ct1: 'Let’s', ct2: 'connect!', newMsg: 'New message', to: 'To', subj: 'Subject', subjVal: 'Contact from your portfolio',
    s1a: 'Remote support', s1b: 'Diagnosis', s1c: 'Communication', s2a: 'Investigation', s2b: 'Fraud prevention', s2c: 'Attention to detail', s3a: 'QA testing', s3b: 'Prototyping', expNow: 'Experience',
    body: 'Hi Giovanna! I saw your portfolio and would like to talk with you.', send: 'Send',
  };
  const UI = {
    pt: { menuOpen: 'Abrir menu', menuClose: 'Fechar menu', dark: 'Ativar modo escuro', light: 'Ativar modo claro', title: document.title },
    en: { menuOpen: 'Open menu', menuClose: 'Close menu', dark: 'Switch to dark mode', light: 'Switch to light mode', title: 'Giovanna Carolina | Front-End Developer' },
  };
  const metaDesc = $('meta[name="description"]');
  const PT_DESC = metaDesc.content;
  const EN_DESC = 'Portfolio of Giovanna Carolina, aspiring Front-End developer in Sorocaba, Brazil: projects, technologies, experience and certifications.';
  let lang = 'pt';
  const ptCache = new Map();
  const themeBtn = $('.theme');
  const nav = $('.nav'); const toggle = $('.nav__toggle');
  function themeLabel() { themeBtn.setAttribute('aria-label', root.dataset.theme === 'dark' ? UI[lang].light : UI[lang].dark); }
  function menuLabel() { toggle.setAttribute('aria-label', nav.classList.contains('is-open') ? UI[lang].menuClose : UI[lang].menuOpen); }
  function setLang(l, first) {
    lang = l;
    root.lang = l === 'en' ? 'en' : 'pt-BR';
    $$('[data-i18n]').forEach((el) => {
      if (!ptCache.has(el)) ptCache.set(el, el.innerHTML);
      if (first && l === 'pt') return;
      el.innerHTML = l === 'en' ? (EN[el.dataset.i18n] ?? ptCache.get(el)) : ptCache.get(el);
      if (!first && (el.hasAttribute('data-split') || el.hasAttribute('data-scrub'))) {
        const w = split(el); if (window.gsap) gsap.set(w, { yPercent: 0, opacity: 1 });
      }
    });
    $$('[data-i18n-aria]').forEach((el) => { if (!el.dataset.ariaPt) el.dataset.ariaPt = el.getAttribute('aria-label'); el.setAttribute('aria-label', l === 'en' ? EN[el.dataset.i18nAria] : el.dataset.ariaPt); });
    $$('[data-aria-en]').forEach((el) => { if (!el.dataset.ariaPt) el.dataset.ariaPt = el.getAttribute('aria-label'); el.setAttribute('aria-label', l === 'en' ? el.dataset.ariaEn : el.dataset.ariaPt); });
    $$('[data-href-en]').forEach((el) => { if (!el.dataset.hrefPt) el.dataset.hrefPt = el.getAttribute('href'); el.setAttribute('href', l === 'en' ? el.dataset.hrefEn : el.dataset.hrefPt); });
    $$('[data-alt-en]').forEach((el) => { if (!el.dataset.altPt) el.dataset.altPt = el.alt; el.alt = l === 'en' ? el.dataset.altEn : el.dataset.altPt; });
    document.title = UI[l].title;
    metaDesc.content = l === 'en' ? EN_DESC : PT_DESC;
    $$('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
    themeLabel(); menuLabel();
    if (!first) { store('portfolio-language', l); if (window.ScrollTrigger && !reduced) ScrollTrigger.refresh(); }
  }

  /* ---------- theme ---------- */
  function updateVeil() { root.style.setProperty('--veil', String(veilBase * (root.dataset.theme === 'dark' ? .72 : .64))); }
  function applyTheme(t) {
    root.dataset.theme = t;
    $('meta[name="theme-color"]').content = t === 'dark' ? '#08070b' : '#f6f3f6';
    if (window.__gl) window.__gl.setTheme(t === 'dark');
    themeLabel(); updateVeil();
  }
  themeBtn.addEventListener('click', () => { const t = root.dataset.theme === 'dark' ? 'light' : 'dark'; applyTheme(t); store('portfolio-theme', t); });
  addEventListener('gl-ready', () => window.__gl.setTheme(root.dataset.theme === 'dark'));
  $$('.lang button').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));

  /* ---------- mobile menu ---------- */
  toggle.addEventListener('click', () => { const o = nav.classList.toggle('is-open'); toggle.setAttribute('aria-expanded', String(o)); menuLabel(); });
  $$('.nav__links a').forEach((a) => a.addEventListener('click', () => { nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); menuLabel(); }));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { toggle.click(); toggle.focus(); } });

  /* ---------- start ---------- */
  const savedLang = read('portfolio-language') || ((navigator.language || '').toLowerCase().startsWith('pt') ? 'pt' : 'en');
  setLang(savedLang === 'en' ? 'en' : 'pt', true);
  $$('[data-split], [data-scrub]').forEach((el) => split(el));
  applyTheme(root.dataset.theme);

  /* ---------- the stack in orbit round the editor ---------- */
  const stage = $('.stage');
  const orbs = $$('.orb');
  let orbitAngle = 0;
  function placeOrbs() {
    if (!stage) return;
    const w = stage.clientWidth, h = stage.clientHeight;
    const cx = w / 2, cy = h * 0.5, rx = w * 0.49, ry = h * 0.4;
    orbs.forEach((o, i) => {
      const a = orbitAngle + (i / orbs.length) * Math.PI * 2;
      const depth = Math.sin(a);                      /* -1 behind the editor, 1 in front */
      const s = 0.72 + (depth + 1) * 0.18;
      o.style.transform = `translate3d(${cx + Math.cos(a) * rx}px, ${cy + depth * ry}px, 0) scale(${s})`;
      o.style.zIndex = depth > 0 ? 6 : 2;
      o.style.opacity = String(0.55 + (depth + 1) * 0.225);
      o.style.filter = depth < -0.2 ? `blur(${(-depth - 0.2) * 1.6}px)` : 'none';
    });
  }
  placeOrbs();
  addEventListener('resize', placeOrbs);

  if (reduced) {
    veilBase = 0;
    addEventListener('scroll', () => {
      const h = innerHeight; const y = scrollY;
      veilBase = Math.min(1, y / h); updateVeil();
    }, { passive: true });
    return;
  }

  /* =========================================================
     MOTION
     ========================================================= */
  gsap.registerPlugin(ScrollTrigger);
  gsap.ticker.add((t, dt) => { orbitAngle += dt * 0.00028; placeOrbs(); });

  const lenis = Lenis ? new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true }) : null;
  if (lenis) { lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); lenis.stop(); }
  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const id = a.getAttribute('href'); const target = id === '#inicio' ? 0 : $(id);
    if (target === null) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(target, { duration: 1.4 }); else if (target === 0) scrollTo(0, 0); else target.scrollIntoView();
    if (target) { target.setAttribute('tabindex', '-1'); setTimeout(() => target.focus({ preventScroll: true }), 900); }
  }));

  /* ---------- loader, then the hero ---------- */
  const count = $('[data-count]'); const bar = $('.loader__bar i');
  const heroWords = $$('.hero [data-split] .wi');
  const codeLines = $$('.editor__code .ln');
  gsap.set(heroWords, { yPercent: 115 });
  gsap.set(codeLines, { opacity: 0, x: -8 });
  gsap.set('.editor', { opacity: 0, y: 40, scale: .94 });
  gsap.set(orbs, { autoAlpha: 0 });
  gsap.set('.badge', { opacity: 0, y: 20 });
  const progress = { v: 0 };
  gsap.timeline()
    .to(progress, { v: 100, duration: 1.4, ease: 'power2.inOut', onUpdate: () => { count.textContent = Math.round(progress.v); bar.style.transform = `scaleX(${progress.v / 100})`; } })
    .to('.loader__inner', { yPercent: -30, opacity: 0, duration: .5, ease: 'power2.in' })
    .to('.loader', { yPercent: -100, duration: 1, ease: 'expo.inOut' }, '-=.2')
    .set('.loader', { display: 'none' })
    .add(() => lenis && lenis.start(), '-=.6')
    .to(heroWords, { yPercent: 0, duration: 1.1, stagger: .05, ease: 'expo.out' }, '-=.55')
    .to('.hero__text [data-reveal]', { opacity: 1, y: 0, duration: 1, stagger: .08, ease: 'expo.out' }, '-=.9')
    .to('.hero__visual', { opacity: 1, y: 0, duration: .01 }, '<')
    .to('.editor', { opacity: 1, y: 0, scale: 1, duration: 1.2, ease: 'expo.out' }, '<')
    .to(codeLines, { opacity: 1, x: 0, duration: .45, stagger: .16, ease: 'power2.out' }, '-=.7')
    .to(orbs, { autoAlpha: 1, duration: .8, stagger: .06 }, '-=1')
    .to('.badge', { opacity: 1, y: 0, duration: .9, ease: 'expo.out' }, '-=.6');

  /* the editor leans toward the pointer */
  const editor = $('.editor');
  if (stage) {
    stage.addEventListener('pointermove', (e) => {
      const r = stage.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      gsap.to(editor, { rotateY: x * 10, rotateX: -y * 10, transformPerspective: 1200, duration: .9, ease: 'power3.out', overwrite: 'auto' });
    });
    stage.addEventListener('pointerleave', () => gsap.to(editor, { rotateY: 0, rotateX: 0, duration: 1.2, ease: 'elastic.out(1, .5)', overwrite: 'auto' }));
  }

  /* ---------- reveals ---------- */
  $$('[data-reveal]').filter((el) => !el.closest('.hero')).forEach((el) => {
    gsap.to(el, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
  });
  $$('[data-split]').filter((el) => !el.closest('.hero')).forEach((el) => {
    const w = $$('.wi', el); gsap.set(w, { yPercent: 115 });
    gsap.to(w, { yPercent: 0, duration: 1.1, stagger: .05, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
  });
  $$('[data-scrub]').forEach((el) => {
    gsap.fromTo($$('.wi', el), { opacity: .16 }, { opacity: 1, stagger: .1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 50%', scrub: .6 } });
  });
  /* chips arrive one after another */
  $$('.chips').forEach((list) => {
    gsap.from(list.children, { opacity: 0, y: 14, scale: .92, duration: .7, stagger: .035, ease: 'back.out(1.6)', scrollTrigger: { trigger: list, start: 'top 90%' } });
  });

  /* ---------- the colour field: bright in the hero, softer under the content ---------- */
  ScrollTrigger.create({ trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true, onUpdate: (s) => { veilBase = s.progress; updateVeil(); } });
  gsap.to('.hero__grid', { yPercent: -10, opacity: .2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  /* ---------- technologies: pinned horizontal scroll ---------- */
  const hs = $('.hs'), hsTrack = $('.hs__track');
  gsap.matchMedia().add('(min-width: 901px)', () => {
    const dist = () => hsTrack.scrollWidth - innerWidth + Math.max(24, (innerWidth - 1200) / 2);
    const tw = gsap.to(hsTrack, { x: () => -dist(), ease: 'none',
      scrollTrigger: { trigger: hs, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: .8, invalidateOnRefresh: true,
        onUpdate: (s) => hs.style.setProperty('--hp', s.progress.toFixed(3)) } });
    return () => tw.kill();
  });

  /* ---------- experience: roles paint as you read; the company follows the pointer ---------- */
  $$('.xrow .fill').forEach((el) => gsap.fromTo(el, { backgroundPosition: '100% 0' }, { backgroundPosition: '0% 0', ease: 'none', scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 45%', scrub: .6 } }));
  const xpCur = $('.xp__cur'), xpCo = $('.xp__coname'), xpSteps = $$('.xp__steps i');
  $$('.xrow').forEach((r, i) => {
    ScrollTrigger.create({ trigger: r, start: 'top 55%', end: 'bottom 55%', onToggle: (st) => {
      if (!st.isActive) return;
      r.classList.add('is-on'); $$('.xrow').forEach((o) => o !== r && o.classList.remove('is-on'));
      gsap.fromTo(xpCur, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .6, ease: 'expo.out' });
      xpCur.textContent = String(i + 1).padStart(2, '0'); xpCo.textContent = r.dataset.co;
      xpSteps.forEach((s, k) => s.classList.toggle('is-on', k <= i));
    } });
  });

  /* ---------- EF SET seal and gauges, terminal lines ---------- */
  $$('.gauge').forEach((g) => { g.style.setProperty('--gp', 0); gsap.to(g, { '--gp': 1, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: g, start: 'top 85%' } }); });
  gsap.from('.medal', { scale: .7, rotate: -12, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.medal', start: 'top 85%' } });
  gsap.from($$('.term__body > div'), { opacity: 0, x: -10, duration: .5, stagger: .12, ease: 'power2.out', scrollTrigger: { trigger: '.term', start: 'top 75%' } });

  /* ---------- contact: the colour comes back ---------- */
  ScrollTrigger.create({ trigger: '#contato', start: 'top 80%', end: 'top 20%', scrub: true, onUpdate: (s) => { veilBase = 1 - s.progress * .85; updateVeil(); } });

  /* ---------- nav: progress and current section ---------- */
  const navProg = $('.nav__progress');
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (s) => navProg.style.setProperty('--p', s.progress.toFixed(4)) });
  $$('.nav__links a').forEach((a) => {
    ScrollTrigger.create({ trigger: $(a.getAttribute('href')), start: 'top 50%', end: 'bottom 50%', onToggle: (s) => a.classList.toggle('is-active', s.isActive) });
  });

  /* ---------- projects: the screen settles into place ---------- */
  $$('.project').forEach((p, i) => {
    const dev = $('.device', p);
    gsap.fromTo(p, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: p, start: 'top 88%' } });
    gsap.fromTo(dev, { rotateX: 20, rotateY: i % 2 ? 12 : -12, scale: .9 }, { rotateX: 0, rotateY: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: p, start: 'top 95%', end: 'center 60%', scrub: .8 } });
    dev.parentElement.addEventListener('pointermove', (e) => {
      const r = dev.getBoundingClientRect();
      gsap.to(dev, { rotateY: ((e.clientX - r.left) / r.width - .5) * 8, rotateX: -((e.clientY - r.top) / r.height - .5) * 8, duration: .8, ease: 'power3.out', overwrite: 'auto' });
    });
    dev.parentElement.addEventListener('pointerleave', () => gsap.to(dev, { rotateY: 0, rotateX: 0, duration: 1, ease: 'elastic.out(1, .5)', overwrite: 'auto' }));
  });

  /* ---------- magnetic buttons and cursor ---------- */
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    $$('.magnetic').forEach((b) => {
      b.addEventListener('pointermove', (e) => {
        const r = b.getBoundingClientRect();
        gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .25, y: (e.clientY - r.top - r.height / 2) * .32, duration: .6, ease: 'power3.out' });
      });
      b.addEventListener('pointerleave', () => gsap.to(b, { x: 0, y: 0, duration: .9, ease: 'elastic.out(1, .4)' }));
    });
    const cur = $('.cursor');
    root.classList.add('cursor-on');
    const xTo = gsap.quickTo(cur, 'x', { duration: .35, ease: 'power3.out' });
    const yTo = gsap.quickTo(cur, 'y', { duration: .35, ease: 'power3.out' });
    let shown = false;
    addEventListener('pointermove', (e) => { xTo(e.clientX); yTo(e.clientY); if (!shown) { shown = true; gsap.to(cur, { opacity: 1, duration: .3 }); } }, { passive: true });
    addEventListener('pointerdown', () => cur.classList.add('is-down'));
    addEventListener('pointerup', () => cur.classList.remove('is-down'));
    document.addEventListener('pointerover', (e) => cur.classList.toggle('is-hover', !!e.target.closest('a, button')));
    document.addEventListener('pointerleave', () => gsap.to(cur, { opacity: 0 }));
    document.addEventListener('pointerenter', () => shown && gsap.to(cur, { opacity: 1 }));
  }

  addEventListener('load', () => { ScrollTrigger.refresh(); placeOrbs(); });
}
