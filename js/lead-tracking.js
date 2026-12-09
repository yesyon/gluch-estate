// Sends lead-click events to Google Tag Manager (dataLayer).
// Events: whatsapp_click, email_click, phone_click
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href]');
  if (!a) return;
  var href = a.getAttribute('href') || '';
  var ev = null;
  if (/wa\.me|whatsapp/i.test(href)) ev = 'whatsapp_click';
  else if (/^mailto:/i.test(href)) ev = 'email_click';
  else if (/^tel:/i.test(href)) ev = 'phone_click';
  if (!ev) return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: ev, link_url: href, page_path: location.pathname });
}, true);
