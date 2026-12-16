(function (global) {
  'use strict';

  const STORAGE_KEYS = {
    FAVS: 'la-provincial-favs',
    CART: 'la-provincial-cart',
    OVERRIDES: 'la_provincial_menu_overrides_v1',
    CUSTOM_DISHES: 'la_provincial_custom_dishes_v1',
    QR_CONFIG: 'la_provincial_qr_config_v1',
    STORE_CONFIG: 'la_provincial_store_config_v1',
    ADMIN_AUTH: 'la_provincial_admin_auth_v1',
    ADMIN_PIN_LEGACY: 'la_provincial_admin_pin_v1',
    ADMIN_SESSION: 'la_provincial_admin_session_v1'
  };

  function getLocalYMD(dateObj) {
    const d = dateObj || new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function addDaysYMD(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return getLocalYMD(d);
  }

  function safeJsonParse(raw, fallback) {
    if (!raw) return fallback;
    try { return JSON.parse(raw); } catch (e) { return fallback; }
  }

  function readStore(storage, key, fallback) {
    try { return safeJsonParse(storage.getItem(key), fallback); } catch (e) { return fallback; }
  }

  function writeStore(storage, key, val) {
    try { storage.setItem(key, JSON.stringify(val)); return true; } catch (e) { return false; }
  }

  function safeMoney(val, fallback) {
    const n = Number(val);
    if (Number.isFinite(n) && n >= 0) return n.toFixed(2);
    const fb = Number(fallback);
    return (Number.isFinite(fb) && fb >= 0) ? fb.toFixed(2) : '0.00';
  }

  function normalizeTableNum(val) {
    const clean = String(val || '').replace(/[^0-9]/g, '');
    if (!clean) return '';
    const num = Number(clean);
    if (!Number.isFinite(num) || num < 1 || num > 99) return '';
    return String(num).padStart(2, '0');
  }

  function appendQueryParam(baseUrl, key, val) {
    const cleanBase = String(baseUrl || '').split('#')[0];
    const sep = cleanBase.includes('?') ? '&' : '?';
    try {
      const u = new URL(cleanBase);
      if (val === '' || val == null) u.searchParams.delete(key);
      else u.searchParams.set(key, String(val));
      return u.toString();
    } catch (e) {
      const stripped = cleanBase.replace(new RegExp(`([?&])${key}=[^&]*`, 'g'), '$1').replace(/[?&]$/, '');
      if (val === '' || val == null) return stripped;
      return `${stripped}${stripped.includes('?') ? '&' : '?'}${encodeURIComponent(key)}=${encodeURIComponent(val)}`;
    }
  }

  class MenuModel {
    constructor(data) {
      this.data = data;
      this.currentLang = 'es';
      this.activeFilter = 'all';
      this.searchQuery = '';
      this.favSectionOpen = false;
      this.recommendedOpen = false;
      this.openSections = {};
      this.data.MENU.sections.forEach((_, idx) => { this.openSections[idx] = false; });

      const rawFavs = readStore(global.localStorage, STORAGE_KEYS.FAVS, []);
      this.favorites = Array.isArray(rawFavs) ? rawFavs.filter(k => typeof k === 'string') : [];
      const rawCart = readStore(global.localStorage, STORAGE_KEYS.CART, []);
      this.cart = Array.isArray(rawCart)
        ? rawCart.filter(c => c && typeof c === 'object' && Number.isFinite(Number(c.price)) && Number(c.qty) > 0).map(c => {
            if (!c.dishKey && c.secIdx !== null && c.secIdx !== undefined && c.itemIdx !== null && c.itemIdx !== undefined) {
              c.dishKey = `${c.secIdx}-${c.itemIdx}`;
            }
            return c;
          })
        : [];
      this.overrides = readStore(global.localStorage, STORAGE_KEYS.OVERRIDES, { dishes: {} });
      if (!this.overrides || typeof this.overrides.dishes !== 'object') {
        this.overrides = { dishes: {} };
      }

      const savedCustom = readStore(global.localStorage, STORAGE_KEYS.CUSTOM_DISHES, []);
      this.customDishes = Array.isArray(savedCustom) ? savedCustom : [];

      this.storeConfig = Object.assign({
        minOrderAmount: 20,
        whatsappPhone: data.WHATSAPP_PHONE || '51960400760',
        tableCount: 20
      }, readStore(global.localStorage, STORAGE_KEYS.STORE_CONFIG, {}));

      const defaultQrUrl = (global.location && global.location.protocol && global.location.protocol.startsWith('http'))
        ? global.location.href.split('#')[0].split('?')[0]
        : 'https://laprovincial.pe/carta';

      this.qrConfig = Object.assign({
        url: defaultQrUrl,
        permanent: true,
        expiresAt: addDaysYMD(365),
        customQrImg: '',
        color: '#A80F0F'
      }, readStore(global.localStorage, STORAGE_KEYS.QR_CONFIG, {}));

      const savedAuth = readStore(global.localStorage, STORAGE_KEYS.ADMIN_AUTH, null);
      const legacyPin = readStore(global.localStorage, STORAGE_KEYS.ADMIN_PIN_LEGACY, null);
      this.adminAuth = Object.assign({
        user: 'admin',
        password: (typeof legacyPin === 'string' && legacyPin.length >= 4) ? legacyPin : 'provincial2026'
      }, (savedAuth && typeof savedAuth === 'object') ? savedAuth : {});

      this.isAdmin = readStore(global.sessionStorage || global.localStorage, STORAGE_KEYS.ADMIN_SESSION, false) === true;

      // URL state: ?mesa=08, #admin / #gestion
      const locInfo = this.parseLocationContext();
      this.detectedTable = locInfo.table;
      this.openAdminOnBoot = locInfo.openAdmin;

      this.orderMeta = {
        mode: 'mesa',
        ref: this.detectedTable ? `Mesa ${this.detectedTable}` : '',
        note: ''
      };

      this.detailSelection = null;
      this.customizeSelection = null;

      this.adminTab = 'dishes'; // 'dishes' | 'qr' | 'config'
      this.adminSectionFilter = 'all';
      this.adminSearch = '';
      this.adminSelectedTable = 'general';
      this.adminEditingKey = null; // null | 'new' | dishKey ('1-2' or 'c-...')
      this.adminEditLang = 'es';
    }

    parseLocationContext() {
      const search = (global.location && global.location.search) || '';
      const hash = (global.location && global.location.hash) || '';
      const params = new URLSearchParams(search.startsWith('?') ? search : '');

      let tableRaw = params.get('mesa') || params.get('table') || '';
      if (!tableRaw && hash) {
        const m = hash.match(/mesa=([0-9]+)/i);
        if (m) tableRaw = m[1];
      }

      const lowerHash = hash.toLowerCase();
      const openAdmin = params.get('admin') === '1' || lowerHash === '#admin' || lowerHash === '#gestion';

      return {
        table: normalizeTableNum(tableRaw),
        openAdmin
      };
    }

    setDetectedTable(tableVal) {
      this.detectedTable = normalizeTableNum(tableVal);
      if (this.detectedTable) {
        this.orderMeta.mode = 'mesa';
        this.orderMeta.ref = `Mesa ${this.detectedTable}`;
      } else {
        this.orderMeta.ref = '';
      }
    }

    getUi() {
      return this.data.UI[this.currentLang] || this.data.UI.es;
    }

    setLang(langCode) {
      if (this.data.UI[langCode]) this.currentLang = langCode;
    }

    setFilter(key) {
      this.activeFilter = (this.activeFilter === key && key !== 'all') ? 'all' : key;
    }

    setSearchQuery(q) {
      this.searchQuery = (q || '').trim();
    }

    resetAllFilters() {
      this.activeFilter = 'all';
      this.searchQuery = '';
    }

    toggleSection(idx) {
      this.openSections[idx] = !this.openSections[idx];
    }

    toggleAllSections(openState) {
      const state = !!openState;
      this.recommendedOpen = state;
      this.favSectionOpen = state;
      this.data.MENU.sections.forEach((_, idx) => { this.openSections[idx] = state; });
    }

    toggleFavSection() {
      this.favSectionOpen = !this.favSectionOpen;
    }

    toggleRecommendedSection() {
      this.recommendedOpen = !this.recommendedOpen;
    }

    /* ═══ STORE CONFIG & MIN ORDER ═══ */
    getWhatsAppPhone() {
      const raw = (this.storeConfig.whatsappPhone || this.data.WHATSAPP_PHONE || '51960400760');
      return String(raw).replace(/[^0-9]/g, '') || '51960400760';
    }

    getMinOrderAmount() {
      const n = Number(this.storeConfig.minOrderAmount);
      return Number.isFinite(n) && n >= 0 ? n : 0;
    }

    getTableCount() {
      const n = Number(this.storeConfig.tableCount);
      return (Number.isFinite(n) && n >= 1 && n <= 99) ? Math.round(n) : 20;
    }

    updateStoreConfig(patch) {
      this.storeConfig = Object.assign({}, this.storeConfig, patch);
      return writeStore(global.localStorage, STORAGE_KEYS.STORE_CONFIG, this.storeConfig);
    }

    /* ═══ DISH KEY RESOLUTION, OVERRIDES & CUSTOM DISHES (CMS) ═══ */
    getDishKey(secIdx, itemKey) {
      if (typeof itemKey === 'string' && itemKey.includes('-')) return itemKey;
      return `${secIdx}-${itemKey}`;
    }

    parseDishKey(key) {
      const str = String(key || '');
      if (str.startsWith('c-')) {
        const custom = this.customDishes.find(d => d.id === str);
        return custom ? { isCustom: true, secIdx: Number(custom.secIdx), customId: str } : null;
      }
      const parts = str.split('-');
      if (parts.length !== 2) return null;
      const secIdx = Number(parts[0]);
      const itemIdx = Number(parts[1]);
      if (!Number.isInteger(secIdx) || !Number.isInteger(itemIdx)) return null;
      return { isCustom: false, secIdx, itemIdx };
    }

    computeDishFlags(dishKey, baseNameEs, ovFlags) {
      const sb = this.data.SMART_BADGES[baseNameEs];
      const defaultFeatured = Array.isArray(this.data.DEFAULT_FEATURED_KEYS) && this.data.DEFAULT_FEATURED_KEYS.includes(dishKey);
      const defaults = {
        recommended: defaultFeatured || (sb ? (sb.es.includes('Recomendado') || sb.es.includes('Especial')) : false),
        bestSeller: sb ? sb.es.includes('Más vendido') : false,
        isNew: sb ? (sb.cls === 'badge-nuevo' || sb.es.includes('Nuevo')) : false,
        promo: sb ? (sb.cls === 'badge-precio' || sb.cls === 'badge-compartir') : false
      };
      return Object.assign(defaults, ovFlags || {});
    }

    getEffectiveDishByKey(dishKey) {
      const parsed = this.parseDishKey(dishKey);
      if (!parsed) return null;

      if (parsed.isCustom) {
        const custom = this.customDishes.find(d => d.id === parsed.customId);
        if (!custom) return null;
        const ov = this.overrides.dishes[dishKey] || {};
        const item = Object.assign({}, custom, {
          dishKey,
          secIdx: Number(custom.secIdx),
          isCustom: true,
          name: Object.assign({}, custom.name, ov.name || {}),
          desc: Object.assign({}, custom.desc, ov.desc || {}),
          status: ov.status || custom.status || 'available',
          flags: Object.assign({ recommended: false, bestSeller: false, isNew: false, promo: false }, custom.flags || {}, ov.flags || {}),
          order: typeof ov.order === 'number' ? ov.order : (typeof custom.order === 'number' ? custom.order : 900)
        });
        item.available = item.status !== 'hidden';
        if (ov.price !== undefined && ov.price !== '') item.price = safeMoney(ov.price, custom.price);
        if (ov.img) item.img = ov.img;
        if (ov.weight !== undefined) item.weight = ov.weight;
        if (ov.hasCooking !== undefined) item.hasCooking = !!ov.hasCooking;
        if (ov.hasSauce !== undefined) item.hasSauce = !!ov.hasSauce;
        return item;
      }

      const sec = this.data.MENU.sections[parsed.secIdx];
      const base = sec && sec.items[parsed.itemIdx];
      if (!base) return null;
      const ov = this.overrides.dishes[dishKey] || {};

      const item = Object.assign({}, base, {
        dishKey,
        secIdx: parsed.secIdx,
        itemIdx: parsed.itemIdx,
        isCustom: false,
        name: Object.assign({}, base.name, ov.name || {}),
        desc: Object.assign({}, base.desc, ov.desc || {}),
        order: Number.isFinite(Number(ov.order)) ? Number(ov.order) : parsed.itemIdx * 10
      });

      // 3-state status ('available' | 'soldout' | 'hidden') with backward compatibility
      if (ov.status) {
        item.status = ov.status;
      } else if (ov.available === false) {
        item.status = 'hidden';
      } else {
        item.status = 'available';
      }
      item.available = item.status !== 'hidden';

      item.flags = this.computeDishFlags(dishKey, base.name.es, ov.flags);

      if (ov.img) item.img = ov.img;
      if (ov.weight !== undefined && ov.weight !== '') item.weight = ov.weight;
      if (ov.hasCooking !== undefined) item.hasCooking = !!ov.hasCooking;
      if (ov.hasSauce !== undefined) item.hasSauce = !!ov.hasSauce;
      if (ov.price !== undefined && ov.price !== '') {
        item.price = safeMoney(ov.price, base.price);
      }
      if (Array.isArray(base.sizes)) {
        item.sizes = base.sizes.map((s, sIdx) => {
          const cloned = Object.assign({}, s);
          if (Array.isArray(ov.sizesPrices) && ov.sizesPrices[sIdx] !== undefined && ov.sizesPrices[sIdx] !== '') {
            const p = safeMoney(ov.sizesPrices[sIdx], s.price);
            cloned.price = p;
            cloned.priceDisplay = `S/ ${p}`;
            if (sIdx === 0 && ov.price === undefined) item.price = p;
          }
          return cloned;
        });
      }
      return item;
    }

    getEffectiveItem(secIdx, itemKey) {
      return this.getEffectiveDishByKey(this.getDishKey(secIdx, itemKey));
    }

    getSectionDishes(secIdx) {
      const sec = this.data.MENU.sections[secIdx];
      if (!sec) return [];
      const list = [];
      sec.items.forEach((_, idx) => {
        const item = this.getEffectiveDishByKey(`${secIdx}-${idx}`);
        if (item) list.push(item);
      });
      this.customDishes.forEach(c => {
        if (Number(c.secIdx) === Number(secIdx)) {
          const item = this.getEffectiveDishByKey(c.id);
          if (item) list.push(item);
        }
      });
      list.sort((a, b) => (a.order - b.order));
      return list;
    }

    getRecommendedDishes() {
      const picks = [];
      this.data.MENU.sections.forEach((_, sIdx) => {
        this.getSectionDishes(sIdx).forEach(item => {
          if (item.status === 'hidden') return;
          if (item.flags && (item.flags.recommended || item.flags.bestSeller)) {
            picks.push(item);
          }
        });
      });
      // Prioritize explicit recommended over bestSeller
      picks.sort((a, b) => ((b.flags.recommended ? 1 : 0) - (a.flags.recommended ? 1 : 0)) || (a.order - b.order));
      return picks;
    }

    getPromoDishes() {
      const picks = [];
      this.data.MENU.sections.forEach((_, sIdx) => {
        this.getSectionDishes(sIdx).forEach(item => {
          if (item.status === 'hidden') return;
          if (item.flags && (item.flags.promo || item.flags.isNew || item.flags.recommended)) {
            picks.push(item);
          }
        });
      });
      return picks;
    }

    updateDishOverride(dishKeyOrSec, itemIdxOrPatch, maybePatch) {
      const isShort = maybePatch === undefined;
      const dishKey = isShort ? String(dishKeyOrSec) : this.getDishKey(dishKeyOrSec, itemIdxOrPatch);
      const patch = isShort ? itemIdxOrPatch : maybePatch;

      if (dishKey.startsWith('c-')) {
        const target = this.customDishes.find(d => d.id === dishKey);
        if (target) {
          Object.assign(target, patch);
          if (patch.secIdx !== undefined) target.secIdx = Number(patch.secIdx) || 0;
          if (patch.price !== undefined) target.price = safeMoney(patch.price, target.price);
          writeStore(global.localStorage, STORAGE_KEYS.CUSTOM_DISHES, this.customDishes);
        }
      }

      const curr = this.overrides.dishes[dishKey] || {};
      this.overrides.dishes[dishKey] = Object.assign({}, curr, patch);
      return writeStore(global.localStorage, STORAGE_KEYS.OVERRIDES, this.overrides);
    }

    createCustomDish(dishPayload) {
      const id = `c-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
      const secIdx = Number(dishPayload.secIdx) || 0;
      const fallbackImg = 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&h=540&fit=crop&auto=format';
      const newDish = {
        id,
        secIdx,
        name: dishPayload.name || { es: 'Nuevo plato', en: 'New dish', fr: 'Nouveau plat', it: 'Nuovo piatto' },
        desc: dishPayload.desc || { es: 'Preparación especial a la parrilla.', en: 'Special grill preparation.', fr: 'Préparation spéciale au grill.', it: 'Preparazione speciale alla brace.' },
        price: safeMoney(dishPayload.price, '35.00'),
        weight: dishPayload.weight || '350 gramos',
        hasCooking: !!dishPayload.hasCooking,
        hasSauce: !!dishPayload.hasSauce,
        hasSizes: false,
        img: (dishPayload.img || '').trim() || fallbackImg,
        status: dishPayload.status || 'available',
        flags: Object.assign({ recommended: false, bestSeller: false, isNew: true, promo: false }, dishPayload.flags || {}),
        order: Number.isFinite(Number(dishPayload.order)) ? Number(dishPayload.order) : 999
      };
      this.customDishes.push(newDish);
      const ok = writeStore(global.localStorage, STORAGE_KEYS.CUSTOM_DISHES, this.customDishes);
      return ok ? id : null;
    }

    deleteCustomDish(dishKey) {
      const prevLen = this.customDishes.length;
      this.customDishes = this.customDishes.filter(d => d.id !== dishKey);
      delete this.overrides.dishes[dishKey];
      if (this.customDishes.length !== prevLen) {
        this.favorites = this.favorites.filter(k => k !== dishKey);
        writeStore(global.localStorage, STORAGE_KEYS.FAVS, this.favorites);
        this.cart = this.cart.filter(c => c.dishKey !== dishKey);
        this.saveCart();
        writeStore(global.localStorage, STORAGE_KEYS.OVERRIDES, this.overrides);
        return writeStore(global.localStorage, STORAGE_KEYS.CUSTOM_DISHES, this.customDishes);
      }
      return false;
    }

    resetDishOverride(dishKeyOrSec, maybeItemIdx) {
      const key = maybeItemIdx === undefined ? String(dishKeyOrSec) : this.getDishKey(dishKeyOrSec, maybeItemIdx);
      delete this.overrides.dishes[key];
      return writeStore(global.localStorage, STORAGE_KEYS.OVERRIDES, this.overrides);
    }

    resetAllOverrides() {
      this.overrides = { dishes: {} };
      return writeStore(global.localStorage, STORAGE_KEYS.OVERRIDES, this.overrides);
    }

    /* ═══ QR CONFIG, PER-TABLE URLS & EXPIRATION ═══ */
    isQrExpired() {
      if (this.qrConfig.permanent) return false;
      if (!this.qrConfig.expiresAt) return true;
      return this.qrConfig.expiresAt < getLocalYMD();
    }

    updateQrConfig(patch) {
      this.qrConfig = Object.assign({}, this.qrConfig, patch);
      return writeStore(global.localStorage, STORAGE_KEYS.QR_CONFIG, this.qrConfig);
    }

    renewQr(option) {
      if (option === 'permanent') {
        return this.updateQrConfig({ permanent: true });
      }
      const days = Number(option) || 365;
      return this.updateQrConfig({ permanent: false, expiresAt: addDaysYMD(days) });
    }

    simulateExpiredQr() {
      return this.updateQrConfig({ permanent: false, expiresAt: addDaysYMD(-1) });
    }

    getTableUrl(tableKey) {
      const base = (this.qrConfig.url || 'https://laprovincial.pe/carta').trim();
      const t = (tableKey && tableKey !== 'general') ? normalizeTableNum(tableKey) : '';
      return t ? appendQueryParam(base, 'mesa', t) : appendQueryParam(base, 'mesa', '');
    }

    getQrImageSrc(tableKey) {
      const key = tableKey || (this.detectedTable || 'general');
      if (key === 'general' && (this.qrConfig.customQrImg || '').trim()) {
        return this.qrConfig.customQrImg.trim();
      }
      const targetUrl = this.getTableUrl(key);
      const hexColor = (this.qrConfig.color || '#A80F0F').replace('#', '');
      return `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(targetUrl)}&color=${hexColor}&bgcolor=FFFFFF`;
    }

    /* ═══ ADMIN AUTH & BACKEND-READY PAYLOAD (PHP/MySQL READY) ═══ */
    verifyAdminCredentials(username, password) {
      const cleanUser = String(username || '').trim().toLowerCase();
      const cleanPass = String(password || '').trim();
      const expectedUser = String(this.adminAuth.user || 'admin').trim().toLowerCase();
      const validPass = cleanPass === String(this.adminAuth.password || '');
      if (cleanUser === expectedUser && validPass) {
        this.isAdmin = true;
        writeStore(global.sessionStorage || global.localStorage, STORAGE_KEYS.ADMIN_SESSION, true);
        return true;
      }
      return false;
    }

    // Legacy compatibility alias
    verifyAdminPin(pin) {
      return this.verifyAdminCredentials(this.adminAuth.user, pin);
    }

    setAdminCredentials(newUser, newPassword) {
      const u = String(newUser || '').trim();
      const p = String(newPassword || '').trim();
      if (u.length < 3 || p.length < 6) return false;
      this.adminAuth = { user: u, password: p };
      return writeStore(global.localStorage, STORAGE_KEYS.ADMIN_AUTH, this.adminAuth);
    }

    logoutAdmin() {
      this.isAdmin = false;
      this.adminEditingKey = null;
      writeStore(global.sessionStorage || global.localStorage, STORAGE_KEYS.ADMIN_SESSION, false);
    }

    exportBackendPayload() {
      return {
        version: 2,
        exportedAt: new Date().toISOString(),
        storeConfig: this.storeConfig,
        qrConfig: this.qrConfig,
        overrides: this.overrides,
        customDishes: this.customDishes,
        effectiveMenu: {
          sections: this.data.MENU.sections.map((sec, sIdx) => ({
            secIdx: sIdx,
            title: sec.title,
            sub: sec.sub,
            items: this.getSectionDishes(sIdx)
          }))
        }
      };
    }

    importBackendPayload(payload) {
      if (!payload || typeof payload !== 'object') return false;
      if (payload.storeConfig && typeof payload.storeConfig === 'object') {
        this.updateStoreConfig(payload.storeConfig);
      }
      if (payload.qrConfig && typeof payload.qrConfig === 'object') {
        this.updateQrConfig(payload.qrConfig);
      }
      if (payload.overrides && typeof payload.overrides.dishes === 'object') {
        this.overrides = payload.overrides;
        writeStore(global.localStorage, STORAGE_KEYS.OVERRIDES, this.overrides);
      }
      if (Array.isArray(payload.customDishes)) {
        this.customDishes = payload.customDishes;
        writeStore(global.localStorage, STORAGE_KEYS.CUSTOM_DISHES, this.customDishes);
      }
      return true;
    }

    /* ═══ FAVORITOS ═══ */
    toggleFavorite(dishKeyOrSec, maybeItemIdx) {
      const key = maybeItemIdx === undefined ? String(dishKeyOrSec) : this.getDishKey(dishKeyOrSec, maybeItemIdx);
      const pos = this.favorites.indexOf(key);
      if (pos >= 0) this.favorites.splice(pos, 1);
      else this.favorites.unshift(key);
      writeStore(global.localStorage, STORAGE_KEYS.FAVS, this.favorites);
    }

    clearFavorites() {
      this.favorites = [];
      writeStore(global.localStorage, STORAGE_KEYS.FAVS, this.favorites);
    }

    /* ═══ CARRITO & PERSONALIZACION ═══ */
    saveCart() {
      writeStore(global.localStorage, STORAGE_KEYS.CART, this.cart);
    }

    isSectionCustomizable(secIdx) {
      return this.data.CUSTOMIZABLE_SECTIONS && this.data.CUSTOMIZABLE_SECTIONS.has(Number(secIdx));
    }

    isSectionSideEligible(secIdx) {
      const sec = this.data.MENU.sections[Number(secIdx)];
      if (!sec) return false;
      if (sec.customMode) return sec.customMode === 'grill';
      return !sec.isPastaSection && !sec.isChefSpecial && !sec.isDrinks && Number(secIdx) > 0;
    }

    addToCart({
      dishKey = null,
      secIdx = null,
      itemIdx = null,
      customId = null,
      customName = null,
      sizeLabel = '',
      weight = '',
      cookId = '',
      sauceId = '',
      sideId = '',
      extraIds = [],
      price
    }) {
      const resolvedKey = dishKey || ((secIdx !== null && itemIdx !== null) ? this.getDishKey(secIdx, itemIdx) : null);
      if (resolvedKey) {
        const eff = this.getEffectiveDishByKey(resolvedKey);
        if (!eff || eff.status !== 'available') return false;
      }
      const normExtras = Array.isArray(extraIds) ? extraIds.slice().sort() : [];
      const extrasSig = normExtras.join(',');

      const existing = this.cart.find(c =>
        (c.dishKey || null) === resolvedKey &&
        (c.customId || null) === (customId || null) &&
        (c.sizeLabel || '') === (sizeLabel || '') &&
        (c.cookId || '') === (cookId || '') &&
        (c.sauceId || '') === (sauceId || '') &&
        (c.sideId || '') === (sideId || '') &&
        ((c.extraIds || []).slice().sort().join(',')) === extrasSig
      );

      if (existing) {
        existing.qty += 1;
      } else {
        this.cart.push({
          dishKey: resolvedKey,
          secIdx,
          itemIdx,
          customId,
          customName,
          sizeLabel,
          weight,
          cookId,
          sauceId,
          sideId,
          extraIds: normExtras,
          price: Number(price),
          qty: 1
        });
      }
      this.saveCart();
      return true;
    }

    updateCartQty(cartIdx, delta) {
      if (!this.cart[cartIdx]) return;
      this.cart[cartIdx].qty += delta;
      if (this.cart[cartIdx].qty <= 0) this.cart.splice(cartIdx, 1);
      this.saveCart();
    }

    decrementLastDishInCart(dishKeyOrSec, maybeItemIdx) {
      const targetKey = maybeItemIdx === undefined ? String(dishKeyOrSec) : this.getDishKey(dishKeyOrSec, maybeItemIdx);
      for (let i = this.cart.length - 1; i >= 0; i--) {
        const c = this.cart[i];
        const cKey = c.dishKey || (c.secIdx !== null && c.itemIdx !== null ? `${c.secIdx}-${c.itemIdx}` : null);
        if (cKey === targetKey) {
          this.updateCartQty(i, -1);
          return true;
        }
      }
      return false;
    }

    removeCartItem(cartIdx) {
      this.cart.splice(cartIdx, 1);
      this.saveCart();
    }

    clearCart() {
      this.cart = [];
      this.saveCart();
    }

    getDishCartQty(dishKeyOrSec, maybeItemIdx) {
      const targetKey = maybeItemIdx === undefined ? String(dishKeyOrSec) : this.getDishKey(dishKeyOrSec, maybeItemIdx);
      return this.cart.reduce((sum, c) => {
        const cKey = c.dishKey || (c.secIdx !== null && c.itemIdx !== null ? `${c.secIdx}-${c.itemIdx}` : null);
        return cKey === targetKey ? sum + c.qty : sum;
      }, 0);
    }

    isCartEntryAvailable(c) {
      if (c.customName) return true;
      const key = c.dishKey || (c.secIdx !== null && c.secIdx !== undefined && c.itemIdx !== null && c.itemIdx !== undefined ? `${c.secIdx}-${c.itemIdx}` : null);
      if (!key) return false;
      const item = this.getEffectiveDishByKey(key);
      return !!(item && item.status === 'available');
    }

    getCartTotals() {
      const subtotal = this.cart.reduce((sum, c) => sum + (Number(c.price) * Number(c.qty)), 0);
      const totalCount = this.cart.reduce((sum, c) => sum + Number(c.qty), 0);
      const minOrder = this.getMinOrderAmount();
      const missing = Math.max(0, minOrder - subtotal);
      const hasUnavailable = this.cart.some(c => !this.isCartEntryAvailable(c));
      const meetsMin = subtotal + 0.0001 >= minOrder;
      return {
        subtotal,
        totalCount,
        minOrder,
        missing,
        meetsMin,
        hasUnavailable,
        canSend: totalCount > 0 && meetsMin && !hasUnavailable
      };
    }

    getCartItemName(c) {
      if (c.customName) return c.customName[this.currentLang] || c.customName.es;
      const key = c.dishKey || (c.secIdx !== null && c.itemIdx !== null ? `${c.secIdx}-${c.itemIdx}` : null);
      const item = key ? this.getEffectiveDishByKey(key) : null;
      return item ? (item.name[this.currentLang] || item.name.es) : 'Plato';
    }

    getCookLabel(cookId) {
      if (!cookId) return '';
      const lvl = this.data.COOKING_LEVELS.find(c => c.id === cookId);
      return lvl ? String(lvl.name[this.currentLang] || lvl.name.es || '').replace('\n', ' ') : '';
    }

    getSauceLabel(sauceId) {
      if (!sauceId || !this.data.PASTA_SAUCES) return '';
      const s = this.data.PASTA_SAUCES.find(x => x.id === sauceId);
      return s ? (s.name[this.currentLang] || s.name.es) : '';
    }

    getSideLabel(sideId) {
      if (!sideId || !this.data.SIDE_OPTIONS) return '';
      const opt = this.data.SIDE_OPTIONS.find(s => s.id === sideId);
      return opt ? (opt.name[this.currentLang] || opt.name.es) : '';
    }

    getExtraLabels(extraIds) {
      if (!Array.isArray(extraIds) || !extraIds.length || !this.data.EXTRA_OPTIONS) return [];
      return extraIds.map(id => {
        const opt = this.data.EXTRA_OPTIONS.find(e => e.id === id);
        return opt ? `${opt.name[this.currentLang] || opt.name.es} (+S/ ${opt.price.toFixed(0)})` : '';
      }).filter(Boolean);
    }

    buildWhatsAppOrderMessage() {
      if (!this.cart.length) return '';
      const u = this.getUi();
      let total = 0;
      const lines = this.cart.map(c => {
        const name = this.getCartItemName(c);
        const cookTxt = this.getCookLabel(c.cookId);
        const sauceTxt = this.getSauceLabel(c.sauceId);
        const sideTxt = this.getSideLabel(c.sideId);
        const extrasTxt = this.getExtraLabels(c.extraIds).join(', ');
        const info = [
          c.sizeLabel || c.weight,
          cookTxt,
          sauceTxt,
          sideTxt,
          extrasTxt ? `Extras: ${extrasTxt}` : ''
        ].filter(Boolean).join(' · ');
        const sub = c.price * c.qty;
        total += sub;
        return `• ${name}${info ? ' (' + info + ')' : ''} × ${c.qty} — S/ ${sub.toFixed(2)}`;
      }).join('\n');

      const metaLines = [];
      if (this.detectedTable && this.orderMeta.mode === 'mesa') {
        metaLines.push(`• 🪑 ${u.waTableLabel}: ${this.detectedTable}`);
      }
      metaLines.push(`• ${u.waModeLabel}: ${u.orderModes[this.orderMeta.mode] || u.orderModes.mesa}`);
      if (this.orderMeta.ref.trim() && !(this.detectedTable && this.orderMeta.mode === 'mesa' && this.orderMeta.ref.trim() === `Mesa ${this.detectedTable}`)) {
        metaLines.push(`• ${u.waRefLabel}: ${this.orderMeta.ref.trim()}`);
      }
      if (this.orderMeta.note.trim()) metaLines.push(`• ${u.waNoteLabel}: ${this.orderMeta.note.trim()}`);

      return `${u.waGreeting}\n${lines}\n\n${metaLines.join('\n')}\n\nTotal: S/ ${total.toFixed(2)}`;
    }
  }

  global.MenuModel = MenuModel;
})(window);
