// Sends lead-click events to Google Analytics (GA4).
// Events: whatsapp_click, email_click, phone_click
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href]');
  if (!a) return;
  var href = a.getAttribute('href') || '';
  var ev = null;
  if (/wa\.me|whatsapp/i.test(href)) ev = 'whatsapp_click';
  else if (/^mailto:/i.test(href)) ev = 'email_click';
  else if (/^tel:/i.test(href)) ev = 'phone_click';
  if (!ev || typeof gtag !== 'function') return;
  gtag('event', ev, { link_url: href, transport_type: 'beacon' });
}, true);
