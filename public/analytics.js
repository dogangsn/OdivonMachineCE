// Google Analytics 4 (gtag.js). Kept as a same-origin file so the strict CSP needs no 'unsafe-inline'.
// SPA page views are sent automatically by GA4 enhanced measurement (browser history changes).
window.dataLayer = window.dataLayer || [];
function gtag() {
  window.dataLayer.push(arguments);
}
window.gtag = gtag;
// The password page's address carries a one-time code: nothing is measured there.
if (window.location.pathname.startsWith('/sifre-belirle')) window['ga-disable-G-Z68HVJGM94'] = true;
gtag('js', new Date());
gtag('config', 'G-Z68HVJGM94', { anonymize_ip: true });
