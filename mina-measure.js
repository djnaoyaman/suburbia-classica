/* MINA Official • 2026-12-28. One explicitly opted-in stream, no automatic page views. */
(() => {
  'use strict';
  const host = 'https://djnaoyaman.github.io';
  const measurement = 'G-H8FLV1B8H1';
  const container = 'GTM-5C8NB8QH';
  const site = 'suburbia_classica', category = 'music', group = 'music_guide';
  // Fixed public paths only. Keep this list in sync with the published edition.
  const pages = new Set(["/suburbia-classica/", "/suburbia-classica/songs/index.html", "/suburbia-classica/timeline.html", "/suburbia-classica/about.html", "/suburbia-classica/profile.html", "/suburbia-classica/songs/fur-elise.html", "/suburbia-classica/songs/moonlight.html", "/suburbia-classica/songs/tristesse.html", "/suburbia-classica/songs/fantaisie-impromptu.html", "/suburbia-classica/songs/nocturne-9-2.html", "/suburbia-classica/songs/raindrop.html", "/suburbia-classica/songs/clair-de-lune.html", "/suburbia-classica/songs/gymnopedie-1.html", "/suburbia-classica/songs/traumerei.html", "/suburbia-classica/songs/liebestraum-3.html", "/suburbia-classica/songs/flaxen-hair.html", "/suburbia-classica/songs/arabesque-1.html", "/suburbia-classica/songs/prelude-bwv846.html", "/suburbia-classica/songs/pavane.html", "/suburbia-classica/songs/nocturne-20.html", "/suburbia-classica/songs/pathetique-2.html", "/suburbia-classica/songs/k331-1.html", "/suburbia-classica/songs/prelude-7.html", "/suburbia-classica/songs/brahms-waltz-15.html", "/suburbia-classica/songs/mendelssohn-spring-song.html", "/suburbia-classica/songs/goldberg-aria.html", "/suburbia-classica/songs/reverie.html", "/suburbia-classica/songs/gnossienne-1.html", "/suburbia-classica/songs/waltz-64-2.html", "/suburbia-classica/songs/waltz-69-1.html", "/suburbia-classica/songs/tchaikovsky-october.html", "/suburbia-classica/songs/k310-2.html", "/suburbia-classica/songs/schubert-impromptu-90-3.html", "/suburbia-classica/songs/brahms-op118-2.html", "/suburbia-classica/songs/canon.html", "/suburbia-classica/songs/air-g-string.html", "/suburbia-classica/songs/jesu-joy.html", "/suburbia-classica/songs/rach-pc2-2.html", "/suburbia-classica/songs/schubert-ave-maria.html", "/suburbia-classica/songs/liebesgruss.html", "/suburbia-classica/songs/vocalise.html", "/suburbia-classica/songs/brahms-lullaby.html", "/suburbia-classica/songs/mozart-pc21-2.html", "/suburbia-classica/songs/faure-apres-un-reve.html", "/suburbia-classica/songs/paganini-var18.html", "/suburbia-classica/songs/solveigs-song.html", "/suburbia-classica/songs/beethoven-5.html", "/suburbia-classica/songs/beethoven-9.html", "/suburbia-classica/songs/vivaldi-spring.html", "/suburbia-classica/songs/largo-new-world.html", "/suburbia-classica/songs/bolero.html", "/suburbia-classica/songs/pomp-circumstance-1.html", "/suburbia-classica/songs/eine-kleine.html", "/suburbia-classica/songs/pictures.html", "/suburbia-classica/songs/le-cygne.html", "/suburbia-classica/songs/jupiter.html", "/suburbia-classica/songs/toccata-fugue-dm.html", "/suburbia-classica/songs/farandole.html", "/suburbia-classica/songs/carmen-prelude.html", "/suburbia-classica/songs/cavalleria-intermezzo.html", "/suburbia-classica/songs/barber-adagio.html", "/suburbia-classica/songs/nessun-dorma.html", "/suburbia-classica/songs/brindisi.html", "/suburbia-classica/songs/habanera.html", "/suburbia-classica/songs/orpheus-overture.html", "/suburbia-classica/songs/william-tell-overture.html", "/suburbia-classica/songs/queen-of-night.html", "/suburbia-classica/songs/toreador.html", "/suburbia-classica/songs/figaro-letter-duet.html", "/suburbia-classica/songs/flower-duet.html", "/suburbia-classica/songs/o-mio-babbino.html", "/suburbia-classica/songs/lascia-ch-io-pianga.html", "/suburbia-classica/songs/rojo-no-tsuki.html", "/suburbia-classica/songs/heidenroslein.html", "/suburbia-classica/songs/ave-verum-corpus.html", "/suburbia-classica/songs/erlkonig.html", "/suburbia-classica/songs/caccini-ave-maria.html", "/suburbia-classica/songs/faure-pie-jesu.html", "/suburbia-classica/songs/verdi-dies-irae.html"]);
  const tracks = new Set(["air-g-string", "arabesque-1", "ave-verum-corpus", "barber-adagio", "beethoven-5", "beethoven-9", "bolero", "brahms-lullaby", "brahms-op118-2", "brahms-waltz-15", "brindisi", "caccini-ave-maria", "canon", "carmen-prelude", "cavalleria-intermezzo", "clair-de-lune", "eine-kleine", "erlkonig", "fantaisie-impromptu", "farandole", "faure-apres-un-reve", "faure-pie-jesu", "figaro-letter-duet", "flaxen-hair", "flower-duet", "fur-elise", "gnossienne-1", "goldberg-aria", "gymnopedie-1", "habanera", "heidenroslein", "jesu-joy", "jupiter", "k310-2", "k331-1", "largo-new-world", "lascia-ch-io-pianga", "le-cygne", "liebesgruss", "liebestraum-3", "mendelssohn-spring-song", "moonlight", "mozart-pc21-2", "nessun-dorma", "nocturne-20", "nocturne-9-2", "o-mio-babbino", "orpheus-overture", "paganini-var18", "pathetique-2", "pavane", "pictures", "pomp-circumstance-1", "prelude-7", "prelude-bwv846", "queen-of-night", "rach-pc2-2", "raindrop", "reverie", "rojo-no-tsuki", "schubert-ave-maria", "schubert-impromptu-90-3", "solveigs-song", "tchaikovsky-october", "toccata-fugue-dm", "toreador", "traumerei", "tristesse", "verdi-dies-irae", "vivaldi-spring", "vocalise", "waltz-64-2", "waltz-69-1", "william-tell-overture"]);
  const targets = new Set(["suburbia-classica"]);
  const normalize = () => location.pathname === '/suburbia-classica/index.html' ? '/suburbia-classica/' : location.pathname;
  const path = normalize();
  if (location.origin !== host || !pages.has(path) || window.top !== window.self || window.__minaOfficial) return;
  const panel = document.querySelector('[data-mina-consent]');
  if (!panel || window.gtag || window.google_tag_manager ||
      document.querySelector('script[src*="googletagmanager.com/"]')) return;
  window.__minaOfficial = true;
  const consent = 'mina:consent:' + site + ':v1';
  const disable = 'ga-disable-' + measurement;
  const internal = ['mina:production','mina:opt-out','mina_internal','mina_analytics_disabled',
                    'mina.kpp.internal','kpp_internal','mina.kikizake.internal','buncho.analytics.qa'];
  const item = path.slice(path.lastIndexOf('/') + 1).replace(/\.html$/, '') || 'index';
  const page = Object.freeze({
    site_id: site, site_category: category, content_group: group, content_id: item,
    page_location: host + path, page_title: 'SUBURBIA CLASSICA' + ' | ' + item, page_referrer: ''
  });
  let started = false, stopped = false, failed = false;
  const on = value => value === '1' || value === 'true';
  function choice() {
    try {
      const query = new URLSearchParams(location.search);
      if (query.get('mina_no_track') === '1' || query.get('mina_internal') === '1') {
        localStorage.setItem('mina:production','1');
        return 'blocked';
      }
      if (location.origin !== host || normalize() !== path || navigator.webdriver ||
          navigator.globalPrivacyControl || navigator.doNotTrack === '1' || window.doNotTrack === '1' ||
          window.minaOptOut || window.__MINA_INTERNAL__ || window['ga-disable-G-FM0LBF65WC'] ||
          (window[disable] && !stopped) ||
          Object.keys(window).some(k => k.startsWith('ga-disable-') && k !== disable && window[k]) ||
          internal.some(k => on(localStorage.getItem(k)) || on(sessionStorage.getItem(k))) ||
          localStorage.getItem('analytics_consent') === 'denied' ||
          /(?:^|;\s*)(?:(?:mina_internal|mina_analytics_disabled|kpp_internal|mina:production|mina:opt-out)=(?:1|true)|analytics_consent=denied)(?:;|$)/.test(document.cookie) ||
          [...query.keys()].some(k => /^(?:(?:qa|debug|preview|test|analytics|release|mina_preview|mina_internal|mina_no_track)(?:$|[_-])|gtm_)/i.test(k)) ||
          query.get('via') === 'test' || /^#(?:preview|debug|qa|test|gtm_)/i.test(location.hash)) return 'blocked';
      return localStorage.getItem(consent) === 'granted' ? 'granted' : 'denied';
    } catch { return 'blocked'; }
  }
  const siteRoot = '/suburbia-classica/';
  let visiblePage = '';
  let displayedFields = {};
  function recordView() {
    if (!started) return;
    let displayedPath = path;
    if (path === siteRoot) {
      const track = location.hash.match(/^#\/song\/([a-z0-9-]+)$/)?.[1];
      const candidate = siteRoot+'songs/'+track+'.html';
      if (track && pages.has(candidate)) displayedPath = candidate;
      else if (location.hash === '#/timeline') displayedPath = siteRoot+'timeline.html';
    }
    if (displayedPath === visiblePage) return;
    const id = displayedPath === siteRoot+'songs/index.html' ? 'song_index' :
      (displayedPath.split('/').at(-1).replace(/\.html$/,'') || 'index');
    const fields = {content_id:id, page_location:host+displayedPath, page_title:'SUBURBIA CLASSICA | '+id};
    if (publish('page_view',fields)) {
      visiblePage = displayedPath;
      displayedFields = fields;
      if (displayedPath.startsWith(siteRoot+'songs/') && id !== 'song_index') {
        publish('music_article_view',{...fields,item_id:id});
      }
    }
  }
  function stop() {
    if (started) {
      window[disable] = true;
      stopped = true;
    }
  }
  // Explicit lists prevent raw search terms, names and arbitrary URLs entering events.
  function params(name, p) {
    if (name === 'share' && p.method === 'copy') return {method:'copy',content_type:'music_guide'};
    if (['music_play','music_pause','music_complete'].includes(name) && tracks.has(p.item_id))
      return {item_id:p.item_id};
    if (name === 'music_filter' && ['cats','moods','eras','ctry','uses','comp'].includes(p.filter_group))
      return {filter_group:p.filter_group};
    if (name === 'creator_site_visit' && targets.has(p.target_site)) return {target_site:p.target_site};
    if (name === 'art_display_open') return {};
    return null;
  }
  function tag() { window.dataLayer.push(arguments); }
  function publish(name, fields) {
    if (stopped || failed || document.prerendering || choice() !== 'granted') {
      if (started && choice() !== 'granted') stop();
      return false;
    }
    tag('event', name, {...page, ...displayedFields, ...fields, send_to:measurement});
    return true;
  }
  window.minaTrack = (name, p = {}) => {
    try {
      if (!started || name === 'page_view') return false;
      const safe = params(name, p);
      return safe !== null && publish(name, safe);
    } catch { return false; }
  };
  function start() {
    if (started || stopped || failed || document.prerendering || choice() !== 'granted') return;
    started = true;
    window.dataLayer = window.dataLayer || [];
    tag('consent','default',{analytics_storage:'granted', ad_storage:'denied',
      ad_user_data:'denied', ad_personalization:'denied', personalization_storage:'denied'});
    tag('set',{...page, send_page_view:false, allow_google_signals:false,
      allow_ad_personalization_signals:false, ads_data_redaction:true, url_passthrough:false});
    window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});
    const tagScript = document.createElement('script');
    tagScript.async = true;
    tagScript.referrerPolicy = 'no-referrer';
    tagScript.src = 'https://www.googletagmanager.com/gtm.js?id=' + container;
    tagScript.onerror = () => { failed = true; stop(); refresh(); };
    document.head.appendChild(tagScript);
    recordView();
  }
  function button(label) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'mina-choice';
    b.textContent = label;
    return b;
  }
  const toggle = button('アクセス解析の設定');
  const details = document.createElement('span');
  details.className = 'mina-details';
  details.hidden = true;
  details.id = 'mina-analytics-details';
  toggle.setAttribute('aria-controls',details.id);
  toggle.setAttribute('aria-expanded','false');
  const yes = button('許可する'), no = button('許可しない');
  details.append(' この作品の閲覧と操作を、サイト改善のためGoogle アナリティクスで集計します。許可するとCookieを使います。広告には利用しません。いつでも変更できます。 ',yes,' ',no);
  panel.append(toggle,details);
  function refresh() {
    const state = choice();
    if (state !== 'granted') stop();
    else try { start(); } catch { failed = true; stop(); }
    yes.disabled = state === 'blocked';
    toggle.setAttribute('aria-pressed',String(state === 'granted' && !failed && !stopped));
    toggle.textContent = 'アクセス解析の設定　' + (failed ? '読込失敗' : state !== 'granted' ? 'オフ' :
      stopped ? '次の表示からオン' : 'オン');
  }
  toggle.addEventListener('click', () => {
    details.hidden = !details.hidden;
    toggle.setAttribute('aria-expanded',String(!details.hidden));
    refresh();
  });
  function choose(value) {
    try {
      if (value === 'denied' || choice() !== 'blocked') localStorage.setItem(consent,value);
    } catch { stop(); }
    details.hidden = true;
    toggle.setAttribute('aria-expanded','false');
    refresh();
    toggle.focus();
  }
  yes.addEventListener('click', () => choose('granted'));
  no.addEventListener('click', () => choose('denied'));
  ['pageshow','storage','popstate','hashchange'].forEach(e => window.addEventListener(e,refresh));
  ['visibilitychange','prerenderingchange'].forEach(e => document.addEventListener(e,refresh));
  window.NaoyamanAnalytics = {track:window.minaTrack};
  document.addEventListener('click', event => {
    const anchor = event.target.closest?.('a[data-creator-site]');
    if (event.isTrusted && anchor) window.minaTrack('creator_site_visit',{target_site:anchor.dataset.creatorSite});
  });
  window.addEventListener('hashchange',recordView);
  refresh();
})();
