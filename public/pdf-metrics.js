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
    if (started || !paths.includes(event.data)) return;
    started = true;
    window.dataLayer = [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag('consent', 'default', {
      analytics_storage: 'granted', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    });
    gtag('js', new Date());
    gtag('config', id, {
      cookie_domain: 'none', cookie_prefix: 'spdf', cookie_flags: 'SameSite=Lax;Secure',
      page_location: site + event.data, page_title: 'SecurePDF ' + event.data,
      page_referrer: '', allow_google_signals: false, allow_ad_personalization_signals: false
    });
    const tag = document.createElement('script');
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    tag.async = true;
    document.head.appendChild(tag);
  });
})();
