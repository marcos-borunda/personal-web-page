'use strict';

(() => {
  // The public GA4 web stream ID belongs here. No Google tag loads without it.
  const measurementId = 'G-S3BYFZ14WJ';
  if (!/^G-[A-Z0-9]+$/.test(measurementId) || location.hostname !== 'marcosborunda.com') return;

  const lang = document.documentElement.lang;
  const es = lang === 'es';
  const key = 'mb-ga-consent-v1';
  const choice = document.createElement('button');
  choice.className = 'preferences';
  choice.textContent = es ? 'Preferencias de analítica' : 'Analytics preferences';
  document.querySelector('footer').append(choice);

  const panel = document.createElement('aside');
  panel.className = 'analytics-panel';
  panel.setAttribute('aria-label', choice.textContent);
  const explanation = document.createElement('p');
  explanation.textContent = es
    ? 'Usamos Cloudflare para medir visitas sin cookies. ¿Permites también cookies de Google Analytics para entender qué servicios consultas y qué botones usas? Puedes cambiar tu elección al pie de la página.'
    : 'We use Cloudflare to count visits without cookies. May we also use Google Analytics cookies to understand which services you view and buttons you use? You can change your choice in the footer.';
  panel.append(explanation);
  document.body.append(panel);
  const accept = document.createElement('button');
  const decline = document.createElement('button');
  accept.textContent = es ? 'Aceptar' : 'Accept';
  decline.textContent = es ? 'Rechazar' : 'Decline';
  panel.append(accept, decline);
  choice.onclick = () => { panel.hidden = false; decline.focus(); };

  let active = false;
  function enable() {
    if (active) return;
    active = true;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag('consent', 'default', {
      analytics_storage: 'granted', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    });
    gtag('js', new Date());
    gtag('config', measurementId, {
      allow_google_signals: false, allow_ad_personalization_signals: false,
      page_location: location.origin + location.pathname
    });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
    document.head.append(script);

    const track = (name, params = {}) => gtag('event', name, { page_language: lang, ...params });
    const click = (selector, name) => document.querySelector(selector)
      .addEventListener('click', () => track(name));
    click('#whatsapp', 'click_whatsapp');
    click('#save-contact', 'save_contact');
    click('.hero a[href="#contact"]', 'click_hablemos');
    const other = document.querySelector('.languages a:not([aria-current])');
    other.addEventListener('click', () => track('language_change', { target_language: other.lang }));

    if ('IntersectionObserver' in window) {
      const seen = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.intersectionRatio < 0.5) continue;
          track('view_service', { service_name: entry.target.dataset.service });
          seen.unobserve(entry.target);
        }
      }, { threshold: 0.5 });
      document.querySelectorAll('[data-service]').forEach(node => seen.observe(node));
    }
  }

  function decide(allowed) {
    try { localStorage.setItem(key, allowed ? 'yes' : 'no'); } catch {}
    panel.hidden = true;
    if (allowed) enable();
    else if (active) {
      window['ga-disable-' + measurementId] = true;
      for (const pair of document.cookie.split(';')) {
        const name = pair.split('=')[0].trim();
        if (name === '_ga' || name === '_ga_' + measurementId.slice(2)) {
          document.cookie = name + '=; Max-Age=0; Path=/; Domain=marcosborunda.com';
          document.cookie = name + '=; Max-Age=0; Path=/';
        }
      }
      location.reload();
    }
  }
  accept.onclick = () => decide(true);
  decline.onclick = () => decide(false);
  let saved;
  try { saved = localStorage.getItem(key); } catch {}
  panel.hidden = saved === 'yes' || saved === 'no';
  if (saved === 'yes') enable();
})();
