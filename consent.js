/* Local previews never load the external tag. */
document.addEventListener('DOMContentLoaded', () => {
  const id = 'G-YCQEE5VXBC';
  const preview = ['localhost', '127.0.0.1'].includes(location.hostname);
  if (!preview && (location.origin !== 'https://teopath.com' || !/^G-[A-Z0-9]+$/.test(id))) return;
  const lang = document.documentElement.lang.split('-')[0];
  const home = { en: '/', hu: '/hu/', ro: '/ro/' }[lang];
  if (!home) return;
  const main = location.pathname === home;
  const [title, detail, no, yes, privacy, demo, active, inactive, failed] = {
    hu: ['Sütibeállítások', 'Engedélyezed, hogy a Google Analytics sütikkel mérjem az oldallátogatásokat és a kapcsolatfelvételi gombokra érkező kattintásokat? Az oldal mérés nélkül is működik. Döntésedet a láblécben bármikor módosíthatod.', 'Elutasítom', 'Elfogadom', 'Adatkezelési tájékoztató', 'Helyi próba · Nincs adatküldés a Google felé.', 'Engedélyezve', 'Elutasítva', 'A döntést nem sikerült menteni. A mérés kikapcsolva marad.'],
    en: ['Cookie settings', 'May I use Google Analytics cookies to count page visits and clicks on contact buttons? The site works without analytics. You can change your choice in the footer at any time.', 'Reject', 'Accept', 'Privacy notice', 'Local preview · No data is sent to Google.', 'Allowed', 'Declined', 'Unable to save your choice. Analytics will stay off.'],
    ro: ['Setări cookie', 'Îmi permiți să folosesc module cookie Google Analytics pentru a măsura vizitele pe site și clicurile pe butoanele de contact? Site-ul funcționează și fără analiză. Poți schimba oricând opțiunea în subsolul paginii.', 'Refuz', 'Accept', 'Nota de informare', 'Test local · Nu se trimit date către Google.', 'Permis', 'Refuzat', 'Opțiunea nu a putut fi salvată. Analiza rămâne dezactivată.']
  }[lang];
  const storage = 'teopath-consent-v1' + (preview ? '-demo' : '');
  const duration = 180 * 86400;
  function read() {
    try {
      const item = JSON.parse(localStorage.getItem(storage));
      if (item && item.until <= Date.now()) localStorage.removeItem(storage);
      if (item?.until > Date.now() && typeof item.allow === 'boolean') return item.allow;
    } catch { /* Storage unavailable: default to off. */ }
    return null;
  }
  const section = document.getElementById('analytics');
  if (section) {

    if (preview) {
      const note = document.createElement('strong');
      note.textContent = demo;
      section.querySelector('h2').after(note);
    }
    if (location.hash === '#analytics') section.scrollIntoView();
  }
  const footer = document.querySelector('footer');
  if (!footer) return;
  const open = document.createElement('button');
  open.type = 'button';
  open.textContent = title;
  open.style.cssText = 'display:inline-block;background:none;color:inherit;text-decoration:underline;border:0;cursor:pointer;font:inherit;min-height:44px';
  footer.append(open);
  const dialog = document.createElement('dialog');
  dialog.setAttribute('aria-labelledby', 'cookie-title');
  dialog.innerHTML = `<style>
    #tp-cookies{box-sizing:border-box;width:min(92vw,29rem);max-height:88dvh;overflow:auto;padding:clamp(18px,5vw,32px);border:1px solid #d6bc92;border-radius:20px;background:#fffcf6;color:#203e39;font:1rem/1.55 system-ui;box-shadow:0 12px 50px #173a3426;margin:auto}
    #tp-cookies::backdrop{background:#173a3459}
    #tp-cookies h2{font:1.75rem/1.15 Georgia,serif;margin:0 0 12px;color:inherit}
    #tp-cookies a{color:inherit;text-decoration:underline}
    #tp-cookies div{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}
    #tp-cookies button{display:block;margin:0;flex:1 1 7rem;min-height:46px;padding:8px;border:0;border-radius:24px;color:white;background:#254b43;font:inherit;cursor:pointer}
    #tp-cookies button:hover{background:#173630}
    #tp-cookies :focus-visible{outline:3px solid #a66321;outline-offset:3px}
  </style><h2 id="cookie-title">${title}</h2>${preview ? '<strong>' + demo + '</strong>' : ''}
  <p>${detail}</p><a href="${home}privacy/#analytics">${privacy}</a>
  <p role="status"></p><div><button>${no}</button><button>${yes}</button></div>`;
  dialog.id = 'tp-cookies';
  document.body.append(dialog);
  const status = dialog.querySelector('[role=status]');
  function show() {
    const current = read();
    status.textContent = current === null ? '' : current ? active : inactive;
    dialog.showModal();
  }
  open.onclick = show;
  dialog.querySelector('a').onclick = () => dialog.close();
  const disable = 'ga-disable-' + id;
  let running = false;
  function stop() {
    window[disable] = true;
    for (const pair of document.cookie.split(';')) {
      const name = pair.split('=')[0].trim();
      if (/^_ga(?:_|$)/.test(name)) {
        document.cookie = name + '=; Max-Age=0; Path=/';
        document.cookie = name + '=; Max-Age=0; Path=/; Domain=' + location.hostname;
      }
    }
    if (running) location.reload();
  }
  function start() {
    if (!main || running || read() !== true) return;
    running = true;
    const expiry = setInterval(() => {
      if (read() !== true) {
        clearInterval(expiry);
        stop();
      }
    }, 30000);
    window[disable] = false;
    window.dataLayer = window.dataLayer || [];
    function tag() { window.dataLayer.push(arguments); }
    tag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied' });
    const page = {page_location: 'https://teopath.com' + home, page_title: 'TeoPath ' + lang, page_referrer: ''};
    const config = {
      ...page, send_page_view: false,
      ignore_referrer: true,
      allow_google_signals: false, allow_ad_personalization_signals: false,
      cookie_expires: duration, cookie_update: false, cookie_domain: location.hostname
    };
    tag('set', config);
    tag('js', new Date());
    tag('config', id || 'LOCAL', { ...config });
    tag('event', 'page_view', { ...page, site_language: lang });
    document.addEventListener('click', event => {
      if (read() !== true) return;
      if (event.target.closest('a[href^="https://wa.me/"],a[href^="mailto:"]')) {
        tag('event', 'contact_click', { ...page, site_language: lang });
      }
    }, true);
    if (preview) return;
    const script = document.createElement('script');
    script.referrerPolicy = 'no-referrer';
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
  }
  dialog.querySelectorAll('button').forEach((button, index) => {
    button.onclick = () => {
      const allow = index === 1;
      try {
        localStorage.setItem(storage, JSON.stringify({ allow, until: Date.now() + duration * 1000 }));
      } catch {
        status.textContent = failed;
        stop();
        return;
      }
      dialog.close();
      if (allow) start();
      else stop();
    };
  });
  function sync() {
    if (read() === true) start();
    else if (running) stop();
  }
  window.addEventListener('storage', sync);
  window.addEventListener('pageshow', sync);
  document.addEventListener('visibilitychange', sync);
  if (main && read() === null) show();
  else sync();
});
