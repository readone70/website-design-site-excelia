/* Excelia Studio: shared nav, footer and interactions.
   Edit the links / contact details once here and every page updates. */
(() => {
  const CONTACT = {
    whatsapp: 'https://wa.link/ja0uin',
    email: 'hello@exceliastudio.com',      // TODO: your real studio email
    linkedin: '#',                          // TODO: your LinkedIn URL
    instagram: '#',                         // TODO
    x: '#',                                 // TODO
    timezone: 'Africa/Lagos'                // TODO: change if you're elsewhere
  };
  const PAGES = [['index.html', 'Home'], ['work.html', 'Work'], ['about.html', 'About'], ['services.html', 'Services'], ['contact.html', 'Contact']];

  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const page = document.body.dataset.page || 'index';

  /* ---------- NAV ---------- */
  const links = PAGES.filter(p => p[0] !== 'index.html' && p[0] !== 'contact.html')
    .map(([href, label]) => `<a href="${href}"${href.startsWith(page) ? ' class="active"' : ''}>${label}</a>`).join('');
  document.body.insertAdjacentHTML('afterbegin', `
<header class="nav" id="nav"><div class="wrap">
  <a href="index.html" class="logo" aria-label="Excelia Studio home"><img src="https://www.exceliastudio.com/images/excelia-logo-light.svg" alt="Excelia Studio"></a>
  <nav class="nav-links" aria-label="Primary">${links}</nav>
  <div class="nav-right">
    <a class="btn btn-dark magnetic" href="contact.html">Let's talk <span class="arr">→</span></a>
    <button class="menu-btn" id="menuBtn" aria-label="Menu" aria-expanded="false"><span></span></button>
  </div>
</div></header>
<div class="mobile-menu" id="mobileMenu">${PAGES.map(([h, l]) => `<a href="${h}"${h.startsWith(page) ? ' class="active"' : ''}>${l}</a>`).join('')}</div>`);

  const nav = $('#nav');
  const onScroll = () => nav.classList.toggle('scrolled', scrollY > 10);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  $('#menuBtn').onclick = () => { const o = document.body.classList.toggle('menu-open'); $('#menuBtn').setAttribute('aria-expanded', o); };

  /* ---------- FOOTER ---------- */
  const big = page === 'contact' ? '' : `
    <div class="f-top rv"><span class="avatar">R</span><div class="mono">Ridwan · Excelia Studio<br><span style="color:#c9c9cf">Usually replies within a day</span></div></div>
    <h2 class="rv">Let's create<br>something <em>great.</em></h2>
    <div class="f-line"><a class="big-cta magnetic" href="contact.html">Get in<br>touch →</a></div>
    <div class="f-pills rv">
      <a class="btn" href="mailto:${CONTACT.email}">${CONTACT.email}</a>
      <a class="btn" href="${CONTACT.whatsapp}" target="_blank" rel="noopener">WhatsApp</a>
    </div>`;
  document.body.insertAdjacentHTML('beforeend', `
<footer class="footer"${page === 'contact' ? ' style="padding-top:40px"' : ''}><div class="wrap">${big}
  <div class="f-bottom"${page === 'contact' ? ' style="margin-top:0;border-top:0"' : ''}>
    <div><span class="mono">Studio</span><span>© ${new Date().getFullYear()} Excelia Studio</span></div>
    <div><span class="mono">Local time</span><span id="clock">—</span></div>
    <div><span class="mono">Pages</span><div class="links">${PAGES.slice(1).map(([h, l]) => `<a href="${h}">${l}</a>`).join('')}</div></div>
    <div><span class="mono">Socials</span><div class="links"><a href="${CONTACT.linkedin}">LinkedIn</a><a href="${CONTACT.instagram}">Instagram</a><a href="${CONTACT.x}">X</a></div></div>
  </div>
</div></footer>`);

  const clock = $('#clock');
  const tick = () => clock.textContent = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: CONTACT.timezone, timeZoneName: 'short' }).format(new Date());
  tick(); setInterval(tick, 30000);

  requestAnimationFrame(() => document.body.classList.add('loaded'));

  /* ---------- AUDIENCE SWITCH (home) ---------- */
  const aud = $('.aud');
  if (aud) {
    const pill = $('.pill', aud), btns = $$('button', aud);
    const setAud = (v, save = true) => {
      document.body.dataset.aud = v;
      btns.forEach(b => b.setAttribute('aria-pressed', b.dataset.aud === v));
      const on = btns.find(b => b.dataset.aud === v);
      pill.style.width = on.offsetWidth + 'px';
      pill.style.transform = `translateX(${on.offsetLeft - 4}px)`;
      if (save) try { localStorage.setItem('excelia-aud', v); } catch (e) {}
    };
    btns.forEach(b => b.onclick = () => setAud(b.dataset.aud));
    const q = new URLSearchParams(location.search).get('for');
    let init = q === 'hire' || q === 'client' ? q : null;
    try { init = init || localStorage.getItem('excelia-aud'); } catch (e) {}
    document.fonts.ready.then(() => setAud(init || 'client', false));
    addEventListener('resize', () => setAud(document.body.dataset.aud, false));
  }

  /* ---------- ROTATORS ---------- */
  const rotate = (els, ms, outCls) => {
    if (reduce || els.length < 2) return; let i = 0;
    setInterval(() => {
      const c = els[i]; c.classList.remove('on');
      if (outCls) { c.classList.add(outCls); setTimeout(() => c.classList.remove(outCls), 800); }
      i = (i + 1) % els.length; els[i].classList.add('on');
      const n = $('.reel-count'); if (n && els[0].tagName === 'FIGURE') n.textContent = String(i + 1).padStart(2, '0') + ' / ' + String(els.length).padStart(2, '0');
    }, ms);
  };
  rotate($$('.swap > span'), 2400, 'out');
  rotate($$('.reel figure'), 3400);

  /* ---------- REVEAL + COUNTERS ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in'); io.unobserve(e.target);
    const n = e.target.querySelector('[data-count]');
    if (n) { const end = +n.dataset.count, t0 = performance.now();
      const step = t => { const p = Math.min((t - t0) / 1200, 1); n.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step); }
  }), { threshold: .1, rootMargin: '0px 0px -30px 0px' });
  $$('.rv').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 60 + 'ms'; io.observe(el); });

  /* ---------- MAGNETIC ---------- */
  if (matchMedia('(hover:hover)').matches) $$('.magnetic').forEach(el => {
    el.addEventListener('mousemove', e => { const r = el.getBoundingClientRect(); el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px, ${(e.clientY - r.top - r.height / 2) * .35}px)`; });
    el.addEventListener('mouseleave', () => el.style.transform = '');
  });

  /* ---------- TESTIMONIALS ---------- */
  const qs = $$('.q'), dots = $('#qDots');
  if (qs.length && dots) {
    let qi = 0, qt;
    qs.forEach((_, i) => { const d = document.createElement('button'); d.setAttribute('aria-label', 'Testimonial ' + (i + 1)); d.onclick = () => go(i); dots.appendChild(d); });
    const go = i => {
      qi = (i + qs.length) % qs.length;
      qs.forEach((q, j) => q.classList.toggle('on', j === qi));
      $$('button', dots).forEach((d, j) => d.classList.toggle('on', j === qi));
      clearInterval(qt); if (!reduce) qt = setInterval(() => go(qi + 1), 7000);
    };
    $('#qPrev').onclick = () => go(qi - 1); $('#qNext').onclick = () => go(qi + 1); go(0);
  }

  /* ---------- WORK FILTERS ---------- */
  const filters = $('.filters');
  if (filters) {
    const cards = $$('.work-grid .card');
    $$('button', filters).forEach(b => {
      const f = b.dataset.f;
      const count = f === 'all' ? cards.length : cards.filter(c => c.dataset.type.includes(f)).length;
      b.insertAdjacentHTML('beforeend', `<sup>${count}</sup>`);
      b.onclick = () => {
        $$('button', filters).forEach(x => x.classList.toggle('on', x === b));
        cards.forEach(c => c.classList.toggle('hide', f !== 'all' && !c.dataset.type.includes(f)));
      };
    });
  }

  /* ---------- CONTACT FORM → email draft ---------- */
  const form = $('#contactForm');
  if (form) form.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(form);
    const body = [`Hi Ridwan,`, ``, d.get('message') || '', ``, `Name: ${d.get('name')}`, `Company: ${d.get('company') || '—'}`, `I'm: ${d.get('who')}`, `Interested in: ${d.getAll('need').join(', ') || '—'}`, `Budget: ${d.get('budget') || '—'}`].join('\n');
    location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent('New enquiry from ' + d.get('name'))}&body=${encodeURIComponent(body)}`;
  });
})();
