/* Veillance — Request a Callback widget
   Injects a floating button + modal on every page it's loaded on.
   Any element with class "cb-trigger" also opens the modal.
   Submits to process-quote.php with form_type=callback (same engine as the quote form). */
(function () {
  if (window.__cbInit) return; window.__cbInit = true;

  var phoneIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.8 2z"/></svg>';

  var html =
    '<button class="cb-fab" id="cbOpen" type="button" aria-label="Request a callback">' + phoneIcon + '<span>Request a Callback</span></button>' +
    '<div class="cb-overlay" id="cbOverlay" aria-hidden="true">' +
      '<div class="cb-modal" role="dialog" aria-modal="true" aria-labelledby="cbTitle">' +
        '<button class="cb-close" id="cbClose" type="button" aria-label="Close">&times;</button>' +
        '<h3 id="cbTitle">Request a Callback</h3>' +
        '<p class="cb-sub">Leave your number and we\'ll call you back — usually the same day.</p>' +
        '<form id="cbForm" action="process-quote.php" method="post">' +
          '<input type="hidden" name="form_type" value="callback">' +
          '<input type="checkbox" name="botcheck" style="display:none" tabindex="-1" autocomplete="off">' +
          '<div class="cb-field"><label>Name <span>*</span></label><input type="text" name="name" required placeholder="Your full name"></div>' +
          '<div class="cb-field"><label>Phone <span>*</span></label><input type="tel" name="phone" required placeholder="620-000-0000"></div>' +
          '<div class="cb-field"><label>Email <span class="opt">(optional)</span></label><input type="email" name="email" placeholder="you@email.com"></div>' +
          '<div class="cb-field"><label>Reason for callback <span>*</span></label><textarea name="reason" required placeholder="What can we help you with?"></textarea></div>' +
          '<button type="submit" class="btn btn-primary" id="cbSubmit" style="width:100%">Request Callback</button>' +
          '<div class="cb-success" id="cbSuccess" style="display:none">✓ Thanks — we\'ll call you back shortly.</div>' +
          '<p class="cb-privacy">Your details are used only to return your call. We never sell or share your information, and we don\'t use it for marketing, unsolicited proposals, or telemarketing.</p>' +
        '</form>' +
      '</div>' +
    '</div>';

  var holder = document.createElement('div');
  holder.innerHTML = html;
  document.body.appendChild(holder);

  var ov = document.getElementById('cbOverlay'),
      cl = document.getElementById('cbClose'),
      f  = document.getElementById('cbForm'),
      sb = document.getElementById('cbSubmit'),
      sc = document.getElementById('cbSuccess');

  function show() { ov.classList.add('on'); ov.setAttribute('aria-hidden', 'false'); }
  function hide() { ov.classList.remove('on'); ov.setAttribute('aria-hidden', 'true'); }

  document.getElementById('cbOpen').addEventListener('click', show);
  cl.addEventListener('click', hide);
  ov.addEventListener('click', function (e) { if (e.target === ov) hide(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hide(); });

  // any element with class cb-trigger opens the modal
  document.querySelectorAll('.cb-trigger').forEach(function (b) {
    b.addEventListener('click', function (e) { e.preventDefault(); show(); });
  });

  f.addEventListener('submit', function (e) {
    e.preventDefault();
    sb.textContent = 'Sending…'; sb.disabled = true;
    fetch('process-quote.php', { method: 'POST', headers: { 'X-Requested-With': 'XMLHttpRequest' }, body: new FormData(f) })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (res && res.success) {
          f.style.display = 'none'; sc.style.display = 'block';
          setTimeout(function () { hide(); f.reset(); f.style.display = ''; sc.style.display = 'none'; sb.textContent = 'Request Callback'; sb.disabled = false; }, 2600);
        } else {
          sb.textContent = 'Request Callback'; sb.disabled = false;
          alert((res && res.message) ? res.message : 'Something went wrong. Please call 620-874-8375.');
        }
      })
      .catch(function () { sb.textContent = 'Request Callback'; sb.disabled = false; alert('Something went wrong. Please call 620-874-8375.'); });
  });
})();
