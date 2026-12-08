// Meta (Facebook/Instagram) Pixel. Kept as a same-origin file so the strict CSP needs no 'unsafe-inline'.
// metaPixelId comes from the ODIVON_META_PIXEL_ID build variable (scripts/write-version.mjs); when it is empty nothing is loaded and window.fbq stays undefined.
(function () {
  var id = (window.__ODIVON_CONFIG__ || {}).metaPixelId;
  if (!id || window.fbq) return;

  var fbq = function () {
    fbq.callMethod ? fbq.callMethod.apply(fbq, arguments) : fbq.queue.push(arguments);
  };
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = '2.0';
  fbq.queue = [];
  window.fbq = window._fbq = fbq;

  var script = document.createElement('script');
  script.async = true;
  script.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.appendChild(script);

  fbq('init', String(id));
  fbq('track', 'PageView');

  // SPA navigation: Angular uses history.pushState, so count those as page views too.
  var lastPath = location.pathname;
  function onNavigate() {
    if (location.pathname === lastPath) return;
    lastPath = location.pathname;
    fbq('track', 'PageView');
  }
  var push = history.pushState;
  history.pushState = function () {
    var result = push.apply(this, arguments);
    onNavigate();
    return result;
  };
  window.addEventListener('popstate', onNavigate);
})();
