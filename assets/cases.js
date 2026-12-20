/* Кейси 2.0: плавна прокрутка, історія по кроках, телефон, що левітує, лічильники, картки */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* фон обкладинки світиться самим кадром */
  const cover = document.querySelector('.case-cover');
  if (cover) {
    const img = cover.querySelector('.cover-media img');
    if (img) {
      const amb = document.createElement('div');
      amb.className = 'cover-amb'; amb.setAttribute('aria-hidden', 'true');
      const i2 = new Image(); i2.alt = ''; i2.decoding = 'async'; i2.src = img.currentSrc || img.src;
      amb.appendChild(i2); cover.prepend(amb);
    }
  }

  /* номер камери на картках */
  $$('.case-card').forEach((c, i, all) => {
    const cv = c.querySelector('.cc-cover');
    if (cv && !cv.querySelector('.cc-idx')) {
      const s = document.createElement('span');
      s.className = 'cc-idx'; s.setAttribute('aria-hidden', 'true');
      s.textContent = `CAM-${String(i + 1).padStart(2, '0')} / ${String(all.length).padStart(2, '0')}`;
      cv.appendChild(s);
    }
    if (fine) c.addEventListener('pointermove', (e) => {
      const r = c.getBoundingClientRect();
      c.style.setProperty('--mx', `${e.clientX - r.left}px`);
      c.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });

  const story = $$('.sm-cols:not(.kp-grid)');
  if (!window.gsap || !window.ScrollTrigger || reduce) return;
  gsap.registerPlugin(ScrollTrigger);
  const ease = 'power3.out';

  /* Lenis: плавна прокрутка */
  if (window.Lenis) {
    const lenis = new Lenis({ lerp: 0.1, anchors: true, prevent: (n) => !!(n.closest && n.closest('.modal, .lightbox, [data-lenis-prevent]')) });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    // модалка й лайтбокс блокують body: зупиняємо Lenis
    new MutationObserver(() => (document.body.style.overflow === 'hidden' ? lenis.stop() : lenis.start()))
      .observe(document.body, { attributes: true, attributeFilter: ['style'] });
    document.addEventListener('click', (e) => {
      if (e.target.closest && e.target.closest('[data-to-top]')) { e.stopPropagation(); lenis.scrollTo(0, { duration: 1.4 }); }
    }, true);
  }

  /* історія: лінія заповнюється, крок під фокусом світиться */
  story.forEach((s) => {
    s.classList.add('story-ready');
    gsap.fromTo(s, { '--p': 0 }, { '--p': 1, ease: 'none', scrollTrigger: { trigger: s, start: 'top 70%', end: 'bottom 60%', scrub: .4 } });
    $$(':scope > div', s).forEach((step) => {
      ScrollTrigger.create({ trigger: step, start: 'top 68%', end: 'bottom 40%', onToggle: (st) => step.classList.toggle('on', st.isActive || st.progress === 1),
        onLeave: () => step.classList.add('on') });
      gsap.from(step.querySelectorAll('.sm-k, h2, h3, p'), { y: 26, autoAlpha: 0, duration: .9, stagger: .09, ease, scrollTrigger: { trigger: step, start: 'top 78%', once: true } });
    });
  });

  /* вітрина: глибина. Десктоп повільніше, телефон швидше */
  $$('.sm-hero').forEach((h) => {
    const d = h.querySelector('.sm-desktop');
    const m = h.querySelector('.sm-mobile, .tt-kiosk');
    gsap.from(d, { y: 60, rotateX: 8, transformPerspective: 1400, autoAlpha: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 85%', once: true } });
    if (m) {
      gsap.from(m, { x: 80, y: 40, autoAlpha: 0, duration: 1.4, delay: .25, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 85%', once: true } });
      gsap.to(m, { yPercent: -14, ease: 'none', scrollTrigger: { trigger: h, start: 'top bottom', end: 'bottom top', scrub: .6 } });
    }
    gsap.to(d, { yPercent: 4, ease: 'none', scrollTrigger: { trigger: h, start: 'top bottom', end: 'bottom top', scrub: .6 } });
  });

  /* картинки кейсу: легкий наїзд камери при появі */
  $$('.sm-grid figure img, .vids .vid-box').forEach((el) => {
    gsap.from(el, { scale: 1.08, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true }, clearProps: 'transform' });
  });

  /* обкладинки карток: паралакс всередині кадру */
  $$('.cc-cover picture').forEach((p) => {
    gsap.fromTo(p, { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: p.closest('.case-card'), start: 'top bottom', end: 'bottom top', scrub: .5 } });
  });

  /* цифри накручуються */
  const fmt = (n, sp) => (sp ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0') : String(n));
  $$('.sm-facts strong, .cc-stats strong, .tt-nums strong').forEach((el) => {
    if (el.hasAttribute('data-i18n') || el.children.length) return;
    const txt = el.textContent;
    const m = txt.match(/^(\D*?)(\d[\d\s\u00a0]*\d|\d)(.*)$/);
    if (!m || /^[.,/]\d/.test(m[3]) || /\//.test(txt)) return;
    const target = parseInt(m[2].replace(/\D/g, ''), 10);
    if (!target || target < 3) return;
    const sp = /[\s\u00a0]/.test(m[2]);
    const o = { v: 0 };
    el.textContent = m[1] + fmt(0, sp) + m[3];
    gsap.to(o, { v: target, duration: 1.8, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true },
      onUpdate: () => (el.textContent = m[1] + fmt(Math.round(o.v), sp) + m[3]), onComplete: () => (el.textContent = txt) });
  });

  /* картки: легкий 3D-нахил за мишкою */
  if (fine) $$('.case-card').forEach((c) => {
    const rx = gsap.quickTo(c, 'rotationX', { duration: .6, ease }), ry = gsap.quickTo(c, 'rotationY', { duration: .6, ease });
    gsap.set(c, { transformPerspective: 1600 });
    c.addEventListener('pointermove', (e) => {
      const r = c.getBoundingClientRect();
      ry(((e.clientX - r.left) / r.width - .5) * 4); rx(-((e.clientY - r.top) / r.height - .5) * 4);
    });
    c.addEventListener('pointerleave', () => { rx(0); ry(0); });
  });

  addEventListener('load', () => ScrollTrigger.refresh());
})();

/* Безпека: пакети йдуть до бази, чужий зупиняється на зовнішньому кільці */
(() => {
  const v = document.querySelector('[data-sec-viz]');
  if (!v || !window.gsap || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const C = 260, q = (s) => v.querySelectorAll(s);
  const rings = { r4: 215, r3: 165, r2: 118, r1: 74 };
  const logs = q('.sec-log li'), deny = v.querySelector('.sv-deny');
  const flash = (r) => { const el = v.querySelector('.sv-r.' + r); el.classList.add('hit'); setTimeout(() => el.classList.remove('hit'), 380); };
  const tl = gsap.timeline({ repeat: -1, repeatDelay: .6, paused: true });
  const lit = (i) => () => { logs.forEach((l) => l.classList.remove('lit')); if (logs[i]) logs[i].classList.add('lit'); };
  const order = [[1, 0], [2, 1], [3, 2], [0, 3]]; // [пакет, рядок журналу]
  const ps = q('.sv-p');
  order.forEach(([pi, li], k) => {
    const p = ps[pi]; const [x, y] = p.dataset.from.split(',').map(Number);
    const bad = p.classList.contains('bad');
    const dx = x - C, dy = y - C, d = Math.hypot(dx, dy);
    const at = (r) => ({ attr: { cx: C + dx / d * r, cy: C + dy / d * r } });
    const t0 = k * 2.1;
    tl.set(p, { attr: { cx: x, cy: y }, opacity: 1 }, t0).call(lit(li), null, t0);
    if (bad) {
      tl.to(p, { ...at(rings.r4 + 4), duration: .7, ease: 'power1.in' }, t0)
        .call(() => flash('r4'), null, t0 + .7)
        .to(deny, { opacity: 1, duration: .15, repeat: 3, yoyo: true }, t0 + .7)
        .to(p, { ...at(rings.r4 + 40), opacity: 0, duration: .5, ease: 'power2.out' }, t0 + .75)
        .set(deny, { opacity: 1 }, t0 + 1.4).to(deny, { opacity: 0, duration: .4 }, t0 + 1.9);
    } else {
      let t = t0;
      ['r4', 'r3', 'r2', 'r1'].forEach((r, i) => {
        const prev = i ? rings[['r4', 'r3', 'r2', 'r1'][i - 1]] : d;
        const dur = (prev - rings[r]) / 260 + .08;
        tl.to(p, { ...at(rings[r]), duration: dur, ease: 'none' }, t).call(() => flash(r), null, t + dur);
        t += dur;
      });
      tl.to(p, { ...at(14), opacity: 0, duration: .35, ease: 'power2.in' }, t);
    }
  });
  if (window.ScrollTrigger) ScrollTrigger.create({ trigger: v, start: 'top bottom', end: 'bottom top', onToggle: (s) => (s.isActive ? tl.play() : tl.pause()) });
  else tl.play();
})();

/* Ядро: старе всмоктується, ядро запускається, модулі підключаються, далі масштаб */
(() => {
  const sec = document.querySelector('.core-sec');
  if (!sec) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const q = (s) => Array.from(sec.querySelectorAll(s));
  /* телефон: ядро зверху, модулі сіткою 2×3, масштаб знизу */
  let CX = 600, CY = 350;
  if (matchMedia('(max-width: 640px)').matches) {
    CX = 300; CY = 230;
    const svg = sec.querySelector('.core-svg');
    svg.setAttribute('viewBox', '0 0 600 1100'); sec.classList.add('core-m');
    sec.querySelector('.cr-nucleus').setAttribute('transform', `translate(${CX - 600} ${CY - 350})`);
    const pos = [[155, 500], [445, 500], [155, 650], [445, 650], [155, 800], [445, 800]];
    q('.cr-m').forEach((m, i) => { m.setAttribute('transform', `translate(${pos[i][0]} ${pos[i][1]})`); const r = m.querySelector('rect'); r.setAttribute('x', -135); r.setAttribute('width', 270); r.setAttribute('y', -40); r.setAttribute('height', 80); });
    q('.cr-l').forEach((l, i) => l.setAttribute('d', `M${CX} ${CY} L${pos[i][0]} ${pos[i][1]}`));
    q('.cr-pl').forEach((l, i) => l.setAttribute('d', `M${CX} ${CY} L${pos[i][0]} ${pos[i][1]}`));
    const gp = [[155, 960], [445, 960], [155, 1040], [445, 1040]];
    q('.cr-g').forEach((g, i) => { g.setAttribute('transform', `translate(${gp[i][0]} ${gp[i][1]})`); const r = g.querySelector('rect'); r.setAttribute('x', -125); r.setAttribute('width', 250); r.setAttribute('y', -24); r.setAttribute('height', 48); r.setAttribute('rx', 24); });
    q('.cr-gl').forEach((l, i) => l.setAttribute('d', `M${CX} ${CY} L${gp[i][0]} ${gp[i][1]}`));
    const op = [[120, 70], [480, 90], [110, 390], [490, 370]];
    q('.cr-old').forEach((o, i) => o.setAttribute('transform', `translate(${op[i][0]} ${op[i][1]})`));
  }
  if (!window.gsap || !window.ScrollTrigger || reduce) { sec.classList.add('no-anim', 'live'); sec.querySelectorAll('.core-steps li').forEach((l) => l.classList.add('on')); return; }
  const steps = q('.core-steps li');
  const step = (i) => () => steps.forEach((l, k) => l.classList.toggle('on', k === i));
  const mods = q('.cr-m'), lines = q('.cr-l'), ghosts = q('.cr-g'), glines = q('.cr-gl'), olds = q('.cr-old');
  gsap.set(mods, { autoAlpha: 0, scale: .7, transformOrigin: '50% 50%' });
  gsap.set(ghosts, { autoAlpha: 0, scale: .7, transformOrigin: '50% 50%' });
  gsap.set('.cr-nucleus', { scale: .55, autoAlpha: .35, transformOrigin: '50% 50%' });
  const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' }, paused: true });
  tl.call(step(0), null, 0)
    .to(olds, { x: CX, y: CY, scale: .2, autoAlpha: 0, duration: 1, stagger: .12, ease: 'power3.in' }, .4)
    .to('.cr-nucleus', { scale: 1, autoAlpha: 1, duration: .8, ease: 'back.out(1.6)' }, 1.3)
    .call(step(1), null, 1.3)
    .call(step(2), null, 2.2);
  lines.forEach((l, i) => {
    const t = 2.2 + i * .35;
    tl.to(l, { strokeDashoffset: 0, duration: .45, ease: 'power1.in' }, t)
      .to(mods[i], { autoAlpha: 1, scale: 1, duration: .5, ease: 'back.out(1.7)' }, t + .4)
      .call(() => { mods[i].classList.add('hot'); setTimeout(() => mods[i].classList.remove('hot'), 600); }, null, t + .45);
  });
  tl.call(step(3), null, 4.7)
    .to(glines, { opacity: 1, duration: .5, stagger: .15 }, 4.7)
    .to(ghosts, { autoAlpha: 1, scale: 1, duration: .5, stagger: .15, ease: 'back.out(1.7)' }, 4.9)
    .call(() => sec.classList.add('live'), null, 5.6)
    .to({}, { duration: .4 });
  const mm = gsap.matchMedia();
  mm.add('(min-width: 901px)', () => {
    sec.classList.add('pinned');
    const st = ScrollTrigger.create({ trigger: '.core-stage', start: 'top top+=80', end: '+=1800', pin: true, scrub: .6, animation: tl,
      onLeaveBack: () => sec.classList.remove('live') });
    return () => { st.kill(); sec.classList.remove('pinned'); };
  });
  mm.add('(max-width: 900px)', () => {
    const st = ScrollTrigger.create({ trigger: '.core-stage', start: 'top 70%', once: true, onEnter: () => tl.play() });
    return () => st.kill();
  });
})();

/* Контакти: вкладки + поява стіни моніторів */
(() => {
  document.querySelectorAll('[data-tabs]').forEach((box) => {
    const tabs = Array.from(box.querySelectorAll('[role="tab"]'));
    const sel = (t, focus) => {
      tabs.forEach((x) => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; document.getElementById(x.getAttribute('aria-controls')).hidden = !on; });
      if (focus) t.focus();
      const p = document.getElementById(t.getAttribute('aria-controls'));
      if (window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches) gsap.fromTo(p, { y: 12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .45, ease: 'power3.out', clearProps: 'transform' });
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => sel(t));
      t.addEventListener('keydown', (e) => {
        const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (d) { e.preventDefault(); sel(tabs[(i + d + tabs.length) % tabs.length], true); }
      });
    });
  });
  const tiles = document.querySelectorAll('.ct-tile');
  if (!tiles.length || !window.gsap || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  gsap.from('.ct-hero .eyebrow, .ct-hero .lead, .ct-hero .ct-status', { y: 20, autoAlpha: 0, duration: .9, stagger: .1, ease: 'power3.out', delay: .3 });
  gsap.from('[data-words] .wi', { yPercent: 110, duration: 1.1, stagger: .06, ease: 'power4.out', delay: .15 });
  gsap.from(tiles, { y: 40, autoAlpha: 0, scale: .96, duration: 1, stagger: .08, ease: 'expo.out', delay: .5, clearProps: 'transform' });
})();
