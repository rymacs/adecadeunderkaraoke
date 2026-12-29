(() => {
  const MEASUREMENT_ID = 'G-6G0964V0Q4';
  const STORAGE_KEY = 'analytics-consent';

  const notice = document.getElementById('CookieNotice');
  const settingsBtn = document.getElementById('CookieSettings');
  let loaded = false;

  // Storage can be blocked by the browser; the notice then shows on every visit
  function readChoice() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  }

  function saveChoice(choice) {
    try {
      localStorage.setItem(STORAGE_KEY, choice);
    } catch {}
  }

  function enableAnalytics() {
    window[`ga-disable-${MEASUREMENT_ID}`] = false;
    if (loaded) {
      return;
    }
    loaded = true;

    window.dataLayer = window.dataLayer || [];
    // gtag.js expects the arguments object itself, not an array
    function gtag() {
      window.dataLayer.push(arguments);
    }
    gtag('js', new Date());
    gtag('config', MEASUREMENT_ID);

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
    document.head.append(script);
  }

  function disableAnalytics() {
    window[`ga-disable-${MEASUREMENT_ID}`] = true;

    // Remove cookies left from an earlier visit or an earlier "Accept"
    const expired = 'expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
    document.cookie.split('; ').forEach(cookie => {
      const name = cookie.split('=')[0];
      if (name === '_ga' || name.startsWith('_ga_')) {
        document.cookie = `${name}=; ${expired}`;
        document.cookie = `${name}=; ${expired}; domain=${location.hostname}`;
      }
    });
  }

  function applyChoice(choice) {
    if (choice === 'granted') {
      enableAnalytics();
    } else {
      disableAnalytics();
    }
    notice.hidden = choice === 'granted' || choice === 'denied';
  }

  function choose(choice) {
    saveChoice(choice);
    applyChoice(choice);
    settingsBtn.focus({ preventScroll: true });
  }

  document.getElementById('CookieAccept').addEventListener('click', () => choose('granted'));
  document.getElementById('CookieDecline').addEventListener('click', () => choose('denied'));
  settingsBtn.addEventListener('click', () => {
    notice.hidden = false;
    notice.focus();
  });

  // Fires when the choice changes in another tab; the key is null if storage was cleared
  window.addEventListener('storage', event => {
    if (event.key === STORAGE_KEY || event.key === null) {
      applyChoice(readChoice());
    }
  });

  new ResizeObserver(() => {
    document.documentElement.style.setProperty('--notice-height', `${notice.offsetHeight}px`);
  }).observe(notice);

  applyChoice(readChoice());
})();
