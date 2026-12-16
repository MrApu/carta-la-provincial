(function (global) {
  'use strict';

  function compressImageToWebP(file, maxW, quality, callback) {
    const reader = new FileReader();
    reader.onload = function (ev) {
      const rawUrl = ev.target && ev.target.result;
      if (!rawUrl || typeof Image !== 'function' || typeof document.createElement !== 'function') {
        callback({ dataUrl: rawUrl || '', format: 'Original', kb: 0 });
        return;
      }
      const img = new Image();
      img.onload = function () {
        try {
          const ratio = img.width > maxW ? maxW / img.width : 1;
          const w = Math.max(1, Math.round(img.width * ratio));
          const h = Math.max(1, Math.round(img.height * ratio));
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext && canvas.getContext('2d');
          if (!ctx) {
            callback({ dataUrl: rawUrl, format: 'Original', kb: Math.round((rawUrl.length * 0.75) / 1024) });
            return;
          }
          ctx.drawImage(img, 0, 0, w, h);
          let out = canvas.toDataURL('image/webp', quality);
          let fmt = 'WebP';
          if (!out || !out.startsWith('data:image/webp')) {
            out = canvas.toDataURL('image/jpeg', quality);
            fmt = 'JPEG';
          }
          const kb = Math.max(1, Math.round(((out.split(',')[1] || '').length * 0.75) / 1024));
          callback({ dataUrl: out, format: fmt, kb });
        } catch (err) {
          callback({ dataUrl: rawUrl, format: 'Original', kb: 0 });
        }
      };
      img.onerror = function () { callback({ dataUrl: rawUrl, format: 'Original', kb: 0 }); };
      img.src = rawUrl;
    };
    reader.readAsDataURL(file);
  }

  class AppController {
    constructor(model, menuView, adminView) {
      this.model = model;
      this.menuView = menuView;
      this.adminView = adminView;
      this.brandClickTimes = [];
    }

    init() {
      this.bindEvents();
      this.menuView.initLangDropdown(this.model);
      this.refreshMenuAndQr();

      // Secret route boot (?admin=1 / #admin / #gestion)
      if (this.model.openAdminOnBoot) {
        this.openAdminLoginOrPanel();
      }
    }

    refreshMenuAndQr() {
      this.menuView.updateStaticUI(this.model);
      this.menuView.renderToolbar(this.model);
      this.menuView.renderQrSection(this.model);
      this.menuView.renderMenu(this.model, this.handleOpenDetail.bind(this));
      this.menuView.renderCart(this.model);
    }

    handleOpenDetail(dishKey, cardEl) {
      this.menuView.openDetailModal(this.model, dishKey, cardEl);
    }

    openAdminLoginOrPanel(tab) {
      this.adminView.openModal(this.model, tab);
    }

    setAllAccordionsOpen(openState) {
      const m = this.model;
      const v = this.menuView;
      const isOpen = !!openState;
      m.toggleAllSections(isOpen);
      ['recommended-section', 'favs-section'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.toggle('open', isOpen);
      });
      m.data.MENU.sections.forEach((_, idx) => {
        const el = document.getElementById(`acc-section-${idx}`);
        if (el) el.classList.toggle('open', isOpen);
      });
      if (isOpen) {
        v.initVisibleCards(m, this.handleOpenDetail.bind(this));
      }
    }

    syncDraftFromInputs() {
      const m = this.model;
      const d = m.adminDraft;
      if (!d) return;
      const lang = m.adminEditLang || 'es';

      const nameInp = document.getElementById('cms-dish-name');
      const descInp = document.getElementById('cms-dish-desc');
      if (nameInp) d.name[lang] = nameInp.value;
      if (descInp) d.desc[lang] = descInp.value;

      const secSel = document.getElementById('cms-dish-sec');
      if (secSel && !secSel.disabled) d.secIdx = Number(secSel.value);

      const statusSel = document.getElementById('cms-dish-status');
      if (statusSel) d.status = statusSel.value;

      const priceInp = document.getElementById('cms-dish-price');
      if (priceInp && String(priceInp.value).trim() !== '') {
        const rawP = Number(priceInp.value);
        d.price = (Number.isFinite(rawP) && rawP >= 0) ? rawP.toFixed(2) : d.price;
      }

      if (Array.isArray(d.sizes)) {
        d.sizes.forEach((s, idx) => {
          const inp = document.querySelector(`[data-draft-size="${idx}"]`);
          if (inp && String(inp.value).trim() !== '') {
            const rawSp = Number(inp.value);
            s.price = (Number.isFinite(rawSp) && rawSp >= 0) ? rawSp.toFixed(2) : s.price;
          }
        });
      }

      const weightInp = document.getElementById('cms-dish-weight');
      if (weightInp) d.weight = weightInp.value;

      const orderInp = document.getElementById('cms-dish-order');
      if (orderInp && String(orderInp.value).trim() !== '') {
        const rawOrd = Number(orderInp.value);
        if (Number.isFinite(rawOrd)) d.order = rawOrd;
      }

      const imgUrlInp = document.getElementById('cms-dish-img-url');
      if (imgUrlInp && imgUrlInp.value.trim()) d.img = imgUrlInp.value.trim();

      const recChk = document.getElementById('cms-flag-rec');
      const bestChk = document.getElementById('cms-flag-best');
      const newChk = document.getElementById('cms-flag-new');
      const promoChk = document.getElementById('cms-flag-promo');
      const cookChk = document.getElementById('cms-dish-cook');
      const sauceChk = document.getElementById('cms-dish-sauce');
      if (recChk) d.flags.recommended = !!recChk.checked;
      if (bestChk) d.flags.bestSeller = !!bestChk.checked;
      if (newChk) d.flags.isNew = !!newChk.checked;
      if (promoChk) d.flags.promo = !!promoChk.checked;
      if (cookChk) d.hasCooking = !!cookChk.checked;
      if (sauceChk) d.hasSauce = !!sauceChk.checked;
    }

    saveDraftDish() {
      const m = this.model;
      this.syncDraftFromInputs();
      const d = m.adminDraft;
      if (!d) return false;

      const fallbackName = (d.name.es || d.name.en || d.name.fr || d.name.it || '').trim();
      if (!fallbackName) {
        this.adminView.showFeedback('❌ Ingresa un nombre para el plato.', true);
        return false;
      }
      ['es', 'en', 'fr', 'it'].forEach(l => {
        if (!String(d.name[l] || '').trim()) d.name[l] = fallbackName;
        const fallbackDesc = (d.desc.es || d.desc.en || d.desc.fr || d.desc.it || '').trim();
        if (!String(d.desc[l] || '').trim() && fallbackDesc) d.desc[l] = fallbackDesc;
      });

      if (d.isNewDish) {
        const createdId = m.createCustomDish({
          secIdx: d.secIdx,
          name: d.name,
          desc: d.desc,
          price: d.price,
          weight: d.weight,
          hasCooking: d.hasCooking,
          hasSauce: d.hasSauce,
          img: d.img,
          status: d.status,
          flags: d.flags,
          order: d.order
        });
        if (!createdId) {
          this.adminView.showFeedback('⚠️ Espacio local lleno. Reduce el tamaño de imagen.', true);
          return false;
        }
        m.adminEditingKey = null;
        m.adminDraft = null;
        this.refreshMenuAndQr();
        this.adminView.render(m, `✓ Nuevo plato creado: ${d.name.es}`);
        return true;
      }

      const patch = {
        name: d.name,
        desc: d.desc,
        weight: d.weight,
        order: d.order,
        status: d.status,
        hasCooking: d.hasCooking,
        hasSauce: d.hasSauce,
        flags: d.flags,
        img: d.img
      };
      if (d.isCustom) patch.secIdx = d.secIdx;

      if (Array.isArray(d.sizes)) {
        patch.sizesPrices = d.sizes.map(s => Number(s.price).toFixed(2));
        patch.price = patch.sizesPrices[0];
      } else {
        patch.price = Number(d.price).toFixed(2);
      }

      const ok = m.updateDishOverride(d.dishKey, patch);
      if (!ok) {
        this.adminView.showFeedback('⚠️ Espacio local lleno (localStorage). Usa imagen más ligera o URL.', true);
        return false;
      }

      m.adminEditingKey = null;
      m.adminDraft = null;
      this.refreshMenuAndQr();
      this.adminView.render(m, `✓ Plato actualizado: ${d.name.es}`);
      return true;
    }

    handleAction(action, target, event) {
      const m = this.model;
      const v = this.menuView;
      const av = this.adminView;

      switch (action) {
        case 'select-lang': {
          m.setLang(target.dataset.lang);
          v.initLangDropdown(m);
          const dd = document.getElementById('lang-menu-dropdown');
          if (dd) dd.classList.remove('show');
          this.refreshMenuAndQr();
          if (document.getElementById('promos-modal').classList.contains('open')) v.openPromosModal(m);
          if (document.getElementById('reserve-modal').classList.contains('open')) v.openReserveModal(m);
          if (document.getElementById('detail-modal').classList.contains('open') && m.detailSelection) {
            v.openDetailModal(m, m.detailSelection.dishKey, null);
          }
          if (document.getElementById('customize-modal').classList.contains('open') && m.customizeSelection) {
            const prev = Object.assign({}, m.customizeSelection);
            v.openCustomizeModal(m, prev.dishKey, {
              price: prev.basePrice,
              sizeLabel: prev.sizeLabel,
              weight: prev.weight,
              cookId: prev.cookId,
              sauceId: prev.sauceId
            });
          }
          break;
        }
        case 'set-filter':
          m.setFilter(target.dataset.filter);
          v.renderToolbar(m);
          v.renderMenu(m, this.handleOpenDetail.bind(this));
          break;

        case 'reset-filters': {
          m.resetAllFilters();
          const inp = document.getElementById('menu-search-input');
          if (inp) inp.value = '';
          const clr = document.getElementById('search-clear-btn');
          if (clr) clr.classList.remove('show');
          v.renderToolbar(m);
          v.renderMenu(m, this.handleOpenDetail.bind(this));
          break;
        }
        case 'toggle-recommended-sec': {
          m.toggleRecommendedSection();
          const recEl = document.getElementById('recommended-section');
          if (recEl) {
            recEl.classList.toggle('open', m.recommendedOpen);
            if (m.recommendedOpen) v.updateSectionCards(recEl, m, this.handleOpenDetail.bind(this));
          }
          break;
        }
        case 'toggle-section': {
          const secIdx = Number(target.dataset.sec);
          m.toggleSection(secIdx);
          const secEl = document.getElementById(`acc-section-${secIdx}`);
          if (secEl) {
            secEl.classList.toggle('open', !!m.openSections[secIdx]);
            if (m.openSections[secIdx]) v.updateSectionCards(secEl, m, this.handleOpenDetail.bind(this));
          }
          break;
        }
        case 'toggle-fav-sec': {
          m.toggleFavSection();
          const favEl = document.getElementById('favs-section');
          if (favEl) {
            favEl.classList.toggle('open', m.favSectionOpen);
            if (m.favSectionOpen) v.updateSectionCards(favEl, m, this.handleOpenDetail.bind(this));
          }
          break;
        }
        case 'clear-favs':
          m.clearFavorites();
          v.renderMenu(m, this.handleOpenDetail.bind(this));
          break;

        case 'toggle-fav': {
          event.stopPropagation();
          m.toggleFavorite(target.dataset.key);
          v.renderMenu(m, this.handleOpenDetail.bind(this));
          break;
        }
        case 'open-detail': {
          event.stopPropagation();
          v.openDetailModal(m, target.dataset.key, target.closest('.card'));
          break;
        }
        case 'add-card-cart': {
          const dishKey = target.dataset.key;
          const item = m.getEffectiveDishByKey(dishKey);
          if (!item || item.status !== 'available') return;
          const sel = v.getCardSelection(m, target.closest('.card'), dishKey);

          if (m.isSectionCustomizable(item.secIdx)) {
            v.openCustomizeModal(m, dishKey, sel);
            return;
          }

          v.flyToCart(target);
          m.addToCart({
            dishKey,
            secIdx: item.secIdx,
            sizeLabel: sel.sizeLabel,
            weight: sel.weight,
            cookId: sel.cookId,
            sauceId: sel.sauceId,
            price: sel.price
          });
          v.renderCart(m);
          v.pulseCartBtn();
          break;
        }
        case 'custom-size': {
          target.parentElement.querySelectorAll('.custom-pill').forEach(p => p.classList.remove('selected'));
          target.classList.add('selected');
          if (m.customizeSelection) {
            m.customizeSelection.sizeLabel = target.dataset.label || '';
            m.customizeSelection.basePrice = parseFloat(target.dataset.price || 0);
            m.customizeSelection.weight = target.dataset.weight || '';
            v.updateCustomizeTotalUI(m);
          }
          break;
        }
        case 'custom-cook': {
          target.parentElement.querySelectorAll('.custom-pill').forEach(p => p.classList.remove('selected'));
          target.classList.add('selected');
          if (m.customizeSelection) {
            m.customizeSelection.cookId = target.dataset.cookId || '';
          }
          break;
        }
        case 'custom-sauce': {
          target.parentElement.querySelectorAll('.custom-pill').forEach(p => p.classList.remove('selected'));
          target.classList.add('selected');
          if (m.customizeSelection) {
            m.customizeSelection.sauceId = target.dataset.sauceId || '';
            const hintEl = document.getElementById('custom-sauce-hint');
            const sauce = (m.data.PASTA_SAUCES || []).find(s => s.id === m.customizeSelection.sauceId);
            if (hintEl && sauce) hintEl.textContent = sauce.desc[m.currentLang] || sauce.desc.es;
          }
          break;
        }
        case 'custom-side': {
          target.parentElement.querySelectorAll('.custom-pill').forEach(p => p.classList.remove('selected'));
          target.classList.add('selected');
          if (m.customizeSelection) {
            m.customizeSelection.sideId = target.dataset.sideId || '';
          }
          break;
        }
        case 'confirm-customize-add': {
          const sel = m.customizeSelection;
          if (!sel) return;
          const total = v.computeCustomizePrice(m);
          const ok = m.addToCart({
            dishKey: sel.dishKey,
            secIdx: sel.secIdx,
            sizeLabel: sel.sizeLabel,
            weight: sel.weight,
            cookId: sel.cookId,
            sauceId: sel.sauceId,
            sideId: sel.sideId,
            extraIds: sel.extraIds,
            price: total
          });
          v.closeModal('customize-modal');
          if (ok) {
            v.renderCart(m);
            v.pulseCartBtn();
            const secObj = m.data.MENU.sections[sel.secIdx];
            if (secObj && secObj.customMode === 'grill') v.showUpsell(m);
          }
          break;
        }
        case 'card-qty': {
          const dishKey = target.dataset.key;
          const delta = Number(target.dataset.delta);
          if (delta > 0) {
            const item = m.getEffectiveDishByKey(dishKey);
            if (!item || item.status !== 'available') return;
            const sel = v.getCardSelection(m, target.closest('.card'), dishKey);
            if (m.isSectionCustomizable(item.secIdx)) {
              v.openCustomizeModal(m, dishKey, sel);
              return;
            }
            v.flyToCart(target);
            m.addToCart({ dishKey, secIdx: item.secIdx, sizeLabel: sel.sizeLabel, weight: sel.weight, cookId: sel.cookId, sauceId: sel.sauceId, price: sel.price });
            v.pulseCartBtn();
          } else {
            m.decrementLastDishInCart(dishKey);
          }
          v.renderCart(m);
          break;
        }
        case 'cart-qty':
          m.updateCartQty(Number(target.dataset.idx), Number(target.dataset.delta));
          v.renderCart(m);
          break;

        case 'cart-remove':
          m.removeCartItem(Number(target.dataset.idx));
          v.renderCart(m);
          break;

        case 'order-mode':
          m.orderMeta.mode = target.dataset.mode;
          if (m.orderMeta.mode === 'mesa' && m.detectedTable && !m.orderMeta.ref.trim()) {
            m.orderMeta.ref = `Mesa ${m.detectedTable}`;
          }
          v.renderCart(m);
          break;

        case 'add-upsell': {
          const opt = m.data.UPSELL_OPTIONS[Number(target.dataset.idx)];
          if (!opt) return;
          m.addToCart({ customId: opt.id, customName: opt.name, weight: opt.weight, price: parseFloat(opt.price) });
          v.renderCart(m);
          v.pulseCartBtn();
          target.textContent = m.getUi().addedToast;
          clearTimeout(v.upsellTimer);
          v.upsellTimer = setTimeout(() => v.hideUpsell(), 3500);
          break;
        }
        case 'modal-size': {
          target.parentElement.querySelectorAll('.size-opt').forEach(o => o.classList.remove('selected'));
          target.classList.add('selected');
          if (m.detailSelection) {
            m.detailSelection.sizeLabel = target.dataset.label;
            m.detailSelection.price = parseFloat(target.dataset.price);
            m.detailSelection.weight = target.dataset.weight;
          }
          const wp = document.getElementById('modal-weight-pill');
          const pp = document.getElementById('modal-price-pill');
          if (wp) wp.textContent = `⚖️ ${m.getUi().modalWeight}: ${target.dataset.weight}`;
          if (pp) pp.textContent = `💰 S/ ${Number(target.dataset.price).toFixed(2)}`;
          break;
        }
        case 'modal-cook': {
          target.parentElement.querySelectorAll('.cook-opt').forEach(o => o.classList.remove('selected'));
          target.classList.add('selected');
          if (m.detailSelection) m.detailSelection.cookId = target.dataset.cookId;
          const cp = document.getElementById('modal-cook-pill');
          if (cp) cp.textContent = `🔥 ${m.getCookLabel(target.dataset.cookId)}`;
          const img = document.getElementById('detail-modal-photo');
          if (img && target.dataset.full) img.src = target.dataset.full;
          break;
        }
        case 'modal-sauce': {
          target.parentElement.querySelectorAll('.custom-pill').forEach(o => o.classList.remove('selected'));
          target.classList.add('selected');
          if (m.detailSelection) m.detailSelection.sauceId = target.dataset.sauceId;
          const sp = document.getElementById('modal-sauce-pill');
          if (sp) sp.textContent = `🍝 ${m.getSauceLabel(target.dataset.sauceId)}`;
          const sh = document.getElementById('modal-sauce-hint');
          const sauce = (m.data.PASTA_SAUCES || []).find(s => s.id === target.dataset.sauceId);
          if (sh && sauce) sh.textContent = `🍝 ${sauce.desc[m.currentLang] || sauce.desc.es}`;
          break;
        }
        case 'modal-fav': {
          const key = target.dataset.key;
          m.toggleFavorite(key);
          v.renderMenu(m, this.handleOpenDetail.bind(this));
          v.openDetailModal(m, key, null);
          break;
        }
        case 'detail-to-cart':
          v.closeModal('detail-modal');
          v.toggleCart(true);
          break;

        case 'modal-add-cart': {
          const key = target.dataset.key;
          const item = m.getEffectiveDishByKey(key);
          if (!item || item.status !== 'available') return;
          const ds = m.detailSelection || { dishKey: key, secIdx: item.secIdx, price: parseFloat(item.price), sizeLabel: '', weight: '', cookId: '', sauceId: '' };
          if (m.isSectionCustomizable(item.secIdx)) {
            v.closeModal('detail-modal');
            v.openCustomizeModal(m, key, ds);
            return;
          }
          m.addToCart({ dishKey: key, secIdx: item.secIdx, sizeLabel: ds.sizeLabel, weight: ds.weight, cookId: ds.cookId, sauceId: ds.sauceId, price: ds.price });
          v.renderCart(m);
          v.pulseCartBtn();
          target.textContent = m.getUi().addedToast;
          setTimeout(() => { target.textContent = m.getUi().addBtn; }, 900);
          break;
        }
        case 'promo-add-cart': {
          const key = target.dataset.key;
          const item = m.getEffectiveDishByKey(key);
          if (!item || item.status !== 'available') return;
          const defSauce = item.hasSauce && m.data.PASTA_SAUCES && m.data.PASTA_SAUCES[0] ? m.data.PASTA_SAUCES[0].id : '';
          if (m.isSectionCustomizable(item.secIdx)) {
            v.closeModal('promos-modal');
            v.openCustomizeModal(m, key, { price: Number(item.price), sizeLabel: '', weight: item.weight || '', cookId: item.hasCooking ? 'medio' : '', sauceId: defSauce });
            return;
          }
          m.addToCart({ dishKey: key, secIdx: item.secIdx, weight: item.weight || '', cookId: item.hasCooking ? 'medio' : '', sauceId: defSauce, price: Number(item.price) });
          v.renderCart(m);
          v.pulseCartBtn();
          target.textContent = m.getUi().addedToast;
          break;
        }
        case 'send-reservation': {
          const u = m.getUi();
          const name = (document.getElementById('res-input-name').value || '').trim() || 'Cliente';
          const phone = (document.getElementById('res-input-phone').value || '').trim();
          const people = document.getElementById('res-input-people').value || '4';
          const date = document.getElementById('res-input-date').value || '-';
          const time = document.getElementById('res-input-time').value || '20:00';
          const obs = (document.getElementById('res-input-obs').value || '').trim();
          const msg = u.resWaMsg(name, phone, people, date, time, obs);
          global.open(`https://wa.me/${m.getWhatsAppPhone()}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
          break;
        }

        /* ═══ ADMIN ACTIONS ═══ */
        case 'admin-login-submit': {
          const uInp = document.getElementById('admin-user-input');
          const pInp = document.getElementById('admin-pass-input');
          const errEl = document.getElementById('admin-login-err');
          if (m.verifyAdminCredentials(uInp ? uInp.value : '', pInp ? pInp.value : '')) {
            av.render(m, '✓ Sesión de Administrador iniciada');
            this.refreshMenuAndQr();
          } else if (errEl) {
            errEl.textContent = '❌ Usuario o contraseña incorrectos.';
          }
          break;
        }
        case 'admin-logout':
          m.logoutAdmin();
          av.closeModal();
          this.refreshMenuAndQr();
          break;

        case 'admin-tab':
          if (m.adminTab === 'dishes' && m.adminEditingKey !== null) {
            this.syncDraftFromInputs();
          }
          m.adminTab = target.dataset.tab;
          av.render(m);
          break;

        case 'admin-new-dish':
          av.startDraft(m, 'new');
          av.render(m);
          break;

        case 'admin-edit-dish': {
          event.stopPropagation();
          m.adminTab = 'dishes';
          av.startDraft(m, target.dataset.key);
          av.openModal(m, 'dishes');
          break;
        }
        case 'admin-edit-lang': {
          this.syncDraftFromInputs();
          m.adminEditLang = target.dataset.lang;
          av.render(m);
          break;
        }
        case 'admin-cancel-edit':
          m.adminEditingKey = null;
          m.adminDraft = null;
          av.render(m);
          break;

        case 'admin-save-cms-dish':
          this.saveDraftDish();
          break;

        case 'admin-delete-custom': {
          const key = target.dataset.key;
          if (m.deleteCustomDish(key)) {
            m.adminEditingKey = null;
            m.adminDraft = null;
            this.refreshMenuAndQr();
            av.render(m, '🗑️ Plato personalizado eliminado');
          }
          break;
        }
        case 'admin-reset-dish': {
          const key = target.dataset.key;
          m.resetDishOverride(key);
          m.adminEditingKey = null;
          m.adminDraft = null;
          this.refreshMenuAndQr();
          av.render(m, '↺ Plato restaurado a valores originales');
          break;
        }
        case 'admin-reset-all':
          m.resetAllOverrides();
          m.adminEditingKey = null;
          m.adminDraft = null;
          this.refreshMenuAndQr();
          av.render(m, '↺ Platos base restaurados');
          break;

        case 'admin-test-table': {
          const tbl = target.dataset.table;
          m.setDetectedTable(tbl);
          this.refreshMenuAndQr();
          av.closeModal();
          v.showToast(`🪑 Modo Mesa ${tbl} activado`);
          break;
        }
        case 'admin-clear-table':
          m.setDetectedTable('');
          this.refreshMenuAndQr();
          av.render(m, '✓ Vista de mesa específica desactivada');
          break;

        case 'admin-use-current-url': {
          const inp = document.getElementById('admin-qr-url');
          if (inp && global.location && global.location.href) {
            inp.value = global.location.href.split('#')[0].split('?')[0];
          }
          break;
        }
        case 'admin-save-qr': {
          const url = (document.getElementById('admin-qr-url').value || '').trim();
          const perm = !!document.getElementById('admin-qr-permanent').checked;
          const exp = document.getElementById('admin-qr-expires').value || '';
          const customQr = (document.getElementById('admin-qr-custom').value || '').trim();
          m.updateQrConfig({
            url: url || m.qrConfig.url,
            permanent: perm,
            expiresAt: exp,
            customQrImg: customQr
          });
          v.renderQrSection(m);
          av.render(m, '✓ Configuración de QR guardada');
          break;
        }
        case 'admin-renew-qr': {
          const days = target.dataset.days === 'permanent' ? 'permanent' : Number(target.dataset.days);
          m.renewQr(days);
          v.renderQrSection(m);
          av.render(m, days === 'permanent' ? '✓ QR renovado como permanente' : `✓ QR renovado por ${days} días`);
          break;
        }
        case 'admin-expire-qr':
          m.simulateExpiredQr();
          v.renderQrSection(m);
          av.render(m, '⚠️ Estado simulado: QR caducado', true);
          break;

        case 'admin-save-store-config': {
          const rawMin = Number(document.getElementById('admin-min-order').value);
          const minOrder = Number.isFinite(rawMin) ? Math.max(0, rawMin) : m.getMinOrderAmount();
          const waPhone = (document.getElementById('admin-wa-phone').value || '').replace(/[^0-9]/g, '');
          const rawTables = Number(document.getElementById('admin-table-count').value);
          const tableCount = Number.isFinite(rawTables) ? Math.min(99, Math.max(1, Math.round(rawTables))) : m.getTableCount();
          m.updateStoreConfig({
            minOrderAmount: minOrder,
            whatsappPhone: waPhone || m.data.WHATSAPP_PHONE,
            tableCount
          });
          this.refreshMenuAndQr();
          av.render(m, `✓ Configuración guardada (Pedido mínimo: S/ ${minOrder.toFixed(2)})`);
          break;
        }
        case 'admin-change-creds': {
          const uInp = document.getElementById('admin-cfg-user');
          const pInp = document.getElementById('admin-cfg-pass');
          if (uInp && pInp && m.setAdminCredentials(uInp.value, pInp.value)) {
            pInp.value = '';
            av.showFeedback('✓ Credenciales de Administrador actualizadas');
          } else {
            av.showFeedback('❌ Usuario mín. 3 caracteres y contraseña mín. 6 caracteres.', true);
          }
          break;
        }
        case 'admin-export-json': {
          const payload = JSON.stringify(m.exportBackendPayload(), null, 2);
          const blob = new Blob([payload], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'laprovincial-cms-backup.json';
          document.body.appendChild(a);
          a.click();
          a.remove();
          URL.revokeObjectURL(url);
          av.showFeedback('✓ Respaldo JSON descargado (listo para PHP/MySQL)');
          break;
        }
        default:
          break;
      }
    }

    bindEvents() {
      const m = this.model;
      const v = this.menuView;
      const av = this.adminView;

      // Top bar & language selector
      const langBtn = document.getElementById('lang-menu-btn');
      if (langBtn) langBtn.addEventListener('click', () => {
        document.getElementById('lang-menu-dropdown').classList.toggle('show');
      });

      const qrRenewBtn = document.getElementById('qr-expired-renew-btn');
      if (qrRenewBtn) qrRenewBtn.addEventListener('click', () => this.openAdminLoginOrPanel('qr'));

      // Hidden Trigger 1: triple-click footer title
      const footerTrigger = document.getElementById('footer-brand-trigger');
      if (footerTrigger) {
        footerTrigger.addEventListener('click', () => {
          const now = Date.now();
          this.brandClickTimes = this.brandClickTimes.filter(t => now - t < 900);
          this.brandClickTimes.push(now);
          if (this.brandClickTimes.length >= 3) {
            this.brandClickTimes = [];
            this.openAdminLoginOrPanel();
          }
        });
      }

      // Hidden Trigger 2: hash #admin / #gestion
      global.addEventListener('hashchange', () => {
        const h = (global.location && global.location.hash || '').toLowerCase();
        if (h === '#admin' || h === '#gestion') {
          this.openAdminLoginOrPanel();
        }
      });

      const openAllBtn = document.getElementById('open-all-btn');
      if (openAllBtn) openAllBtn.addEventListener('click', () => this.setAllAccordionsOpen(true));

      const closeAllBtn = document.getElementById('close-all-btn');
      if (closeAllBtn) closeAllBtn.addEventListener('click', () => this.setAllAccordionsOpen(false));

      const navPromos = document.getElementById('nav-promos-link');
      if (navPromos) navPromos.addEventListener('click', () => v.openPromosModal(m));

      const navReserve = document.getElementById('nav-reserve-link');
      if (navReserve) navReserve.addEventListener('click', () => v.openReserveModal(m));

      const searchInp = document.getElementById('menu-search-input');
      if (searchInp) searchInp.addEventListener('input', (e) => {
        m.setSearchQuery(e.target.value);
        const clr = document.getElementById('search-clear-btn');
        if (clr) clr.classList.toggle('show', m.searchQuery.length > 0);
        v.renderMenu(m, this.handleOpenDetail.bind(this));
      });

      const searchClr = document.getElementById('search-clear-btn');
      if (searchClr) searchClr.addEventListener('click', () => {
        m.setSearchQuery('');
        if (searchInp) searchInp.value = '';
        searchClr.classList.remove('show');
        v.renderMenu(m, this.handleOpenDetail.bind(this));
      });

      const floatCart = document.getElementById('float-cart-btn');
      if (floatCart) floatCart.addEventListener('click', () => v.toggleCart(true));

      const cartOverlay = document.getElementById('cart-overlay');
      if (cartOverlay) cartOverlay.addEventListener('click', () => v.toggleCart(false));

      const cartClose = document.getElementById('cart-close-btn');
      if (cartClose) cartClose.addEventListener('click', () => v.toggleCart(false));

      const sendWa = document.getElementById('cart-send-wa-btn');
      if (sendWa) sendWa.addEventListener('click', () => {
        const totals = m.getCartTotals();
        if (!totals.canSend) return;
        const msg = m.buildWhatsAppOrderMessage();
        global.open(`https://wa.me/${m.getWhatsAppPhone()}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
      });

      const clearCartBtn = document.getElementById('cart-clear-btn');
      if (clearCartBtn) clearCartBtn.addEventListener('click', () => {
        m.clearCart();
        v.renderCart(m);
      });

      const refInp = document.getElementById('cart-ref-input');
      if (refInp) refInp.addEventListener('input', (e) => {
        m.orderMeta.ref = e.target.value || '';
        v.refreshCartPreview(m);
      });

      const noteInp = document.getElementById('cart-note-input');
      if (noteInp) noteInp.addEventListener('input', (e) => {
        m.orderMeta.note = e.target.value || '';
        v.refreshCartPreview(m);
      });

      const upsellClose = document.getElementById('upsell-close-btn');
      if (upsellClose) upsellClose.addEventListener('click', () => v.hideUpsell());

      const scrollTopBtn = document.getElementById('scroll-top-btn');
      if (scrollTopBtn) scrollTopBtn.addEventListener('click', () => {
        global.scrollTo({ top: 0, behavior: 'smooth' });
      });

      ['customize-modal', 'detail-modal', 'promos-modal', 'reserve-modal', 'admin-modal'].forEach(id => {
        const modal = document.getElementById(id);
        if (!modal) return;
        modal.addEventListener('click', (e) => {
          if (e.target === modal || e.target.closest('[data-modal-close]')) {
            v.closeModal(id);
          }
        });
      });

      // Customizer checkboxes (delegated change)
      const customizeModal = document.getElementById('customize-modal');
      if (customizeModal) {
        customizeModal.addEventListener('change', (e) => {
          const t = e.target;
          if (t.dataset && t.dataset.action === 'custom-extra' && m.customizeSelection) {
            const checked = Array.from(customizeModal.querySelectorAll('input[data-action="custom-extra"]:checked')).map(c => c.value);
            m.customizeSelection.extraIds = checked;
            customizeModal.querySelectorAll('.custom-extra-row').forEach(row => {
              row.classList.toggle('checked', checked.includes(row.dataset.extraWrap));
            });
            v.updateCustomizeTotalUI(m);
          }
        });
      }

      document.addEventListener('click', (e) => {
        if (!e.target.closest('.lang-dropdown-container')) {
          const dd = document.getElementById('lang-menu-dropdown');
          if (dd) dd.classList.remove('show');
        }
        const actionEl = e.target.closest('[data-action]');
        if (!actionEl) return;
        this.handleAction(actionEl.dataset.action, actionEl, e);
      });

      // Admin panel delegated change/input/keydown
      const adminModal = document.getElementById('admin-modal');
      if (adminModal) {
        adminModal.addEventListener('change', (e) => {
          const t = e.target;
          if (t.id === 'admin-sec-filter') {
            m.adminSectionFilter = t.value;
            av.render(m);
            return;
          }
          if (t.id === 'admin-qr-table-sel') {
            const urlEl = document.getElementById('admin-qr-url');
            const permEl = document.getElementById('admin-qr-permanent');
            const expEl = document.getElementById('admin-qr-expires');
            const customEl = document.getElementById('admin-qr-custom');
            m.updateQrConfig({
              url: (urlEl && urlEl.value.trim()) ? urlEl.value.trim() : m.qrConfig.url,
              permanent: permEl ? !!permEl.checked : m.qrConfig.permanent,
              expiresAt: expEl ? expEl.value : m.qrConfig.expiresAt,
              customQrImg: customEl ? customEl.value.trim() : m.qrConfig.customQrImg
            });
            m.adminSelectedTable = t.value;
            av.render(m);
            return;
          }
          if (t.id === 'admin-qr-permanent') {
            const expInp = document.getElementById('admin-qr-expires');
            if (expInp) expInp.disabled = !!t.checked;
            return;
          }
          if (t.dataset && t.dataset.action === 'admin-quick-status') {
            const key = t.dataset.key;
            m.updateDishOverride(key, { status: t.value });
            this.refreshMenuAndQr();
            const item = m.getEffectiveDishByKey(key);
            av.render(m, `✓ Estado actualizado (${t.value}): ${item ? item.name.es : ''}`);
            return;
          }
          if (t.dataset && t.dataset.action === 'admin-upload-cms-img' && t.files && t.files[0]) {
            compressImageToWebP(t.files[0], 720, 0.8, (res) => {
              if (!res || !res.dataUrl || !m.adminDraft) return;
              this.syncDraftFromInputs();
              m.adminDraft.img = res.dataUrl;
              m.adminDraft.imgInfo = `${res.format} optimizado · ${res.kb} KB`;
              av.render(m, `✓ Imagen optimizada en ${res.format} (${res.kb} KB) — presiona Guardar plato`);
            });
            return;
          }
          if (t.dataset && t.dataset.action === 'admin-upload-qr-img' && t.files && t.files[0]) {
            compressImageToWebP(t.files[0], 500, 0.9, (res) => {
              if (!res || !res.dataUrl) return;
              m.updateQrConfig({ customQrImg: res.dataUrl });
              v.renderQrSection(m);
              av.render(m, '✓ Imagen QR personalizada guardada');
            });
            return;
          }
          if (t.dataset && t.dataset.action === 'admin-import-json' && t.files && t.files[0]) {
            const reader = new FileReader();
            reader.onload = (ev) => {
              try {
                const parsed = JSON.parse(ev.target.result);
                const validSchema = parsed && typeof parsed === 'object' &&
                  (parsed.overrides || parsed.qrConfig || parsed.storeConfig || parsed.customDishes);
                if (!validSchema) {
                  av.showFeedback('❌ El archivo JSON no corresponde a un respaldo válido.', true);
                  return;
                }
                if (m.importBackendPayload(parsed)) {
                  m.adminEditingKey = null;
                  m.adminDraft = null;
                  this.refreshMenuAndQr();
                  av.render(m, '✓ Respaldo JSON importado correctamente');
                }
              } catch (err) {
                av.showFeedback('❌ Archivo JSON inválido.', true);
              }
            };
            reader.readAsText(t.files[0]);
          }
        });

        adminModal.addEventListener('input', (e) => {
          if (e.target.id === 'cms-dish-img-url' && m.adminDraft) {
            const nextVal = (e.target.value || '').trim();
            if (nextVal) {
              m.adminDraft.img = nextVal;
              m.adminDraft.imgInfo = '';
              const previewImg = document.getElementById('cms-dish-img-preview');
              if (previewImg) previewImg.src = nextVal;
            }
            return;
          }
          if (e.target.id === 'admin-search-input') {
            m.adminSearch = e.target.value;
            const listEl = adminModal.querySelector('.admin-list');
            if (listEl) {
              const caretPos = e.target.selectionStart;
              av.render(m);
              const nextInp = document.getElementById('admin-search-input');
              if (nextInp) {
                nextInp.focus();
                if (typeof caretPos === 'number') nextInp.setSelectionRange(caretPos, caretPos);
              }
            }
          }
        });

        adminModal.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' && (e.target.id === 'admin-pass-input' || e.target.id === 'admin-user-input')) {
            this.handleAction('admin-login-submit', e.target, e);
          }
        });
      }

      // Hidden Trigger 3: Ctrl + Shift + A & Escape to close
      global.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.shiftKey && e.key && e.key.toLowerCase() === 'a') {
          e.preventDefault();
          this.openAdminLoginOrPanel();
          return;
        }
        if (e.key === 'Escape') {
          v.closeModal('customize-modal');
          v.closeModal('detail-modal');
          v.closeModal('promos-modal');
          v.closeModal('reserve-modal');
          v.closeModal('admin-modal');
          v.toggleCart(false);
        }
      });

      global.addEventListener('scroll', () => {
        const topBtn = document.getElementById('scroll-top-btn');
        if (topBtn) topBtn.classList.toggle('show', (global.scrollY || 0) > 420);
      }, { passive: true });
    }
  }

  function bootstrap() {
    if (!global.AppData) return;
    const model = new global.MenuModel(global.AppData);
    const menuView = new global.MenuView();
    const adminView = new global.AdminView();
    const controller = new AppController(model, menuView, adminView);
    global.LaProvincialApp = controller;
    controller.init();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})(window);
