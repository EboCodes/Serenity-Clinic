/* Serenity (clinical): renders from clinic-data.js (PRACTITIONERS, CLINIC_SERVICES, ACCEPTED_INSURANCE). */
(() => {
  const $ = (id) => document.getElementById(id);
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const byId = (id) => PRACTITIONERS.find((p) => p.id === id);
  const svc = (id) => CLINIC_SERVICES.find((s) => s.id === id);
  const short = (p) => p.name.split(',')[0];
  const today = (() => { const n = new Date(); return new Date(n.getTime() - n.getTimezoneOffset() * 60000).toISOString().slice(0, 10); })();

  const flash = (el) => { el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); };
  $('year').textContent = new Date().getFullYear();
  const prices = CLINIC_SERVICES.map((s) => parseFloat(String(s.price).replace(/[^\d.]/g, ''))).filter((n) => !isNaN(n));
  if (prices.length) $('fact-from').textContent = '$' + Math.min(...prices);

  // Services table
  $('svc-rows').innerHTML = CLINIC_SERVICES.map((s) => {
    const p = byId(s.practitionerId);
    return `<tr>
      <td class="svc-name">${esc(s.title)}<small>${esc(s.benefits.join(' · '))}</small></td>
      <td>${esc(short(p))}<br><small style="color:var(--soft)">${esc(p.title)}</small></td>
      <td>${esc(s.duration)}</td>
      <td class="svc-price">${esc(s.price)}</td>
      <td><a href="#request" class="btn btn-sm btn-ghost" data-book="${esc(s.id)}">Book</a></td>
    </tr>`;
  }).join('');

  // Team (portraits appear only here)
  $('team-grid').innerHTML = PRACTITIONERS.map((p) => `<li>
      <div class="photo"><img src="${esc(p.image)}" width="640" height="800" loading="lazy" decoding="async" alt="${esc(p.name)}"></div>
      <h3>${esc(p.name)}</h3>
      <p class="t-role">${esc(p.title)}</p>
      <p class="t-exp">${esc(p.experience)}</p>
      <p class="t-tags">${esc(p.specialties.join(', '))}</p>
    </li>`).join('');

  // Portraits fade in once loaded; the stone tone shows until then
  document.querySelectorAll('#team-grid img').forEach((img) => {
    if (img.complete && img.naturalWidth) return;
    img.classList.add('loading');
    const done = () => img.classList.remove('loading');
    img.addEventListener('load', done, { once: true }); img.addEventListener('error', done, { once: true });
  });

  // Insurance
  $('ins-list').innerHTML = ACCEPTED_INSURANCE.map((i) => `<li>${esc(i)}</li>`).join('');

  // Selects
  const opts = CLINIC_SERVICES.map((s) => `<option value="${esc(s.id)}">${esc(s.title)}</option>`).join('');
  $('qb-service').innerHTML = opts;
  $('f-service').innerHTML = CLINIC_SERVICES.map((s) => `<option value="${esc(s.title)}">${esc(s.title)} (${esc(s.duration)}, ${esc(s.price)})</option>`).join('');
  $('f-insurance').innerHTML = ACCEPTED_INSURANCE.map((i) => `<option>${esc(i)}</option>`).join('');
  $('qb-date').min = today; $('f-date').min = today;

  // Quick-book panel: live summary, then hands off to the full request form
  function summary() {
    const s = svc($('qb-service').value); const p = byId(s.practitionerId);
    $('qb-with').textContent = short(p); $('qb-length').textContent = s.duration; $('qb-price').textContent = s.price;
    flash(document.querySelector('.qb-summary'));
  }
  $('qb-service').addEventListener('change', summary); summary();
  function goBook(serviceId, date) {
    const s = svc(serviceId);
    if (s) $('f-service').value = s.title;
    if (date) $('f-date').value = date;
    $('request').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    setTimeout(() => document.querySelector('#booking [name="name"]').focus({ preventScroll: true }), 450);
  }
  $('quickbook').addEventListener('submit', (e) => { e.preventDefault(); goBook($('qb-service').value, $('qb-date').value); });
  $('svc-rows').addEventListener('click', (e) => { const b = e.target.closest('[data-book]'); if (b) { e.preventDefault(); goBook(b.dataset.book); } });

  // Matcher
  const opts2 = [...document.querySelectorAll('.match-options [role="radio"]')];
  function pick(btn, focus) {
    opts2.forEach((b) => { b.setAttribute('aria-checked', b === btn); b.tabIndex = b === btn ? 0 : -1; });
    if (focus) btn.focus();
    const s = svc(btn.dataset.service); const p = byId(s.practitionerId);
    $('match-name').textContent = s.title;
    $('match-meta').textContent = `with ${short(p)}, ${s.duration}, ${s.price}`;
    $('match-book').dataset.book = s.id;
    flash(document.querySelector('.match-result'));
  }
  opts2.forEach((b, i) => {
    b.addEventListener('click', () => pick(b));
    b.addEventListener('keydown', (e) => {
      const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return;
      e.preventDefault(); pick(opts2[(i + d + opts2.length) % opts2.length], true);
    });
  });
  pick(opts2[0]);
  $('match-book').addEventListener('click', (e) => { e.preventDefault(); goBook($('match-book').dataset.book); });

  // In-page links: scroll by script so they also work inside embedded previews
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented) return;
    const t = document.getElementById(a.getAttribute('href').slice(1));
    if (!t) return;
    e.preventDefault();
    t.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });

  // Request form → Formspree
  const form = $('booking');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const checks = [
      [form.date, form.date.value && form.date.value >= today, 'a date from today onward'],
      [form.name, form.name.value.trim().length > 0, 'your name'],
      [form.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.value.trim()), 'a valid email'],
    ];
    checks.forEach(([el, ok]) => el.setAttribute('aria-invalid', String(!ok)));
    const missing = checks.filter(([, ok]) => !ok);
    if (missing.length) {
      const w = missing.map((m) => m[2]);
      $('form-error').textContent = `Please add ${w.length > 1 ? `${w.slice(0, -1).join(', ')} and ${w.at(-1)}` : w[0]}.`;
      $('form-error').hidden = false; missing[0][0].focus(); return;
    }
    $('form-error').hidden = true;
    const btn = $('form-submit'); btn.disabled = true; btn.textContent = 'Sending…'; $('form-status').textContent = '';
    try {
      const r = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!r.ok) throw new Error(String(r.status));
      form.reset(); $('form-status').textContent = 'Request sent. We will email you a confirmed time within one working day.';
    } catch { $('form-status').textContent = 'That did not send. Please check your connection and try again.'; }
    finally { btn.disabled = false; btn.textContent = 'Send request'; }
  });
})();
