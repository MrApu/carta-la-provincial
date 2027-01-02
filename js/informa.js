(function (global) {
  'use strict';

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  const data = global.AppData;
  if (!data) return;

  const params = new URLSearchParams((global.location && global.location.search) || '');
  const mesa = params.get('mesa') || '';
  let currentLang = (params.get('lang') || 'es').toLowerCase();
  if (!data.UI[currentLang]) currentLang = 'es';
  let selectedTerm = data.DEFAULT_COOK_ID || 'medio';

  function buildCartaHref() {
    const qp = [];
    if (mesa) qp.push(`mesa=${encodeURIComponent(mesa)}`);
    if (currentLang && currentLang !== 'es') qp.push(`lang=${encodeURIComponent(currentLang)}`);
    const basePage = params.get('from') === 'delivery' ? 'deliveryprovincial.html' : 'index.html';
    return basePage + (qp.length ? `?${qp.join('&')}` : '');
  }

  function renderLangDropdown() {
    const dd = document.getElementById('lang-menu-dropdown');
    if (dd) {
      dd.innerHTML = data.AVAILABLE_LANGS.map(l => `
        <button type="button" class="lang-option ${l.code === currentLang ? 'active' : ''}" data-lang="${l.code}">
          <span>${l.flag}</span><span>${esc(l.label)}</span>
        </button>`).join('');
    }
    const cur = data.AVAILABLE_LANGS.find(l => l.code === currentLang) || data.AVAILABLE_LANGS[0];
    const flagEl = document.getElementById('current-lang-flag');
    const lblEl = document.getElementById('current-lang-label');
    if (flagEl && cur) flagEl.textContent = cur.flag;
    if (lblEl && cur) lblEl.textContent = cur.label;
  }

  function renderPage() {
    const u = data.UI[currentLang] || data.UI.es;
    const href = buildCartaHref();
    const setTxt = (id, t) => { const el = document.getElementById(id); if (el) el.textContent = t; };
    setTxt('nav-order-title', u.navOrderTitle);
    setTxt('nav-carta-link', u.navCarta);
    setTxt('nav-visit-title', u.navVisitTitle);
    setTxt('nav-location-link', u.navLocation);
    setTxt('nav-contact-title', u.navContactTitle);
    setTxt('informa-top-summary', `${u.proviInfoKicker || 'LA PROVI INFORMA'} · ${u.proviInfoTitle || ''}`);
    setTxt('back-to-carta-top-btn', u.backToCartaBtn || '← Volver a la Carta');
    setTxt('footer-maps-btn', u.footerMaps);
    setTxt('footer-call-btn', u.footerCall);
    setTxt('footer-wa-btn', u.footerWA);

    ['nav-carta-link', 'back-to-carta-top-btn'].forEach(id => {
      const a = document.getElementById(id);
      if (a) a.href = href;
    });

    const selObj = data.COOKING_LEVELS.find(l => l.id === selectedTerm) || data.COOKING_LEVELS[2] || data.COOKING_LEVELS[0];
    const hintObj = data.COOK_HINTS[selObj.id] || {};
    const hintTxt = hintObj[currentLang] || hintObj.es || '';
    const termDescs = u.proviTermsDesc || {};

    const callouts = data.COOKING_LEVELS.map((lvl, idx) => {
      const active = lvl.id === selObj.id;
      const sideCls = idx % 2 === 0 ? 'provi-side-left' : 'provi-side-right';
      const rowNum = idx + 1;
      const title = (lvl.name[currentLang] || lvl.name.es).replace('\n', ' ');
      const esTitle = (lvl.name.es || '').replace('\n', ' ');
      const desc = termDescs[lvl.id] || (data.COOK_HINTS[lvl.id] && (data.COOK_HINTS[lvl.id][currentLang] || data.COOK_HINTS[lvl.id].es)) || '';
      return `
        <button type="button" class="provi-callout ${sideCls} provi-row-${rowNum} ${active ? 'active' : ''}" data-term="${lvl.id}">
          <span class="provi-callout-line" aria-hidden="true"><span class="provi-callout-dot" style="background:${esc(lvl.dotColor || '#e81919')}"></span></span>
          <span class="provi-callout-body">
            <span class="provi-callout-head">
              <strong class="provi-callout-title">${esc(title)}</strong>
              <span class="provi-callout-temp">${esc(lvl.temp || '')}</span>
            </span>
            ${(currentLang !== 'es' && esTitle) ? `<span class="provi-es-sub">${esc(esTitle)}</span>` : ''}
            <span class="provi-callout-desc">${esc(desc)}</span>
            <span class="provi-term-flames">${[1, 2, 3, 4, 5].map(n => `<span class="flame${n <= lvl.heat ? ' on' : ''}">🔥</span>`).join('')}</span>
          </span>
        </button>`;
    }).join('');

    const container = document.getElementById('provi-informa-app');
    if (!container) return;
    container.innerHTML = `
      <div class="provi-poster-card">
        <div class="provi-poster-top">
          <div class="provi-poster-crest" aria-hidden="true">
            <svg viewBox="0 0 48 48" width="44" height="44">
              <circle cx="24" cy="24" r="22" fill="#E81919"/>
              <path d="M16 12v9a3 3 0 0 0 3 3v12h2V24a3 3 0 0 0 3-3v-9h-1.8v7h-1.4v-7h-1.6v7h-1.4v-7H16Zm13.5 0c-2 2.4-2.5 5.4-2.5 9.2 0 1.4.8 2.4 2 2.8v12h2V12h-1.5Z" fill="#FFFFFF"/>
            </svg>
          </div>
          <div class="provi-poster-brand">
            <span class="provi-pb-main">LA PROVINCIAL</span>
            <span class="provi-pb-ribbon">COLORS ★ BARS</span>
          </div>
          <div class="provi-poster-titlebox">${esc(u.proviInfoPosterTitle || 'CONOCE LOS TÉRMINOS DE COCCIÓN DE LA CARNE')}</div>
          <div class="provi-poster-question">${esc(u.proviInfoQuestion || '¿Cuál término prefieres?')}</div>
        </div>

        <div class="provi-fork-diagram">
          <div class="provi-fork-center">
            <img class="provi-fork-img" src="assets/terminos-referencia-fork.jpg" alt="${esc(u.proviInfoPosterTitle || 'Términos de cocción de la carne')}"/>
          </div>
          ${callouts}
        </div>

        <div class="provi-live-hint" id="provi-info-live-hint">
          🔥 <strong>${esc((selObj.name[currentLang] || selObj.name.es).replace('\n', ' '))}:</strong> ${esc(hintTxt)}
        </div>
      </div>

      <div class="provi-back-cta-wrap">
        <a href="${esc(href)}" class="provi-back-cta">${esc(u.proviBackCta || '🥩 Volver a la Carta y elegir mi corte')}</a>
      </div>
    `;
  }

  document.addEventListener('click', (e) => {
    const langBtn = e.target.closest('#lang-menu-btn');
    const dd = document.getElementById('lang-menu-dropdown');
    if (langBtn && dd) {
      e.stopPropagation();
      dd.classList.toggle('show');
      return;
    }

    const langOpt = e.target.closest('.lang-option');
    if (langOpt) {
      const code = langOpt.dataset.lang;
      if (code && data.UI[code]) {
        currentLang = code;
        if (dd) dd.classList.remove('show');
        renderLangDropdown();
        renderPage();
      }
      return;
    }

    if (dd && !e.target.closest('.lang-dropdown-container')) {
      dd.classList.remove('show');
    }

    const termBtn = e.target.closest('.provi-callout');
    if (termBtn) {
      const term = termBtn.dataset.term;
      if (term && data.COOK_HINTS[term]) {
        selectedTerm = term;
        renderPage();
      }
    }
  });

  renderLangDropdown();
  renderPage();
})(window);
