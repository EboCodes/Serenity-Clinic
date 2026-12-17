/* Serenity: renders from clinic-data.js (PRACTITIONERS, CLINIC_SERVICES, ACCEPTED_INSURANCE). */
(() => {
  const $ = (id) => document.getElementById(id);
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const byId = (id) => PRACTITIONERS.find((p) => p.id === id);
  const firstName = (p) => p.name.replace(/^Dr\.\s*/, 'Dr ').split(',')[0];

  $('year').textContent = new Date().getFullYear();

  // Hero arches: the four people
  $('hero-arches').innerHTML = PRACTITIONERS.map((p) =>
    `<li><img src="${esc(p.image)}" width="900" height="1215" alt="${esc(p.name)}, ${esc(p.title)}" fetchpriority="low"></li>`).join('');

  // Care menu
  $('service-menu').innerHTML = CLINIC_SERVICES.map((s) => {
    const p = byId(s.practitionerId);
    return `<li>
      <div><h3>${esc(s.title)}</h3><p class="with">With ${esc(firstName(p))}, ${esc(p.title.toLowerCase())}</p></div>
      <ul>${s.benefits.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
      <p class="price"><strong>${esc(s.price)}</strong><span>${esc(s.duration)}</span></p>
    </li>`;
  }).join('');

  // People
  $('people-list').innerHTML = PRACTITIONERS.map((p) => `<li>
      <div class="arch"><img src="${esc(p.image)}" width="900" height="1215" loading="lazy" alt="${esc(p.name)}"></div>
      <h3>${esc(p.name)}</h3>
      <p class="title">${esc(p.title)}</p>
      <p>${esc(p.bio)}</p>
      <p class="tags">${p.specialties.map(esc).join(' · ')}</p>
    </li>`).join('');

  // Booking form options
  $('f-service').innerHTML = CLINIC_SERVICES.map((s) => `<option value="${esc(s.title)}">${esc(s.title)} (${esc(s.duration)}, ${esc(s.price)})</option>`).join('');
  $('f-insurance').innerHTML = ACCEPTED_INSURANCE.map((i) => `<option>${esc(i)}</option>`).join('');
  $('insurance-list').textContent = ACCEPTED_INSURANCE.join(', ') + '.';

  // ── Matcher: three answers → first appointment and practitioner ──
  const matcher = $('matcher');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let current = null;

  function pick() {
    const f = new FormData(matcher);
    const goal = f.get('goal'), pref = f.get('pref');
    let serviceId = 'integrative-consult';
    if (goal === 'nutrition' || pref === 'nutrition') serviceId = 'nutrition-coaching';
    else if (goal === 'stress' || pref === 'mental') serviceId = 'mindfulness-cbt';
    else if (goal === 'pain' || pref === 'bodywork') serviceId = 'therapeutic-bodywork';
    return CLINIC_SERVICES.find((s) => s.id === serviceId);
  }

  function showMatch() {
    const s = pick();
    const p = byId(s.practitionerId);
    $('match-title').textContent = s.title;
    $('match-desc').textContent = s.description;
    $('match-with').textContent = `With ${firstName(p)}`;
    $('match-length').textContent = s.duration;
    $('match-price').textContent = s.price;
    const img = $('match-img');
    if (current !== p.id) {
      const swap = () => { img.src = p.image; img.alt = p.name; img.classList.remove('fading'); };
      if (reduce || current === null) swap(); else { img.classList.add('fading'); setTimeout(swap, 220); }
      current = p.id;
    }
    $('match-cta').dataset.service = s.title;
  }
  matcher.addEventListener('change', showMatch);
  showMatch();
  $('match-cta').addEventListener('click', () => { $('f-service').value = $('match-cta').dataset.service; });

  // ── Entrance ──
  const parts = [...document.querySelectorAll('.care-head, .menu > li, .start-intro, .matcher, .match, .people h2, .people-list > li, .request-intro, .form')];
  parts.forEach((el, i) => { el.classList.add('rise'); el.style.transitionDelay = `${(i % 4) * 70}ms`; });
  let ticking = false;
  const sweep = () => { ticking = false; parts.forEach((el) => { if (el.getBoundingClientRect().top < innerHeight * 0.92) el.classList.add('in'); }); };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(sweep); } }, { passive: true });
  addEventListener('hashchange', sweep);
  requestAnimationFrame(sweep);

  // ── Appointment request → Formspree ──
  const form = $('booking');
  const date = $('f-date');
  const now = new Date();
  date.min = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const checks = [
      [form.date, form.date.value && form.date.value >= date.min, 'a date from today onward'],
      [form.name, form.name.value.trim().length > 0, 'your name'],
      [form.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.value.trim()), 'a valid email'],
    ];
    checks.forEach(([el, ok]) => el.setAttribute('aria-invalid', String(!ok)));
    const missing = checks.filter(([, ok]) => !ok);
    const err = $('form-error');
    if (missing.length) {
      const w = missing.map((m) => m[2]);
      err.textContent = `Please add ${w.length > 1 ? `${w.slice(0, -1).join(', ')} and ${w.at(-1)}` : w[0]}.`;
      err.hidden = false; missing[0][0].focus(); return;
    }
    err.hidden = true;
    const btn = $('form-submit'); const status = $('form-status');
    btn.disabled = true; btn.textContent = 'Sending…'; status.textContent = '';
    try {
      const r = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!r.ok) throw new Error(String(r.status));
      form.reset();
      status.textContent = 'Request sent. The clinic will confirm your appointment by email.';
    } catch {
      status.textContent = 'That did not send. Please check your connection and try again.';
    } finally {
      btn.disabled = false; btn.textContent = 'Send request';
    }
  });
})();
