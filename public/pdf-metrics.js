// Keep the Google tag outside the SecurePDF origin and its document storage.
(() => {
  const site = 'https://pdf.despical.dev';
  const id = 'G-5KVM0DMC8M';
  const paths = ['/', '/security', '/privacy', '/terms', '/pwned'];
  let started = false;
  if (window.parent === window) return;
  window.addEventListener('message', event => {
    if (event.source !== window.parent || event.origin !== site) return;
    if (event.data === 'disable') {
      window['ga-disable-' + id] = true;
      for (const cookie of document.cookie.split(';')) {
        const name = cookie.trim().split('=')[0];
        if (name.startsWith('spdf_')) document.cookie = name + '=; Path=/; Max-Age=0; Secure';
      }
      window.parent.postMessage('disabled', site);
      return;
    }
    // Legacy clients sent the bare path only after an explicit opt-in.
    const legacy = typeof event.data === 'string';
    const path = legacy ? event.data : event.data?.path;
    if (started || !paths.includes(path)) return;
    const storage = legacy || event.data.cookies === true ? 'granted' : 'denied';
    started = true;
    // Some automatic GA events read the current document instead of the
    // config overrides. Mirror only the allowlisted path inside this frame.
    const page = site + path;
    history.replaceState(null, '', path);
    document.title = 'SecurePDF ' + path;
    window.dataLayer = [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag('consent', 'default', {
      analytics_storage: storage, ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    });
    gtag('js', new Date());
    gtag('set', {page_location: page, page_title: document.title, page_referrer: ''});
    gtag('config', id, {
      cookie_domain: 'none', cookie_prefix: 'spdf', cookie_flags: 'SameSite=Lax;Secure',
      page_location: page, page_title: document.title,
      page_referrer: '', allow_google_signals: false, allow_ad_personalization_signals: false
    });
    const tag = document.createElement('script');
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    tag.async = true;
    document.head.appendChild(tag);
  });
})();
