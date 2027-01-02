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

  class MenuView {
    constructor() {
      this.upsellTimer = null;
      this.toastTimer = null;
    }

    initLangDropdown(model) {
      const dropdown = document.getElementById('lang-menu-dropdown');
      if (!dropdown) return;
      dropdown.innerHTML = model.data.AVAILABLE_LANGS.map(l => `
        <button type="button" class="lang-option ${l.code === model.currentLang ? 'active' : ''}" data-action="select-lang" data-lang="${l.code}">
          <span>${l.flag}</span><span>${esc(l.label)}</span>
        </button>`).join('');
      const current = model.data.AVAILABLE_LANGS.find(l => l.code === model.currentLang) || model.data.AVAILABLE_LANGS[0];
      const flagEl = document.getElementById('current-lang-flag');
      const lblEl = document.getElementById('current-lang-label');
      if (flagEl) flagEl.textContent = current.flag;
      if (lblEl) lblEl.textContent = current.label;
    }

    updateStaticUI(model) {
      const u = model.getUi();
      const setTxt = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
      setTxt('nav-order-title', u.navOrderTitle);
      setTxt('nav-carta-link', u.navCarta);
      setTxt('nav-promos-link', u.navPromos);
      setTxt('nav-visit-title', u.navVisitTitle);
      setTxt('nav-location-link', u.navLocation);
      setTxt('nav-reserve-link', u.navReserve);
      setTxt('nav-contact-title', u.navContactTitle);
      setTxt('promos-modal-title', u.promosModalTitle);
      setTxt('reserve-modal-title', u.resModalTitle);
      setTxt('customize-modal-title', u.customizeTitle);
      setTxt('top-summary-info', u.summary);
      setTxt('quick-bar-text', u.quickBar);
      setTxt('open-all-btn', u.openAll);
      setTxt('close-all-btn', u.closeAll);
      setTxt('float-cart-label', u.cartTitle);
      setTxt('cart-panel-title', u.cartTitle);
      setTxt('cart-total-label', u.cartTotal);
      setTxt('cart-send-wa-btn', u.cartSend);
      setTxt('cart-clear-btn', u.cartClear);
      setTxt('footer-maps-btn', u.footerMaps);
      setTxt('footer-call-btn', u.footerCall);
      setTxt('footer-wa-btn', u.footerWA);
      setTxt('upsell-title', u.upsellTitle);
      setTxt('provi-informa-nav-btn', u.proviInformaBtn);

      const proviBtn = document.getElementById('provi-informa-nav-btn');
      if (proviBtn) {
        const qp = [];
        if (model.cartMode === 'delivery') qp.push('from=delivery');
        if (model.detectedTable) qp.push(`mesa=${encodeURIComponent(model.detectedTable)}`);
        if (model.currentLang && model.currentLang !== 'es') qp.push(`lang=${encodeURIComponent(model.currentLang)}`);
        proviBtn.href = 'la-provi-informa.html' + (qp.length ? `?${qp.join('&')}` : '');
      }

      const tblPill = document.getElementById('table-indicator-pill');
      if (tblPill) {
        if (model.detectedTable) {
          tblPill.textContent = u.tableDetected(model.detectedTable);
          tblPill.style.display = 'inline-flex';
        } else {
          tblPill.style.display = 'none';
        }
      }

      const waTel = model.getWhatsAppPhone();
      const footerWa = document.getElementById('footer-wa-btn');
      if (footerWa) footerWa.href = `https://wa.me/${waTel}`;

      const searchInput = document.getElementById('menu-search-input');
      if (searchInput) searchInput.placeholder = u.searchPlaceholder;
      const refInput = document.getElementById('cart-ref-input');
      if (refInput) refInput.placeholder = u.refPlaceholders[model.orderMeta.mode] || u.refPlaceholders.llevar || u.refPlaceholders.mesa;
      const noteInput = document.getElementById('cart-note-input');
      if (noteInput) noteInput.placeholder = u.notePlaceholder;
    }

    renderToolbar(model) {
      const u = model.getUi();
      const filterRow = document.getElementById('filter-chips-row');
      if (!filterRow) return;
      const keys = ['all', 'grill', 'value', 'drinks'];
      filterRow.innerHTML = keys.map(k => `
        <button type="button" class="filter-chip ${model.activeFilter === k ? 'active' : ''}" data-action="set-filter" data-filter="${k}">${u.filters[k]}</button>
      `).join('');
    }

    buildCookingSelector(model, item) {
      if (!item.hasCooking) return '';
      const u = model.getUi();
      const lang = model.currentLang;
      const defId = model.data.DEFAULT_COOK_ID || 'medio';
      const opts = model.data.COOKING_LEVELS.map((lvl) => `
        <div class="cook-opt${lvl.id === defId ? ' selected' : ''}" data-cook-id="${lvl.id}" data-full="${esc(lvl.full)}">
          <img class="cook-thumb" src="${esc(lvl.thumb)}" alt="${esc((lvl.name[lang] || lvl.name.es).replace('\n', ' '))}" loading="lazy"/>
          <div class="heat-bar">${[1, 2, 3, 4, 5].map(n => `<span class="flame${n <= lvl.heat ? ' on' : ''}">🔥</span>`).join('')}</div>
          <div class="cook-name">${(lvl.name[lang] || lvl.name.es).replace('\n', '<br/>')}</div>
        </div>`).join('');
      const hintObj = model.data.COOK_HINTS[defId] || model.data.COOK_HINTS.medio || {};
      const defHint = hintObj[lang] || hintObj.es || '';
      return `<div class="cooking-selector"><p class="cooking-label">${u.cookLabel}</p><div class="cook-opts">${opts}</div><div class="cook-temp-hint">🔥 ${esc(defHint)}</div></div>`;
    }

    buildProviInformaSection(model) {
      const u = model.getUi();
      const lang = model.currentLang;
      const selTerm = model.proviSelectedTerm || model.data.DEFAULT_COOK_ID || 'medio';
      const selObj = model.data.COOKING_LEVELS.find(l => l.id === selTerm) || model.data.COOKING_LEVELS[2] || model.data.COOKING_LEVELS[0];
      const hintObj = model.data.COOK_HINTS[selObj.id] || {};
      const hintTxt = hintObj[lang] || hintObj.es || '';
      const isOpen = !!model.proviInfoOpen;
      const termDescs = u.proviTermsDesc || {};

      // Alternate sides on desktop (row 1..5 -> left, right, left, right, left), unified right col on mobile
      const callouts = model.data.COOKING_LEVELS.map((lvl, idx) => {
        const active = lvl.id === selObj.id;
        const sideCls = idx % 2 === 0 ? 'provi-side-left' : 'provi-side-right';
        const rowNum = idx + 1;
        const title = (lvl.name[lang] || lvl.name.es).replace('\n', ' ');
        const desc = termDescs[lvl.id] || (model.data.COOK_HINTS[lvl.id] && (model.data.COOK_HINTS[lvl.id][lang] || model.data.COOK_HINTS[lvl.id].es)) || '';
        const esTitle = (lvl.name.es || '').replace('\n', ' ');
        return `
          <button type="button" class="provi-callout ${sideCls} provi-row-${rowNum} ${active ? 'active' : ''}" data-action="select-provi-term" data-term="${lvl.id}">
            <span class="provi-callout-line" aria-hidden="true"><span class="provi-callout-dot" style="background:${esc(lvl.dotColor || '#e81919')}"></span></span>
            <span class="provi-callout-body">
              <span class="provi-callout-head">
                <strong class="provi-callout-title">${esc(title)}</strong>
                <span class="provi-callout-temp">${esc(lvl.temp || '')}</span>
              </span>
              ${(lang !== 'es' && esTitle) ? `<span class="provi-es-sub">${esc(esTitle)}</span>` : ''}
              <span class="provi-callout-desc">${esc(desc)}</span>
              <span class="provi-term-flames">${[1, 2, 3, 4, 5].map(n => `<span class="flame${n <= lvl.heat ? ' on' : ''}">🔥</span>`).join('')}</span>
            </span>
          </button>`;
      }).join('');

      return `
        <section class="accordion-section provi-info-section ${isOpen ? 'open' : ''}" id="provi-informa-section" aria-label="${esc(u.proviInfoKicker || 'La Provi Informa')}">
          <button type="button" class="accordion-header" data-action="toggle-provi-informa">
            <div class="acc-header-left">
              <span class="acc-icon">🥩</span>
              <div class="acc-title-group">
                <h2>${esc(u.proviInfoKicker || 'LA PROVI INFORMA')} · ${esc(u.proviInfoTitle ? u.proviInfoTitle.replace(/^🔥\s*/, '') : 'Términos de Cocción')}</h2>
                <div class="acc-sub">${esc(u.proviInfoSub || '')}</div>
              </div>
            </div>
            <div class="acc-header-right">
              <span class="acc-badge-count">${esc(u.proviInfoBadge || '5 Términos')}</span>
              <span class="acc-arrow">▼</span>
            </div>
          </button>
          <div class="accordion-content">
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
                  <img class="provi-fork-img" src="assets/terminos-referencia-fork.jpg" alt="${esc(u.proviInfoPosterTitle || 'Términos de cocción de la carne')}" loading="lazy"/>
                </div>
                ${callouts}
              </div>

              <div class="provi-live-hint" id="provi-info-live-hint">
                🔥 <strong>${esc((selObj.name[lang] || selObj.name.es).replace('\n', ' '))}:</strong> ${esc(hintTxt)}
              </div>
            </div>
          </div>
        </section>`;
    }

    buildSizeSelector(model, item) {
      if (!item.hasSizes || !Array.isArray(item.sizes)) return '';
      const u = model.getUi();
      const opts = item.sizes.map((s, i) => `
        <div class="size-opt${i === 0 ? ' selected' : ''}" data-size-label="${esc(s.label)}" data-price="${esc(s.price)}" data-weight="${esc(s.weight)}" data-tbd="${s.priceTbd ? '1' : '0'}">
          <span class="s-weight">${esc(s.label)}</span>
          <span class="s-price">${s.priceTbd ? '&nbsp;' : esc(s.priceDisplay)}</span>
        </div>`).join('');
      return `<div class="size-selector"><p class="size-label">${u.sizeLabel}</p><div class="size-opts">${opts}</div></div>`;
    }

    buildSauceSelector(model, item) {
      if (!item.hasSauce || !Array.isArray(model.data.PASTA_SAUCES)) return '';
      const u = model.getUi();
      const lang = model.currentLang;
      const opts = model.data.PASTA_SAUCES.map((s, i) => `
        <div class="sauce-opt${i === 0 ? ' selected' : ''}" data-sauce-id="${s.id}">
          ${s.icon} ${esc(s.name[lang] || s.name.es)}
        </div>`).join('');
      const def = model.data.PASTA_SAUCES[0];
      const defDesc = def ? (def.desc[lang] || def.desc.es) : '';
      return `<div class="sauce-selector"><p class="size-label">${u.sauceLabel || 'Elige tu salsa'}</p><div class="sauce-opts">${opts}</div><div class="cook-temp-hint sauce-desc-hint">🍝 ${esc(defDesc)}</div></div>`;
    }

    buildPastaSaucesShowcase(model) {
      if (!Array.isArray(model.data.PASTA_SAUCES)) return '';
      const u = model.getUi();
      const lang = model.currentLang;
      return `
        <div class="pasta-sauces-showcase">
          <div class="pasta-sauces-title">${esc(u.sauceBoxTitle || '🥣 SALSAS DISPONIBLES PARA PASTAS')}</div>
          <div class="pasta-sauces-grid">
            ${model.data.PASTA_SAUCES.map(s => `
              <div class="pasta-sauce-card">
                <div class="pasta-sauce-name">${s.icon} ${esc(s.name[lang] || s.name.es)}</div>
                ${(lang !== 'es' && s.name && s.name.es) ? `<div class="sauce-es-sub">${esc(s.name.es)}</div>` : ''}
                <div class="pasta-sauce-desc">${esc(s.desc[lang] || s.desc.es)}</div>
              </div>`).join('')}
          </div>
        </div>`;
    }

    buildCommercialBadgesHTML(model, item) {
      const u = model.getUi();
      const fl = item.flags || {};
      const pills = [];
      if (fl.recommended) pills.push(`<span class="card-flag-pill flag-rec">${u.flagLabels.recommended}</span>`);
      if (fl.bestSeller) pills.push(`<span class="card-flag-pill flag-best">${u.flagLabels.bestSeller}</span>`);
      if (fl.isNew) pills.push(`<span class="card-flag-pill flag-new">${u.flagLabels.isNew}</span>`);
      if (fl.promo) pills.push(`<span class="card-flag-pill flag-promo">${u.flagLabels.promo}</span>`);

      if (pills.length > 0) {
        return `<div class="card-badges-row">${pills.slice(0, 2).join('')}</div>`;
      }

      const lang = model.currentLang;
      const sb = model.data.SMART_BADGES[item.name.es];
      if (sb) return `<span class="card-badge ${sb.cls || ''}">${esc(sb[lang] || sb.es)}</span>`;
      if (item.badge) return `<span class="card-badge">${esc(item.badge)}</span>`;
      return '';
    }

    buildCardFooterActionHTML(model, item, qty) {
      const u = model.getUi();
      if (item.priceTbd) {
        return `<button type="button" class="add-to-cart-btn price-tbd-disabled" disabled>${esc(u.priceTbdBtn || '⏳ Por confirmar')}</button>`;
      }
      if (item.status === 'soldout') {
        return `<button type="button" class="add-to-cart-btn soldout-disabled" disabled>${u.soldOutBtn}</button>`;
      }
      if (qty > 0) {
        return `
          <div class="card-inline-stepper">
            <button type="button" class="qty-btn" data-action="card-qty" data-key="${esc(item.dishKey)}" data-delta="-1" aria-label="-">−</button>
            <span class="qty-num">${qty}</span>
            <button type="button" class="qty-btn" data-action="card-qty" data-key="${esc(item.dishKey)}" data-delta="1" aria-label="+">+</button>
          </div>`;
      }
      return `<button type="button" class="add-to-cart-btn" data-action="add-card-cart" data-key="${esc(item.dishKey)}">${u.addBtn}</button>`;
    }

    buildCardHTML(model, secIdx, item) {
      const u = model.getUi();
      const lang = model.currentLang;
      const iName = item.name[lang] || item.name.es;
      const iDesc = item.desc[lang] || item.desc.es;
      const key = item.dishKey;
      const isFav = model.favorites.includes(key);
      const displayWeight = item.hasSizes && item.sizes[0] ? item.sizes[0].weight : (item.weight || '');
      const inCartQty = model.getDishCartQty(key);
      const isHidden = item.status === 'hidden';
      const isSoldOut = item.status === 'soldout';
      const isTbd = !!item.priceTbd;

      return `
        <div class="card ${inCartQty > 0 ? 'in-cart' : ''} ${isHidden ? 'is-hidden-dish' : ''} ${isSoldOut ? 'is-soldout' : ''} ${isTbd ? 'is-price-tbd' : ''}" data-key="${esc(key)}" data-sec="${secIdx}">
          <div class="photo-scene" data-key="${esc(key)}" data-sec="${secIdx}">
            <div class="photo-inner">
              <img class="img-base" src="${esc(item.img)}" alt="${esc(iName)}" draggable="false" loading="lazy"/>
              <img class="img-cooking" src="" alt="" draggable="false"/>
              <div class="photo-glare"></div>
              <div class="photo-edge"></div>
            </div>
            <button type="button" class="fav-btn ${isFav ? 'active' : ''}" data-action="toggle-fav" data-key="${esc(key)}" title="Favorito">${isFav ? '❤️' : '🤍'}</button>
            ${model.isAdmin ? `<button type="button" class="card-admin-edit" data-action="admin-edit-dish" data-key="${esc(key)}">✏️ Editar</button>` : ''}
            ${isHidden ? `<div class="card-hidden-tag">Oculto</div>` : ''}
            ${isSoldOut ? `<div class="card-soldout-tag">${u.soldOutBadge}</div>` : ''}
            ${displayWeight ? `<div class="photo-weight">${esc(displayWeight)}</div>` : ''}
            <button type="button" class="detail-zoom-btn" data-action="open-detail" data-key="${esc(key)}">${u.zoomHint}</button>
          </div>
          ${this.buildSizeSelector(model, item)}
          ${this.buildCookingSelector(model, item)}
          ${this.buildSauceSelector(model, item)}
          ${this.buildCommercialBadgesHTML(model, item)}
          <div class="card-body">
            <div class="card-name">${esc(iName)}</div>
            ${(lang !== 'es' && item.name && item.name.es) ? `<div class="card-es-sub">${esc(item.name.es)}</div>` : ''}
            <div class="card-desc">${esc(iDesc)}</div>
            <div class="card-footer">
              ${isTbd
                ? `<div class="card-price card-price-tbd">${esc(u.priceTbdLabel || 'Precio por confirmar')}</div>`
                : `<div class="card-price" data-base="${esc(item.price)}">S/ ${esc(item.price)} <span>${u.soles}</span></div>`}
              <div class="card-action-slot">${this.buildCardFooterActionHTML(model, item, inCartQty)}</div>
            </div>
          </div>
        </div>`;
    }

    itemMatchesFilters(model, secIdx, item) {
      if (model.isSectionHidden(secIdx) && !model.isAdmin) return false;
      if (item.status === 'hidden' && !model.isAdmin) return false;
      const sec = model.data.MENU.sections[secIdx];
      const lang = model.currentLang;
      if (model.activeFilter === 'grill' && !item.hasCooking) return false;
      if (model.activeFilter === 'value') {
        if (item.priceTbd) return false;
        const isPromoFlag = item.flags && item.flags.promo;
        const sb = model.data.SMART_BADGES[item.name.es];
        if (!isPromoFlag && (!sb || sb.cls !== 'badge-precio') && parseFloat(item.price) > 35) return false;
      }
      if (model.activeFilter === 'drinks' && !(sec && sec.isDrinks)) return false;
      if (model.searchQuery) {
        const q = model.searchQuery.toLowerCase();
        const n = (item.name[lang] || item.name.es).toLowerCase();
        const d = (item.desc[lang] || item.desc.es).toLowerCase();
        const secName = (model.data.MENU.sections[secIdx].title[lang] || model.data.MENU.sections[secIdx].title.es).toLowerCase();
        if (!n.includes(q) && !d.includes(q) && !secName.includes(q)) return false;
      }
      return true;
    }

    buildEmbersHTML() {
      const dots = [
        { left: '8%', dur: '2.6s', delay: '0s', drift: '14px' },
        { left: '18%', dur: '3.1s', delay: '0.6s', drift: '-10px' },
        { left: '31%', dur: '2.4s', delay: '1.2s', drift: '12px' },
        { left: '46%', dur: '3.4s', delay: '0.3s', drift: '-14px' },
        { left: '58%', dur: '2.8s', delay: '1.5s', drift: '10px' },
        { left: '71%', dur: '3.0s', delay: '0.8s', drift: '-12px' },
        { left: '84%', dur: '2.5s', delay: '0.2s', drift: '16px' },
        { left: '93%', dur: '3.2s', delay: '1.1s', drift: '-8px' }
      ];
      return '<div class="grill-embers">' + dots.map(d =>
        `<span class="ember" style="--left:${d.left};--dur:${d.dur};--delay:${d.delay};--drift:${d.drift}"></span>`
      ).join('') + '</div>';
    }

    renderMenu(model, onOpenDetail) {
      const u = model.getUi();
      const lang = model.currentLang;
      const app = document.getElementById('app');
      if (!app) return;
      app.innerHTML = '';
      const isFiltering = model.activeFilter !== 'all' || model.searchQuery.length > 0;

      // 1. Recommended House Picks Spotlight (commercial upsell)
      if (!isFiltering) {
        const recDishes = model.getRecommendedDishes();
        if (recDishes.length > 0) {
          const recDiv = document.createElement('div');
          recDiv.id = 'recommended-section';
          recDiv.className = `accordion-section recommended-section ${model.recommendedOpen ? 'open' : ''}`;
          recDiv.innerHTML = `
            <button type="button" class="accordion-header" data-action="toggle-recommended-sec">
              <div class="acc-header-left">
                <span class="acc-icon">⭐</span>
                <div class="acc-title-group">
                  <h2>${u.recommendedTitle}</h2>
                  ${lang !== 'es' ? `<div class="acc-es-sub">${esc(model.data.UI.es.recommendedTitle)}</div>` : ''}
                  <div class="acc-sub">${u.recommendedSub}</div>
                </div>
              </div>
              <div class="acc-header-right">
                <span class="acc-badge-count">${recDishes.length} ${u.dishCount}</span>
                <span class="acc-arrow">▼</span>
              </div>
            </button>
            <div class="accordion-content">
              <div class="grid">
                ${recDishes.map(item => this.buildCardHTML(model, item.secIdx, item)).join('')}
              </div>
            </div>`;
          app.appendChild(recDiv);
        }
      }

      // 2. Favorites Accordion
      if (!isFiltering && model.favorites.length > 0) {
        const validFavs = model.favorites.map(k => {
          const item = model.getEffectiveDishByKey(k);
          return (item && (item.status !== 'hidden' || model.isAdmin)) ? item : null;
        }).filter(Boolean);

        if (validFavs.length > 0) {
          const favDiv = document.createElement('div');
          favDiv.id = 'favs-section';
          favDiv.className = `accordion-section favs-section ${model.favSectionOpen ? 'open' : ''}`;
          favDiv.innerHTML = `
            <button type="button" class="accordion-header" data-action="toggle-fav-sec">
              <div class="acc-header-left">
                <span class="acc-icon">❤️</span>
                <div class="acc-title-group">
                  <h2>${u.favSectionTitle}</h2>
                  ${lang !== 'es' ? `<div class="acc-es-sub">${esc(model.data.UI.es.favSectionTitle)}</div>` : ''}
                  <div class="acc-sub">${u.favSectionSub}</div>
                </div>
              </div>
              <div class="acc-header-right">
                <span class="acc-badge-count">${validFavs.length} ${u.dishCount}</span>
                <span class="acc-arrow">▼</span>
              </div>
            </button>
            <div class="accordion-content">
              <div style="display:flex;justify-content:flex-end;margin-bottom:1rem;">
                <button type="button" class="sec-toggle-all-btn" data-action="clear-favs">🗑️ ${u.favClearBtn}</button>
              </div>
              <div class="grid">
                ${validFavs.map(item => this.buildCardHTML(model, item.secIdx, item)).join('')}
              </div>
            </div>`;
          app.appendChild(favDiv);
        }
      }

      // 3. Regular Menu Sections
      let totalMatched = 0;
      model.data.MENU.sections.forEach((sec, idx) => {
        const secHidden = model.isSectionHidden(idx);
        if (secHidden && !model.isAdmin) return;
        const matchedItems = model.getSectionDishes(idx)
          .filter(item => this.itemMatchesFilters(model, idx, item));

        if (isFiltering && matchedItems.length === 0) return;
        totalMatched += matchedItems.length;

        const secTitle = sec.title[lang] || sec.title.es;
        const secSub = sec.sub[lang] || sec.sub.es;
        const isOpen = isFiltering ? true : !!model.openSections[idx];
        const icon = model.data.SECTION_ICONS[idx] || '🍴';
        const isGrill = model.data.GRILL_SECTIONS.has(idx);
        const isChefSpecial = !!sec.isChefSpecial;

        const secDiv = document.createElement('div');
        secDiv.className = `accordion-section ${isGrill ? 'grill-fire' : ''} ${isChefSpecial ? 'chef-specials' : ''} ${secHidden ? 'is-hidden-section' : ''} ${isOpen ? 'open' : ''}`;
        secDiv.id = `acc-section-${idx}`;

        secDiv.innerHTML = `
          <button type="button" class="accordion-header" data-action="toggle-section" data-sec="${idx}">
            ${isGrill ? this.buildEmbersHTML() : ''}
            <div class="acc-header-left">
              <span class="acc-icon">${icon}</span>
              <div class="acc-title-group">
                <h2>${esc(secTitle)}${secHidden ? ' <span class="sec-hidden-pill">Oculta</span>' : ''}</h2>
                ${(lang !== 'es' && sec.title && sec.title.es) ? `<div class="acc-es-sub">${esc(sec.title.es)}</div>` : ''}
                <div class="acc-sub">${esc(secSub)}</div>
              </div>
            </div>
            <div class="acc-header-right">
              <span class="acc-badge-count">${matchedItems.length} ${u.dishCount}</span>
              <span class="acc-arrow">▼</span>
            </div>
          </button>
          <div class="accordion-content">
            ${sec.isPastaSection ? this.buildPastaSaucesShowcase(model) : ''}
            <div class="grid">
              ${matchedItems.map(item => this.buildCardHTML(model, idx, item)).join('')}
            </div>
          </div>`;
        app.appendChild(secDiv);
      });

      if (totalMatched === 0) {
        app.innerHTML = `
          <div class="empty-search-box">
            <p>${u.noResults}</p>
            <button type="button" class="add-to-cart-btn" data-action="reset-filters">${u.resetFilters}</button>
          </div>`;
      }

      this.initVisibleCards(model, onOpenDetail);
    }

    initVisibleCards(model, onOpenDetail) {
      requestAnimationFrame(() => {
        document.querySelectorAll('.accordion-section.open .photo-scene').forEach(s => this.init3D(s, onOpenDetail));
        document.querySelectorAll('.accordion-section.open .card').forEach(c => {
          this.initCooking(c, model);
          this.initSizes(c, model);
          this.initSauces(c, model);
          this.initSpotlight(c);
        });
      });
    }

    updateSectionCards(secEl, model, onOpenDetail) {
      if (!secEl) return;
      requestAnimationFrame(() => {
        secEl.querySelectorAll('.photo-scene').forEach(s => this.init3D(s, onOpenDetail));
        secEl.querySelectorAll('.card').forEach(c => {
          this.initCooking(c, model);
          this.initSizes(c, model);
          this.initSauces(c, model);
          this.initSpotlight(c);
        });
      });
    }

    updateCardCartUI(model) {
      document.querySelectorAll('.card[data-key]').forEach(card => {
        const key = card.dataset.key;
        const item = model.getEffectiveDishByKey(key);
        if (!item) return;
        const qty = model.getDishCartQty(key);
        card.classList.toggle('in-cart', qty > 0);
        const slot = card.querySelector('.card-action-slot');
        if (slot) slot.innerHTML = this.buildCardFooterActionHTML(model, item, qty);
      });
    }

    renderCart(model) {
      const u = model.getUi();
      const lang = model.currentLang;
      const isDeliveryPage = model.cartMode === 'delivery';
      const floatBtn = document.getElementById('float-cart-btn');
      const floatBadge = document.getElementById('float-cart-badge');
      const container = document.getElementById('cart-items-container');
      const totalEl = document.getElementById('cart-total-price');
      const optsBox = document.getElementById('cart-order-opts');
      const tableBanner = document.getElementById('cart-table-detected-banner');
      const inHouseNote = document.getElementById('cart-inhouse-note');
      const modePills = document.getElementById('cart-mode-pills');
      const refInput = document.getElementById('cart-ref-input');
      const noteInput = document.getElementById('cart-note-input');
      const minWarnEl = document.getElementById('cart-min-warn');
      const previewEl = document.getElementById('cart-wa-preview');
      const sendBtn = document.getElementById('cart-send-wa-btn');
      const clearBtn = document.getElementById('cart-clear-btn');

      this.updateCardCartUI(model);

      const totals = model.getCartTotals();
      if (floatBadge) {
        floatBadge.textContent = totals.totalCount;
        floatBadge.classList.toggle('has-items', totals.totalCount > 0);
      }
      if (floatBtn) floatBtn.classList.toggle('has-items', totals.totalCount > 0);

      if (!container || !totalEl) return;

      if (model.cart.length === 0) {
        container.innerHTML = `<div class="cart-empty">${u.cartEmpty}</div>`;
        totalEl.textContent = 'S/ 0.00';
        if (optsBox) optsBox.style.display = 'none';
        if (tableBanner) tableBanner.style.display = 'none';
        if (inHouseNote) inHouseNote.style.display = 'none';
        if (minWarnEl) minWarnEl.style.display = 'none';
        if (previewEl) { previewEl.style.display = 'none'; previewEl.textContent = ''; }
        if (sendBtn) sendBtn.style.display = 'none';
        if (clearBtn) clearBtn.style.display = 'none';
        return;
      }

      container.innerHTML = model.cart.map((c, idx) => {
        const isAvailable = model.isCartEntryAvailable(c);
        const name = model.getCartItemName(c);
        const esName = model.getCartItemEsName(c);
        const cookTxt = model.getCookLabel(c.cookId);
        const sauceTxt = model.getSauceLabel(c.sauceId);
        const sideTxt = model.getSideLabel(c.sideId);
        const extrasTxt = model.getExtraLabels(c.extraIds).join(', ');
        const details = [
          c.sizeLabel || c.weight,
          cookTxt,
          sauceTxt,
          sideTxt,
          extrasTxt ? `Extras: ${extrasTxt}` : ''
        ].filter(Boolean).join(' · ');
        const lineTotal = Number(c.price) * Number(c.qty);

        return `
          <div class="cart-item ${!isAvailable ? 'is-unavail' : ''}">
            ${!isAvailable ? `<div class="cart-item-unavail-badge">⚠️ ${esc(u.soldOutBadge)}</div>` : ''}
            <div class="cart-item-name">${esc(name)}</div>
            ${(lang !== 'es' && esName) ? `<div class="cart-es-sub">${esc(esName)}</div>` : ''}
            ${details ? `<div class="cart-item-detail">${esc(details)}</div>` : ''}
            <div class="cart-item-row">
              <div class="cart-item-price">S/ ${lineTotal.toFixed(2)}</div>
              <div class="cart-qty">
                <button type="button" class="qty-btn" data-action="cart-qty" data-idx="${idx}" data-delta="-1">−</button>
                <span class="qty-num">${c.qty}</span>
                <button type="button" class="qty-btn" data-action="cart-qty" data-idx="${idx}" data-delta="1" ${!isAvailable ? 'disabled' : ''}>+</button>
                <button type="button" class="cart-remove" data-action="cart-remove" data-idx="${idx}" title="Eliminar">🗑️</button>
              </div>
            </div>
          </div>`;
      }).join('');

      totalEl.textContent = `S/ ${totals.subtotal.toFixed(2)}`;
      if (clearBtn) clearBtn.style.display = 'block';

      if (!isDeliveryPage) {
        if (optsBox) optsBox.style.display = 'none';
        if (tableBanner) {
          if (model.detectedTable) {
            tableBanner.innerHTML = `<span>🪑 ${u.waTableLabel} ${esc(model.detectedTable)} · Auto-asignada por QR</span>`;
            tableBanner.style.display = 'flex';
          } else {
            tableBanner.style.display = 'none';
          }
        }
        if (inHouseNote) {
          inHouseNote.textContent = u.cartInHouseHint || '';
          inHouseNote.style.display = u.cartInHouseHint ? 'block' : 'none';
        }
        if (minWarnEl) minWarnEl.style.display = 'none';
        if (previewEl) { previewEl.style.display = 'none'; previewEl.textContent = ''; }
        if (sendBtn) sendBtn.style.display = 'none';
        return;
      }

      if (inHouseNote) inHouseNote.style.display = 'none';
      if (optsBox) optsBox.style.display = 'flex';
      if (!['llevar', 'delivery'].includes(model.orderMeta.mode)) {
        model.orderMeta.mode = 'llevar';
      }
      if (tableBanner) tableBanner.style.display = 'none';
      if (modePills) {
        modePills.innerHTML = ['llevar', 'delivery'].map(m => `
          <button type="button" class="cart-mode-pill ${model.orderMeta.mode === m ? 'active' : ''}" data-action="order-mode" data-mode="${m}">${u.orderModes[m]}</button>
        `).join('');
      }
      if (refInput) {
        refInput.placeholder = u.refPlaceholders[model.orderMeta.mode] || u.refPlaceholders.llevar;
        if (refInput.value !== model.orderMeta.ref) refInput.value = model.orderMeta.ref;
      }
      if (noteInput) {
        noteInput.placeholder = u.notePlaceholder;
        if (noteInput.value !== model.orderMeta.note) noteInput.value = model.orderMeta.note;
      }

      if (minWarnEl) {
        if (totals.hasUnavailable) {
          minWarnEl.textContent = '⚠️ Tienes platos agotados o no disponibles en tu pedido. Retíralos para enviar por WhatsApp.';
          minWarnEl.style.display = 'block';
        } else if (!totals.meetsMin && totals.minOrder > 0) {
          minWarnEl.textContent = `⚠️ ${u.minOrderWarn(totals.minOrder, totals.missing)}`;
          minWarnEl.style.display = 'block';
        } else {
          minWarnEl.style.display = 'none';
        }
      }

      if (previewEl) {
        previewEl.textContent = model.buildWhatsAppOrderMessage();
        previewEl.style.display = 'block';
      }
      if (sendBtn) {
        sendBtn.style.display = 'flex';
        sendBtn.disabled = !totals.canSend;
      }
    }

    refreshCartPreview(model) {
      const previewEl = document.getElementById('cart-wa-preview');
      if (previewEl && model.cart.length > 0) {
        previewEl.textContent = model.buildWhatsAppOrderMessage();
      }
    }

    pulseCartBtn() {
      const btn = document.getElementById('float-cart-btn');
      if (btn) {
        btn.classList.remove('cart-btn-pulse');
        void btn.offsetWidth;
        btn.classList.add('cart-btn-pulse');
      }
    }

    flyToCart(sourceEl) {
      if (!sourceEl || !sourceEl.getBoundingClientRect || typeof document.createElement !== 'function') return;
      const target = document.getElementById('float-cart-btn');
      if (!target || !target.getBoundingClientRect) return;
      const sr = sourceEl.getBoundingClientRect();
      const tr = target.getBoundingClientRect();
      if (!sr.width && !sr.height) return;

      const orb = document.createElement('div');
      orb.className = 'fly-orb';
      orb.textContent = '🔥 +1';
      orb.style.left = `${sr.left + sr.width / 2 - 22}px`;
      orb.style.top = `${sr.top + sr.height / 2 - 14}px`;
      document.body.appendChild(orb);

      requestAnimationFrame(() => {
        const dx = (tr.left + tr.width / 2) - (sr.left + sr.width / 2);
        const dy = (tr.top + tr.height / 2) - (sr.top + sr.height / 2);
        orb.style.transform = `translate(${dx}px, ${dy}px) scale(0.45)`;
        orb.style.opacity = '0.2';
      });
      setTimeout(() => { if (orb.remove) orb.remove(); }, 620);
    }

    showToast(text) {
      const el = document.getElementById('app-toast');
      if (!el) return;
      el.textContent = text;
      el.classList.add('show');
      clearTimeout(this.toastTimer);
      this.toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
    }

    showUpsell(model) {
      const toast = document.getElementById('upsell-toast');
      const list = document.getElementById('upsell-list');
      if (!toast || !list) return;
      const lang = model.currentLang;
      list.innerHTML = model.data.UPSELL_OPTIONS.map((opt, idx) => `
        <div class="upsell-item">
          <div>
            <div class="upsell-item-name">${opt.icon} ${esc(opt.name[lang])}</div>
            <div class="upsell-item-price">+ S/ ${esc(opt.price)}</div>
          </div>
          <button type="button" class="upsell-add" data-action="add-upsell" data-idx="${idx}">+ S/ ${esc(opt.price)}</button>
        </div>`).join('');
      toast.classList.add('open');
      clearTimeout(this.upsellTimer);
      this.upsellTimer = setTimeout(() => this.hideUpsell(), 6500);
    }

    hideUpsell() {
      const toast = document.getElementById('upsell-toast');
      if (toast) toast.classList.remove('open');
    }

    getCardSelection(model, cardEl, dishKey) {
      const item = model.getEffectiveDishByKey(dishKey);
      if (!item) return { price: 0, sizeLabel: '', weight: '', cookId: '' };
      let price = parseFloat(item.price);
      let sizeLabel = '';
      let weight = item.weight || '';
      let priceTbd = !!item.priceTbd;

      if (cardEl && item.hasSizes && Array.isArray(item.sizes)) {
        const selSize = cardEl.querySelector('.size-opt.selected');
        if (selSize) {
          price = parseFloat(selSize.dataset.price);
          sizeLabel = selSize.dataset.sizeLabel || '';
          weight = selSize.dataset.weight || weight;
          priceTbd = selSize.dataset.tbd === '1' || !Number.isFinite(price) || price <= 0;
        }
      } else if (item.hasSizes && item.sizes && item.sizes[0]) {
        price = parseFloat(item.sizes[0].price);
        sizeLabel = item.sizes[0].label;
        weight = item.sizes[0].weight;
        priceTbd = !!item.sizes[0].priceTbd || !Number.isFinite(price) || price <= 0;
      }

      let cookId = '';
      if (item.hasCooking) {
        const defCook = model.data.DEFAULT_COOK_ID || 'medio';
        const selCook = cardEl ? cardEl.querySelector('.cook-opt.selected') : null;
        cookId = selCook ? selCook.dataset.cookId : defCook;
      }
      let sauceId = '';
      if (item.hasSauce && Array.isArray(model.data.PASTA_SAUCES) && model.data.PASTA_SAUCES[0]) {
        const selSauce = cardEl ? cardEl.querySelector('.sauce-opt.selected') : null;
        sauceId = selSauce ? selSauce.dataset.sauceId : model.data.PASTA_SAUCES[0].id;
      }
      return { price, sizeLabel, weight, cookId, sauceId, priceTbd };
    }

    openCustomizeModal(model, dishKey, initialSel) {
      const item = model.getEffectiveDishByKey(dishKey);
      if (!item || item.status !== 'available' || item.priceTbd) return;
      const u = model.getUi();
      const lang = model.currentLang;
      const body = document.getElementById('customize-modal-body');
      const modal = document.getElementById('customize-modal');
      if (!body || !modal) return;

      const basePrice = Number(initialSel ? initialSel.price : item.price);
      const sizeLabel = (initialSel && initialSel.sizeLabel) || (item.hasSizes && item.sizes[0] ? item.sizes[0].label : '');
      const weight = (initialSel && initialSel.weight) || item.weight || '';
      const defCook = model.data.DEFAULT_COOK_ID || 'medio';
      const cookId = item.hasCooking ? ((initialSel && initialSel.cookId) || defCook) : '';
      const sauceId = item.hasSauce && Array.isArray(model.data.PASTA_SAUCES) && model.data.PASTA_SAUCES[0]
        ? ((initialSel && initialSel.sauceId) || model.data.PASTA_SAUCES[0].id)
        : '';
      const sideEligible = model.isSectionSideEligible(item.secIdx);
      const defaultSide = sideEligible && model.data.SIDE_OPTIONS && model.data.SIDE_OPTIONS[0] ? model.data.SIDE_OPTIONS[0].id : '';

      model.customizeSelection = {
        dishKey,
        secIdx: item.secIdx,
        basePrice,
        sizeLabel,
        weight,
        cookId,
        sauceId,
        sideId: defaultSide,
        extraIds: []
      };

      const sizeGroup = item.hasSizes && Array.isArray(item.sizes) ? `
        <div class="custom-opt-group">
          <div class="custom-opt-label">${u.sizeLabel}</div>
          <div class="custom-pill-grid">
            ${item.sizes.map(s => `
              <button type="button" class="custom-pill ${s.label === sizeLabel ? 'selected' : ''}"
                      data-action="custom-size" data-label="${esc(s.label)}" data-price="${esc(s.price)}" data-weight="${esc(s.weight)}">
                ${esc(s.label)} (${esc(s.priceDisplay)})
              </button>`).join('')}
          </div>
        </div>` : '';

      const cookGroup = item.hasCooking ? `
        <div class="custom-opt-group">
          <div class="custom-opt-label">${u.cookLabel}</div>
          <div class="custom-pill-grid">
            ${model.data.COOKING_LEVELS.map(lvl => `
              <button type="button" class="custom-pill ${lvl.id === cookId ? 'selected' : ''}"
                      data-action="custom-cook" data-cook-id="${lvl.id}">
                🔥 ${esc((lvl.name[lang] || lvl.name.es).replace('\n', ' '))}
              </button>`).join('')}
          </div>
        </div>` : '';

      const activeSauce = sauceId ? (model.data.PASTA_SAUCES.find(s => s.id === sauceId) || model.data.PASTA_SAUCES[0]) : null;
      const sauceGroup = item.hasSauce && Array.isArray(model.data.PASTA_SAUCES) ? `
        <div class="custom-opt-group">
          <div class="custom-opt-label">${u.sauceLabel || 'Elige tu salsa'}</div>
          <div class="custom-pill-grid">
            ${model.data.PASTA_SAUCES.map(s => `
              <button type="button" class="custom-pill ${s.id === sauceId ? 'selected' : ''}"
                      data-action="custom-sauce" data-sauce-id="${s.id}">
                ${s.icon} ${esc(s.name[lang] || s.name.es)}
              </button>`).join('')}
          </div>
          ${activeSauce ? `<div class="cook-temp-hint" id="custom-sauce-hint" style="margin-top:.45rem;">🍝 ${esc(activeSauce.desc[lang] || activeSauce.desc.es)}</div>` : ''}
        </div>` : '';

      const sideGroup = sideEligible ? `
        <div class="custom-opt-group">
          <div class="custom-opt-label">${u.sideLabel}</div>
          <div class="custom-pill-grid">
            ${model.data.SIDE_OPTIONS.map(s => `
              <button type="button" class="custom-pill ${s.id === defaultSide ? 'selected' : ''}"
                      data-action="custom-side" data-side-id="${s.id}">
                ${s.icon} ${esc(s.name[lang] || s.name.es)}
              </button>`).join('')}
          </div>
        </div>` : '';

      const extrasGroup = `
        <div class="custom-opt-group">
          <div class="custom-opt-label">${u.extrasLabel}</div>
          <div class="custom-extras-list">
            ${model.data.EXTRA_OPTIONS.map(ex => `
              <label class="custom-extra-row" data-extra-wrap="${ex.id}">
                <span>
                  <input type="checkbox" data-action="custom-extra" value="${ex.id}"/>
                  ${ex.icon} ${esc(ex.name[lang] || ex.name.es)}
                </span>
                <span class="custom-extra-price">+ S/ ${ex.price.toFixed(0)}</span>
              </label>`).join('')}
          </div>
        </div>`;

      const name = item.name[lang] || item.name.es;
      body.innerHTML = `
        <div class="custom-dish-head">
          <img src="${esc(item.img)}" alt="${esc(name)}"/>
          <div>
            <div class="custom-dish-title">${esc(name)}</div>
            ${(lang !== 'es' && item.name && item.name.es) ? `<div class="card-es-sub">${esc(item.name.es)}</div>` : ''}
            <div class="custom-dish-base" id="custom-dish-meta">${esc(weight)} · S/ ${basePrice.toFixed(2)}</div>
          </div>
        </div>
        ${sizeGroup}
        ${cookGroup}
        ${sauceGroup}
        ${sideGroup}
        ${extrasGroup}
        <div class="custom-modal-footer">
          <div>
            <div style="font-size:.7rem;color:#888;text-transform:uppercase;">${u.cartTotal}</div>
            <div class="custom-total-price" id="custom-live-price">S/ ${basePrice.toFixed(2)}</div>
          </div>
          <button type="button" class="add-to-cart-btn" style="padding:.68rem 1.3rem;font-size:.9rem;" data-action="confirm-customize-add">${u.confirmAddBtn}</button>
        </div>`;

      modal.classList.add('open');
    }

    computeCustomizePrice(model) {
      const sel = model.customizeSelection;
      if (!sel) return 0;
      const extrasSum = (sel.extraIds || []).reduce((sum, id) => {
        const opt = model.data.EXTRA_OPTIONS.find(e => e.id === id);
        return sum + (opt ? Number(opt.price) : 0);
      }, 0);
      return Number(sel.basePrice) + extrasSum;
    }

    updateCustomizeTotalUI(model) {
      const total = this.computeCustomizePrice(model);
      const el = document.getElementById('custom-live-price');
      if (el) el.textContent = `S/ ${total.toFixed(2)}`;
      const metaEl = document.getElementById('custom-dish-meta');
      if (metaEl && model.customizeSelection) {
        const w = model.customizeSelection.weight || '';
        metaEl.textContent = `${w ? w + ' · ' : ''}Base S/ ${Number(model.customizeSelection.basePrice).toFixed(2)}`;
      }
    }

    openDetailModal(model, dishKey, cardEl) {
      const item = model.getEffectiveDishByKey(dishKey);
      if (!item) return;
      const u = model.getUi();
      const lang = model.currentLang;
      const sel = this.getCardSelection(model, cardEl, dishKey);

      const name = item.name[lang] || item.name.es;
      const desc = item.desc[lang] || item.desc.es;
      const meta = model.data.getDishMetaDetails(item.secIdx, item, lang);
      const pairing = model.data.PAIRINGS[item.name.es] || model.data.getSectionPairing(item.secIdx);
      const cookTxt = model.getCookLabel(sel.cookId);
      const sauceTxt = model.getSauceLabel(sel.sauceId);
      const isFav = model.favorites.includes(dishKey);
      const isSoldOut = item.status === 'soldout';
      const isTbd = !!item.priceTbd || !!sel.priceTbd;
      const defCook = model.data.DEFAULT_COOK_ID || 'medio';

      const sizeHTML = item.hasSizes && Array.isArray(item.sizes) ? `
        <div class="size-selector" style="border-radius:12px;margin-bottom:.8rem;border:1px solid #2c2c2c;">
          <p class="size-label">${u.sizeLabel}</p>
          <div class="size-opts">
            ${item.sizes.map(s => `
              <div class="size-opt ${(sel.sizeLabel ? s.label === sel.sizeLabel : s === item.sizes[0]) ? 'selected' : ''}"
                   data-action="modal-size" data-label="${esc(s.label)}" data-price="${esc(s.price)}" data-weight="${esc(s.weight)}" data-tbd="${s.priceTbd ? '1' : '0'}">
                <span class="s-weight">${esc(s.label)}</span>
                <span class="s-price">${s.priceTbd ? '&nbsp;' : esc(s.priceDisplay)}</span>
              </div>`).join('')}
          </div>
        </div>` : '';

      const cookHTML = item.hasCooking ? `
        <div class="cooking-selector" style="border-radius:12px;margin-bottom:.8rem;border:1px solid #2c2c2c;">
          <p class="cooking-label">${u.cookLabel}</p>
          <div class="cook-opts">
            ${model.data.COOKING_LEVELS.map(lvl => `
              <div class="cook-opt ${lvl.id === (sel.cookId || defCook) ? 'selected' : ''}"
                   data-action="modal-cook" data-cook-id="${lvl.id}" data-full="${esc(lvl.full)}">
                <img class="cook-thumb" src="${esc(lvl.thumb)}" alt=""/>
                <div class="heat-bar">${[1, 2, 3, 4, 5].map(n => `<span class="flame${n <= lvl.heat ? ' on' : ''}">🔥</span>`).join('')}</div>
                <div class="cook-name">${(lvl.name[lang] || lvl.name.es).replace('\n', '<br/>')}</div>
              </div>`).join('')}
          </div>
        </div>` : '';

      const detSauce = sel.sauceId ? (model.data.PASTA_SAUCES.find(s => s.id === sel.sauceId) || model.data.PASTA_SAUCES[0]) : null;
      const sauceHTML = item.hasSauce && Array.isArray(model.data.PASTA_SAUCES) ? `
        <div class="sauce-selector" style="border-radius:12px;margin-bottom:.8rem;border:1px solid #2c2c2c;">
          <p class="size-label">${u.sauceLabel || 'Elige tu salsa'}</p>
          <div class="custom-pill-grid" style="justify-content:center;">
            ${model.data.PASTA_SAUCES.map(s => `
              <button type="button" class="custom-pill ${s.id === sel.sauceId ? 'selected' : ''}"
                      data-action="modal-sauce" data-sauce-id="${s.id}">
                ${s.icon} ${esc(s.name[lang] || s.name.es)}
              </button>`).join('')}
          </div>
          ${detSauce ? `<div class="cook-temp-hint" id="modal-sauce-hint" style="margin-top:.45rem;">🍝 ${esc(detSauce.desc[lang] || detSauce.desc.es)}</div>` : ''}
        </div>` : '';

      const body = document.getElementById('detail-modal-body');
      if (!body) return;
      body.innerHTML = `
        <div class="photo-modal-img-wrap">
          <img class="photo-modal-img" id="detail-modal-photo" src="${esc(item.img)}" alt="${esc(name)}"/>
          <button type="button" class="fav-btn ${isFav ? 'active' : ''}" data-action="modal-fav" data-key="${esc(dishKey)}">${isFav ? '❤️' : '🤍'}</button>
          ${isSoldOut ? `<div class="card-soldout-tag">${u.soldOutBadge}</div>` : ''}
        </div>
        <h3 class="photo-modal-name">${esc(name)}</h3>
        ${(lang !== 'es' && item.name && item.name.es) ? `<div class="modal-es-sub">${esc(item.name.es)}</div>` : ''}
        <p class="photo-modal-desc">${esc(desc)}</p>
        <div class="photo-modal-meta">
          ${sel.weight ? `<span id="modal-weight-pill">⚖️ ${u.modalWeight}: ${esc(sel.weight)}</span>` : ''}
          ${cookTxt ? `<span id="modal-cook-pill">🔥 ${esc(cookTxt)}</span>` : ''}
          ${sauceTxt ? `<span id="modal-sauce-pill">🍝 ${esc(sauceTxt)}</span>` : ''}
          <span id="modal-price-pill">💰 ${isTbd ? esc(u.priceTbdLabel || 'Precio por confirmar') : `S/ ${Number(sel.price).toFixed(2)}`}</span>
        </div>
        ${sizeHTML}
        ${cookHTML}
        ${sauceHTML}
        <div class="photo-modal-block">
          <strong>🧂 ${u.modalIngredients}</strong>
          ${esc(meta.ingredients)}
        </div>
        <div class="photo-modal-block">
          <strong>⚠️ ${u.modalAllergens}</strong>
          ${esc(meta.allergens)}
        </div>
        ${pairing ? `
          <div class="photo-modal-block">
            <strong>${u.modalPairing}</strong>
            🍷 ${esc(pairing.wine[lang])} · 🥗 ${esc(pairing.side[lang])}
          </div>` : ''}
        <div class="photo-modal-actions">
          <button type="button" class="top-pill-btn" data-action="detail-to-cart">${u.viewCartBtn}</button>
          ${isSoldOut
            ? `<button type="button" class="add-to-cart-btn soldout-disabled" disabled>${u.soldOutBtn}</button>`
            : isTbd
              ? `<button type="button" class="add-to-cart-btn price-tbd-disabled" id="modal-add-btn" data-action="modal-add-cart" data-key="${esc(dishKey)}" disabled>${esc(u.priceTbdBtn || '⏳ Por confirmar')}</button>`
              : `<button type="button" class="add-to-cart-btn" id="modal-add-btn" data-action="modal-add-cart" data-key="${esc(dishKey)}">${u.addBtn}</button>`}
        </div>`;

      model.detailSelection = { dishKey, secIdx: item.secIdx, price: sel.price, sizeLabel: sel.sizeLabel, weight: sel.weight, cookId: sel.cookId, sauceId: sel.sauceId, priceTbd: isTbd };
      document.getElementById('detail-modal').classList.add('open');
    }

    openPromosModal(model) {
      const u = model.getUi();
      const lang = model.currentLang;
      const picks = model.getPromoDishes();

      const body = document.getElementById('promos-modal-body');
      if (!body) return;
      body.innerHTML = picks.slice(0, 8).map(item => {
        const name = item.name[lang] || item.name.es;
        const isSoldOut = item.status === 'soldout';
        const sb = model.data.SMART_BADGES[item.name.es];
        const tag = (item.flags && item.flags.promo) ? u.flagLabels.promo : (sb ? (sb[lang] || sb.es) : u.flagLabels.recommended);
        return `
          <div class="promo-card-row">
            <img src="${esc(item.img)}" alt="${esc(name)}"/>
            <div class="promo-card-info">
              <div class="promo-card-title">${esc(name)}</div>
              ${(lang !== 'es' && item.name && item.name.es) ? `<div class="card-es-sub">${esc(item.name.es)}</div>` : ''}
              <div class="promo-card-sub">${esc(tag)}${item.weight ? ' · ' + esc(item.weight) : ''}</div>
              <div class="promo-card-price">S/ ${esc(item.price)}</div>
            </div>
            ${isSoldOut
              ? `<button type="button" class="add-to-cart-btn soldout-disabled" disabled>${u.soldOutBtn}</button>`
              : `<button type="button" class="add-to-cart-btn" data-action="promo-add-cart" data-key="${esc(item.dishKey)}">${u.addBtn}</button>`}
          </div>`;
      }).join('');
      document.getElementById('promos-modal').classList.add('open');
    }

    openReserveModal(model) {
      const u = model.getUi();
      const today = new Date().toISOString().split('T')[0];
      const body = document.getElementById('reserve-modal-body');
      if (!body) return;
      body.innerHTML = `
        <div class="res-form">
          <div class="res-row-2">
            <div class="res-field">
              <label>${u.resName}</label>
              <input type="text" id="res-input-name" placeholder="Juan Pérez"/>
            </div>
            <div class="res-field">
              <label>${u.resPhone}</label>
              <input type="tel" id="res-input-phone" placeholder="987 654 321"/>
            </div>
          </div>
          <div class="res-row-2">
            <div class="res-field">
              <label>${u.resPeople}</label>
              <select id="res-input-people">
                ${[2, 3, 4, 5, 6, 8, 10, 12].map(n => `<option value="${n}">${n}</option>`).join('')}
              </select>
            </div>
            <div class="res-field">
              <label>${u.resDate}</label>
              <input type="date" id="res-input-date" value="${today}"/>
            </div>
          </div>
          <div class="res-field">
            <label>${u.resTime}</label>
            <input type="time" id="res-input-time" value="20:00"/>
          </div>
          <div class="res-field">
            <label>${u.resObs}</label>
            <textarea id="res-input-obs" placeholder="Ej. Mesa cerca de ventana, cumpleaños..."></textarea>
          </div>
          <button type="button" class="cart-wa-btn" data-action="send-reservation">${u.resSendWA}</button>
        </div>`;
      document.getElementById('reserve-modal').classList.add('open');
    }

    toggleCart(open) {
      const panel = document.getElementById('cart-panel');
      const overlay = document.getElementById('cart-overlay');
      if (!panel || !overlay) return;
      const isOpen = typeof open === 'boolean' ? open : !panel.classList.contains('open');
      panel.classList.toggle('open', isOpen);
      overlay.classList.toggle('open', isOpen);
    }

    closeModal(id) {
      const m = document.getElementById(id);
      if (m) m.classList.remove('open');
    }

    initSpotlight(card) {
      if (card.dataset.boundSpot) return;
      card.dataset.boundSpot = '1';
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    }

    initCooking(card, model) {
      if (card.dataset.boundCook) return;
      card.dataset.boundCook = '1';
      const opts = card.querySelectorAll('.cook-opt');
      if (!opts.length) return;
      const imgCook = card.querySelector('.img-cooking');
      const hintEl = card.querySelector('.cook-temp-hint');
      let selected = card.querySelector('.cook-opt.selected') || opts[0] || null;
      let userClicked = false;
      const updateHint = (cookId) => {
        if (!hintEl) return;
        const h = model.data.COOK_HINTS[cookId];
        if (h) hintEl.textContent = `🔥 ${h[model.currentLang] || h.es}`;
      };
      opts.forEach(opt => {
        const src = opt.dataset.full;
        const pre = new Image(); pre.src = src;
        opt.addEventListener('mouseenter', () => {
          imgCook.src = src;
          requestAnimationFrame(() => imgCook.classList.add('visible'));
          updateHint(opt.dataset.cookId);
        });
        opt.addEventListener('mouseleave', () => {
          if (!userClicked) imgCook.classList.remove('visible');
          else if (selected) { imgCook.src = selected.dataset.full; }
          if (selected) updateHint(selected.dataset.cookId);
        });
        opt.addEventListener('click', (e) => {
          e.stopPropagation();
          selected = opt;
          userClicked = true;
          opts.forEach(o => o.classList.remove('selected'));
          opt.classList.add('selected');
          imgCook.src = src;
          requestAnimationFrame(() => imgCook.classList.add('visible'));
          updateHint(opt.dataset.cookId);
        });
      });
    }

    initSizes(card, model) {
      if (card.dataset.boundSize) return;
      card.dataset.boundSize = '1';
      const opts = card.querySelectorAll('.size-opt');
      if (!opts.length) return;
      const priceEl = card.querySelector('.card-price');
      const weightEl = card.querySelector('.photo-weight');
      const actionSlot = card.querySelector('.card-action-slot');
      const itemKey = card.dataset.key;
      const item = itemKey ? model.getEffectiveDishByKey(itemKey) : null;
      const u = model.getUi();

      opts.forEach(opt => {
        opt.addEventListener('click', (e) => {
          e.stopPropagation();
          opts.forEach(o => o.classList.remove('selected'));
          opt.classList.add('selected');
          const p = parseFloat(opt.dataset.price);
          const isTbd = opt.dataset.tbd === '1' || !Number.isFinite(p) || p <= 0;
          card.classList.toggle('is-price-tbd', isTbd);
          if (priceEl) {
            priceEl.classList.toggle('card-price-tbd', isTbd);
            priceEl.innerHTML = isTbd
              ? esc(u.priceTbdLabel || 'Precio por confirmar')
              : `S/ ${esc(opt.dataset.price)} <span>${u.soles}</span>`;
          }
          if (weightEl) weightEl.textContent = opt.dataset.weight;
          if (actionSlot && item) {
            const qty = model.getDishCartQty(itemKey);
            actionSlot.innerHTML = this.buildCardFooterActionHTML(model, Object.assign({}, item, { priceTbd: isTbd }), qty);
          }
        });
      });
    }

    initSauces(card, model) {
      if (card.dataset.boundSauce) return;
      card.dataset.boundSauce = '1';
      const opts = card.querySelectorAll('.sauce-opt');
      if (!opts.length) return;
      const hintEl = card.querySelector('.sauce-desc-hint');
      opts.forEach(opt => {
        opt.addEventListener('click', (e) => {
          e.stopPropagation();
          opts.forEach(o => o.classList.remove('selected'));
          opt.classList.add('selected');
          const sauce = (model.data.PASTA_SAUCES || []).find(s => s.id === opt.dataset.sauceId);
          if (hintEl && sauce) hintEl.textContent = `🍝 ${sauce.desc[model.currentLang] || sauce.desc.es}`;
        });
      });
    }

    init3D(scene, onOpenDetail) {
      if (scene.dataset.bound3d) return;
      scene.dataset.bound3d = '1';
      const inner = scene.querySelector('.photo-inner');
      const glare = scene.querySelector('.photo-glare');
      const edge = scene.querySelector('.photo-edge');
      const MAX_Y = 42, MAX_X = 18, LERP = 0.09;
      let rotY = 0, rotX = 0, targetY = 0, targetX = 0, isDragging = false, startX = 0, startY = 0, downX = 0, downY = 0, hoverX = 0, hoverY = 0, frameId = null;
      const lerp = (a, b, t) => a + (b - a) * t;

      function ensureLoop() {
        if (!frameId) frameId = requestAnimationFrame(tick);
      }

      function tick() {
        if (!document.contains(scene)) {
          frameId = null;
          return;
        }
        if (!isDragging) { targetY = hoverX; targetX = hoverY; }
        rotY = lerp(rotY, targetY, LERP);
        rotX = lerp(rotX, targetX, LERP);
        const settled = !isDragging &&
          Math.abs(rotY - targetY) < 0.04 &&
          Math.abs(rotX - targetX) < 0.04;
        if (settled) {
          rotY = targetY;
          rotX = targetX;
        }
        inner.style.transform = `perspective(900px) rotateY(${rotY}deg) rotateX(${rotX}deg)`;
        const gx = 50 - rotY * 1.2, gy = 30 - rotX * 2.5, intens = Math.min(1, (Math.abs(rotY) + Math.abs(rotX)) / 20);
        glare.style.background = `radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0.08) 40%, transparent 65%)`;
        glare.style.opacity = intens;
        const side = rotY > 0 ? 'right' : 'left', rim = Math.abs(rotY) / MAX_Y;
        edge.style.background = `linear-gradient(to ${side}, rgba(232,25,25,${rim * 0.3}) 0%, transparent 40%)`;
        edge.style.opacity = rim;
        const card = scene.closest('.card');
        if (card) card.style.boxShadow = `${-rotY * 0.6}px ${rotX * 0.5}px ${16 + Math.abs(rotY)}px rgba(0,0,0,${0.3 + (Math.abs(rotY) / MAX_Y) * 0.25})`;

        if (settled && targetY === 0 && targetX === 0) {
          frameId = null;
        } else {
          frameId = requestAnimationFrame(tick);
        }
      }

      const onWinMove = (e) => {
        if (!isDragging) return;
        const w = Math.max(1, scene.clientWidth);
        const h = Math.max(1, scene.clientHeight);
        targetY = Math.max(-MAX_Y, Math.min(MAX_Y, (e.clientX - startX) / w * MAX_Y * 2.2));
        targetX = Math.max(-MAX_X, Math.min(MAX_X, -(e.clientY - startY) / h * MAX_X * 2));
        startX = e.clientX; startY = e.clientY;
        ensureLoop();
      };
      const onWinUp = () => {
        if (!isDragging) return;
        isDragging = false;
        scene.classList.remove('dragging');
        ensureLoop();
      };

      scene.addEventListener('mousedown', e => {
        if (e.target.closest('button')) return;
        isDragging = true; startX = e.clientX; startY = e.clientY; downX = e.clientX; downY = e.clientY;
        scene.classList.add('dragging'); e.preventDefault();
        ensureLoop();
      });
      window.addEventListener('mousemove', onWinMove);
      scene.addEventListener('mouseup', e => {
        if (!isDragging) return;
        const dist = Math.hypot(e.clientX - downX, e.clientY - downY);
        if (dist < 6 && !e.target.closest('button') && onOpenDetail) {
          onOpenDetail(scene.dataset.key, scene.closest('.card'));
        }
      });
      window.addEventListener('mouseup', onWinUp);
      scene.addEventListener('mousemove', e => {
        if (isDragging) return;
        const r = scene.getBoundingClientRect();
        if (!r.width || !r.height) return;
        hoverX = ((e.clientX - r.left) / r.width - 0.5) * 12;
        hoverY = -((e.clientY - r.top) / r.height - 0.5) * 7;
        ensureLoop();
      });
      scene.addEventListener('mouseleave', () => { if (!isDragging) { hoverX = 0; hoverY = 0; ensureLoop(); } });

      scene.addEventListener('touchstart', e => {
        if (e.target.closest('button')) return;
        isDragging = true; startX = e.touches[0].clientX; startY = e.touches[0].clientY; downX = startX; downY = startY;
        scene.classList.add('dragging');
        ensureLoop();
      }, { passive: true });
      scene.addEventListener('touchmove', e => {
        if (!isDragging) return;
        const w = Math.max(1, scene.clientWidth);
        const h = Math.max(1, scene.clientHeight);
        targetY = Math.max(-MAX_Y, Math.min(MAX_Y, (e.touches[0].clientX - startX) / w * MAX_Y * 2.2));
        targetX = Math.max(-MAX_X, Math.min(MAX_X, -(e.touches[0].clientY - startY) / h * MAX_X * 2));
        startX = e.touches[0].clientX; startY = e.touches[0].clientY;
        ensureLoop();
      }, { passive: true });
      scene.addEventListener('touchend', e => {
        if (isDragging && e.changedTouches && e.changedTouches[0]) {
          const dist = Math.hypot(e.changedTouches[0].clientX - downX, e.changedTouches[0].clientY - downY);
          if (dist < 8 && !e.target.closest('button') && onOpenDetail) {
            onOpenDetail(scene.dataset.key, scene.closest('.card'));
          }
        }
        isDragging = false; scene.classList.remove('dragging'); hoverX = 0; hoverY = 0;
        ensureLoop();
      });

      if (typeof MutationObserver === 'function') {
        const obs = new MutationObserver(() => {
          if (!document.contains(scene)) {
            if (frameId) cancelAnimationFrame(frameId);
            frameId = null;
            window.removeEventListener('mousemove', onWinMove);
            window.removeEventListener('mouseup', onWinUp);
            obs.disconnect();
          }
        });
        obs.observe(document.body, { childList: true, subtree: true });
      }
    }
  }

  global.MenuView = MenuView;
})(window);
