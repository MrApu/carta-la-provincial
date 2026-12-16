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

  class AdminView {
    openModal(model, focusTab) {
      if (focusTab && model.isAdmin) model.adminTab = focusTab;
      this.render(model);
      const modal = document.getElementById('admin-modal');
      if (modal) modal.classList.add('open');
    }

    closeModal() {
      const modal = document.getElementById('admin-modal');
      if (modal) modal.classList.remove('open');
    }

    render(model, feedbackMsg) {
      const body = document.getElementById('admin-modal-body');
      const title = document.getElementById('admin-modal-title');
      if (!body || !title) return;

      if (!model.isAdmin) {
        title.textContent = '🔐 Acceso Administrador (Gestión)';
        body.innerHTML = this.renderLoginHTML();
        requestAnimationFrame(() => {
          const inp = document.getElementById('admin-user-input');
          if (inp && inp.focus) inp.focus();
        });
        return;
      }

      title.textContent = '🛡️ CMS & Administración — La Provincial';
      body.innerHTML = `
        <div class="admin-role-bar">
          <span class="admin-role-badge">🛡️ Rol activo: ${esc(model.adminAuth.user || 'admin')}</span>
          <div style="display:flex;gap:.5rem;align-items:center;flex-wrap:wrap;">
            ${model.detectedTable ? `<button type="button" class="admin-btn-sm" data-action="admin-clear-table">❌ Salir vista Mesa ${esc(model.detectedTable)}</button>` : ''}
            <button type="button" class="admin-btn-sm" data-action="admin-logout">🚪 Cerrar sesión</button>
          </div>
        </div>
        <div class="admin-tabs">
          <button type="button" class="admin-tab-btn ${model.adminTab === 'dishes' ? 'active' : ''}" data-action="admin-tab" data-tab="dishes">🍽️ Platos (CMS)</button>
          <button type="button" class="admin-tab-btn ${model.adminTab === 'qr' ? 'active' : ''}" data-action="admin-tab" data-tab="qr">📱 Mesas y QR</button>
          <button type="button" class="admin-tab-btn ${model.adminTab === 'config' ? 'active' : ''}" data-action="admin-tab" data-tab="config">⚙️ Configuración</button>
        </div>
        <div class="admin-feedback" id="admin-feedback">${esc(feedbackMsg || '')}</div>
        ${model.adminTab === 'dishes' ? this.renderDishesTab(model) : ''}
        ${model.adminTab === 'qr' ? this.renderQrTab(model) : ''}
        ${model.adminTab === 'config' ? this.renderConfigTab(model) : ''}
      `;
    }

    showFeedback(msg, isError) {
      const el = document.getElementById('admin-feedback');
      if (!el) return;
      el.style.color = isError ? '#f87171' : '#4ade80';
      el.textContent = msg;
    }

    renderLoginHTML() {
      return `
        <div class="admin-login-box">
          <p style="font-size:.86rem;color:#ccc;line-height:1.5;">
            Ruta protegida para administración del restaurante. Los comensales no ven este acceso en la carta pública.
          </p>
          <div class="res-field">
            <label for="admin-user-input">Usuario</label>
            <input type="text" id="admin-user-input" placeholder="admin" autocomplete="username" value="admin"/>
          </div>
          <div class="res-field">
            <label for="admin-pass-input">Contraseña</label>
            <input type="password" id="admin-pass-input" placeholder="Ingresa tu contraseña" autocomplete="current-password"/>
          </div>
          <div class="admin-login-err" id="admin-login-err"></div>
          <button type="button" class="add-to-cart-btn" style="justify-content:center;padding:.7rem;" data-action="admin-login-submit">🔓 Ingresar</button>
          <div class="admin-note-banner">
            🔒 <strong>Prototipo frontend:</strong> acceso demo <code>admin</code> / <code>provincial2026</code> en localStorage.<br/>
            En producción con <strong>PHP + MySQL</strong> usará tabla <code>usuarios</code> con <code>password_hash()</code> y <code>password_verify()</code>.
          </div>
        </div>`;
    }

    getFilteredDishes(model) {
      const q = (model.adminSearch || '').trim().toLowerCase();
      const lang = model.currentLang || 'es';
      const rows = [];
      model.data.MENU.sections.forEach((sec, sIdx) => {
        if (model.adminSectionFilter !== 'all' && String(model.adminSectionFilter) !== String(sIdx)) return;
        model.getSectionDishes(sIdx).forEach(item => {
          const nEs = (item.name.es || '').toLowerCase();
          const nCur = (item.name[lang] || '').toLowerCase();
          const secTitle = (sec.title.es || '').toLowerCase();
          if (q && !nEs.includes(q) && !nCur.includes(q) && !secTitle.includes(q)) return;
          rows.push({ sIdx, secTitle: sec.title.es, item });
        });
      });
      return rows;
    }

    startDraft(model, key) {
      if (key === 'new') {
        model.adminEditingKey = 'new';
        model.adminEditLang = 'es';
        model.adminDraft = {
          isNewDish: true,
          secIdx: model.adminSectionFilter !== 'all' ? Number(model.adminSectionFilter) : 1,
          name: { es: '', en: '', fr: '', it: '' },
          desc: { es: '', en: '', fr: '', it: '' },
          price: '45.00',
          weight: '350 gramos',
          order: 100,
          status: 'available',
          hasCooking: true,
          hasSauce: Number(model.adminSectionFilter) === 12,
          img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&h=540&fit=crop&auto=format',
          imgInfo: '',
          flags: { recommended: false, bestSeller: false, isNew: true, promo: false }
        };
        return;
      }

      const item = model.getEffectiveDishByKey(key);
      if (!item) return;
      model.adminEditingKey = key;
      model.adminEditLang = 'es';
      model.adminDraft = {
        isNewDish: false,
        dishKey: key,
        isCustom: !!item.isCustom,
        secIdx: item.secIdx,
        name: Object.assign({ es: '', en: '', fr: '', it: '' }, item.name),
        desc: Object.assign({ es: '', en: '', fr: '', it: '' }, item.desc),
        price: item.price,
        sizes: Array.isArray(item.sizes) ? item.sizes.map(s => Object.assign({}, s)) : null,
        weight: item.weight || '',
        order: typeof item.order === 'number' ? item.order : 0,
        status: item.status || 'available',
        hasCooking: !!item.hasCooking,
        hasSauce: !!item.hasSauce,
        img: item.img || '',
        imgInfo: '',
        flags: Object.assign({ recommended: false, bestSeller: false, isNew: false, promo: false }, item.flags || {})
      };
    }

    renderDishEditorHTML(model) {
      const d = model.adminDraft;
      if (!d) return '';
      const lang = model.adminEditLang || 'es';
      const sectionsOpts = model.data.MENU.sections.map((sec, idx) =>
        `<option value="${idx}" ${Number(d.secIdx) === idx ? 'selected' : ''}>${esc(sec.title.es)}</option>`
      ).join('');

      const sizeInputs = Array.isArray(d.sizes) ? `
        <div class="admin-form-grid">
          ${d.sizes.map((s, idx) => `
            <div class="res-field">
              <label>Precio ${esc(s.label)} (S/)</label>
              <input type="number" step="0.50" min="0" class="admin-input" data-draft-size="${idx}" value="${esc(s.price)}"/>
            </div>`).join('')}
        </div>` : `
        <div class="res-field">
          <label>Precio (S/)</label>
          <input type="number" step="0.50" min="0" class="admin-input" id="cms-dish-price" value="${esc(d.price)}"/>
        </div>`;

      return `
        <div class="admin-editor-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:.6rem;flex-wrap:wrap;">
            <strong style="color:#fff;font-family:'Cinzel',serif;font-size:1rem;">
              ${d.isNewDish ? '➕ Crear Nuevo Plato' : `✏️ Editando: ${esc(d.name.es || 'Plato')}`}
            </strong>
            <button type="button" class="admin-btn-sm" data-action="admin-cancel-edit">✕ Cerrar editor</button>
          </div>

          <div class="admin-lang-tabs">
            ${model.data.AVAILABLE_LANGS.map(l => `
              <button type="button" class="admin-lang-tab ${lang === l.code ? 'active' : ''}" data-action="admin-edit-lang" data-lang="${l.code}">
                ${l.flag} ${esc(l.label)}
              </button>`).join('')}
          </div>

          <div class="res-field">
            <label>Nombre del plato (${lang.toUpperCase()})</label>
            <input type="text" class="admin-input" id="cms-dish-name" value="${esc(d.name[lang] || '')}" placeholder="Ej. Parrilla Personal"/>
          </div>
          <div class="res-field">
            <label>Descripción (${lang.toUpperCase()})</label>
            <textarea id="cms-dish-desc" placeholder="Describe corte, preparación o guarnición...">${esc(d.desc[lang] || '')}</textarea>
          </div>

          <div class="admin-form-grid">
            <div class="res-field">
              <label>Categoría</label>
              <select class="admin-select" id="cms-dish-sec" ${!d.isNewDish && !d.isCustom ? 'disabled' : ''}>${sectionsOpts}</select>
            </div>
            <div class="res-field">
              <label>Estado de disponibilidad</label>
              <select class="admin-select" id="cms-dish-status">
                <option value="available" ${d.status === 'available' ? 'selected' : ''}>✅ Disponible</option>
                <option value="soldout" ${d.status === 'soldout' ? 'selected' : ''}>❌ Agotado temporalmente</option>
                <option value="hidden" ${d.status === 'hidden' ? 'selected' : ''}>🚫 Oculto (solo admin)</option>
              </select>
            </div>
          </div>

          <div class="admin-form-grid">
            ${sizeInputs}
            <div class="admin-form-grid">
              <div class="res-field">
                <label>Peso / Porción</label>
                <input type="text" class="admin-input" id="cms-dish-weight" value="${esc(d.weight || '')}" placeholder="350 gramos"/>
              </div>
              <div class="res-field">
                <label>Orden</label>
                <input type="number" class="admin-input" id="cms-dish-order" value="${esc(d.order)}"/>
              </div>
            </div>
          </div>

          <div class="admin-checkbox-grid">
            <label class="admin-check-pill"><input type="checkbox" id="cms-flag-rec" ${d.flags.recommended ? 'checked' : ''}/> ⭐ Recomendado de la Casa</label>
            <label class="admin-check-pill"><input type="checkbox" id="cms-flag-best" ${d.flags.bestSeller ? 'checked' : ''}/> 🔥 Más vendido</label>
            <label class="admin-check-pill"><input type="checkbox" id="cms-flag-new" ${d.flags.isNew ? 'checked' : ''}/> 🆕 Nuevo</label>
            <label class="admin-check-pill"><input type="checkbox" id="cms-flag-promo" ${d.flags.promo ? 'checked' : ''}/> 🏷️ Promoción</label>
            <label class="admin-check-pill"><input type="checkbox" id="cms-dish-cook" ${d.hasCooking ? 'checked' : ''}/> 🔥 Selector de término</label>
            <label class="admin-check-pill"><input type="checkbox" id="cms-dish-sauce" ${d.hasSauce ? 'checked' : ''}/> 🍝 Selector de salsa</label>
          </div>

          <div style="display:flex;gap:.9rem;align-items:center;flex-wrap:wrap;background:#181818;padding:.75rem;border-radius:12px;border:1px solid #2b2b2b;">
            <img src="${esc(d.img)}" id="cms-dish-img-preview" style="width:92px;height:72px;object-fit:cover;border-radius:10px;border:1px solid #383838;" alt="Vista previa"/>
            <div style="flex:1;min-width:200px;display:flex;flex-direction:column;gap:.45rem;">
              <div style="display:flex;gap:.5rem;align-items:center;flex-wrap:wrap;">
                <label class="admin-upload-lbl" style="border-color:var(--rojo);color:#fff;">
                  📁 Seleccionar imagen (WebP auto)
                  <input type="file" accept="image/*" style="display:none;" data-action="admin-upload-cms-img"/>
                </label>
                ${d.imgInfo ? `<span class="webp-info-badge">${esc(d.imgInfo)}</span>` : ''}
              </div>
              <input type="text" class="admin-input" id="cms-dish-img-url" value="${d.img && d.img.startsWith('data:image/') ? '' : esc(d.img || '')}" placeholder="${d.img && d.img.startsWith('data:image/') ? 'Imagen optimizada cargada (o pega URL para cambiar)' : 'Ruta /uploads/platos/... o URL externa'}"/>
            </div>
          </div>

          <div style="display:flex;justify-content:space-between;gap:.6rem;flex-wrap:wrap;">
            <div style="display:flex;gap:.5rem;flex-wrap:wrap;">
              ${!d.isNewDish && !d.isCustom ? `<button type="button" class="admin-btn-sm" data-action="admin-reset-dish" data-key="${esc(d.dishKey)}">↺ Restaurar original</button>` : ''}
              ${d.isCustom ? `<button type="button" class="admin-btn-sm" style="border-color:#b91c1c;color:#f87171;" data-action="admin-delete-custom" data-key="${esc(d.dishKey)}">🗑️ Eliminar plato</button>` : ''}
            </div>
            <button type="button" class="admin-btn-sm primary" style="padding:.55rem 1.2rem;font-size:.84rem;" data-action="admin-save-cms-dish">💾 Guardar plato</button>
          </div>
        </div>`;
    }

    renderDishesTab(model) {
      if (model.adminEditingKey !== null) {
        return this.renderDishEditorHTML(model);
      }

      const sectionsOpts = [`<option value="all">Todas las secciones</option>`].concat(
        model.data.MENU.sections.map((sec, idx) =>
          `<option value="${idx}" ${String(model.adminSectionFilter) === String(idx) ? 'selected' : ''}>${esc(sec.title.es)}</option>`
        )
      ).join('');

      const rows = this.getFilteredDishes(model);
      const listHtml = rows.map(({ secTitle, item }) => {
        const key = item.dishKey;
        const statusLbl = item.status === 'soldout' ? '❌ Agotado' : (item.status === 'hidden' ? '🚫 Oculto' : '✅ Disponible');
        const flagTags = [
          item.flags && item.flags.recommended ? '⭐' : '',
          item.flags && item.flags.bestSeller ? '🔥' : '',
          item.flags && item.flags.isNew ? '🆕' : '',
          item.flags && item.flags.promo ? '🏷️' : ''
        ].filter(Boolean).join(' ');

        return `
          <div class="admin-dish-row" data-dish-key="${esc(key)}">
            <img class="admin-dish-thumb" src="${esc(item.img)}" alt="${esc(item.name.es)}"/>
            <div class="admin-dish-info">
              <div class="admin-dish-title">${esc(item.name.es)} ${flagTags}</div>
              <div class="admin-dish-sub">${esc(secTitle)} · S/ ${esc(item.price)} · ${statusLbl}</div>
            </div>
            <div class="admin-dish-fields">
              <select class="admin-select" data-action="admin-quick-status" data-key="${esc(key)}">
                <option value="available" ${item.status === 'available' ? 'selected' : ''}>✅ Disponible</option>
                <option value="soldout" ${item.status === 'soldout' ? 'selected' : ''}>❌ Agotado</option>
                <option value="hidden" ${item.status === 'hidden' ? 'selected' : ''}>🚫 Oculto</option>
              </select>
              <button type="button" class="admin-btn-sm primary" data-action="admin-edit-dish" data-key="${esc(key)}">✏️ Editar CMS</button>
            </div>
          </div>`;
      }).join('');

      return `
        <div class="admin-controls-row">
          <select class="admin-select" id="admin-sec-filter">${sectionsOpts}</select>
          <input type="text" class="admin-input" id="admin-search-input" style="flex:1;min-width:160px;" placeholder="Buscar plato..." value="${esc(model.adminSearch)}"/>
          <button type="button" class="admin-btn-sm success" data-action="admin-new-dish">➕ Nuevo plato</button>
          <button type="button" class="admin-btn-sm" data-action="admin-reset-all">↺ Restaurar base</button>
        </div>
        <div class="admin-list">${listHtml || '<p style="color:#888;text-align:center;padding:1.5rem;">Sin resultados.</p>'}</div>
      `;
    }

    renderQrTab(model) {
      const expired = model.isQrExpired();
      const selTable = model.adminSelectedTable || 'general';
      const qrSrc = model.getQrImageSrc(selTable);
      const targetUrl = model.getTableUrl(selTable);
      const count = model.getTableCount();

      const tableOptions = [`<option value="general" ${selTable === 'general' ? 'selected' : ''}>🌐 QR General (Sin mesa fija)</option>`];
      for (let i = 1; i <= count; i++) {
        const pad = String(i).padStart(2, '0');
        tableOptions.push(`<option value="${pad}" ${selTable === pad ? 'selected' : ''}>🪑 Mesa ${pad} (?mesa=${pad})</option>`);
      }

      return `
        <div class="admin-qr-panel">
          <div class="admin-qr-box">
            <img id="admin-qr-preview" src="${esc(qrSrc)}" alt="QR de la carta"/>
            <div style="margin-top:.55rem;color:#111;font-family:'Cinzel',serif;font-weight:700;font-size:.86rem;">
              ${selTable === 'general' ? 'CARTA GENERAL' : `MESA ${esc(selTable)}`}
            </div>
            <div style="margin-top:.35rem;">
              <span class="qr-status-pill ${expired ? 'expired' : 'valid'}" style="margin-top:0;">
                ${expired ? '⚠️ Caducado' : (model.qrConfig.permanent ? '✅ Permanente' : `✅ Vence ${esc(model.qrConfig.expiresAt)}`)}
              </span>
            </div>
            <div style="margin-top:.65rem;display:flex;flex-direction:column;gap:.4rem;">
              <a class="admin-btn-sm primary" style="display:block;text-decoration:none;text-align:center;" href="${esc(qrSrc)}" target="_blank" rel="noopener" download="laprovincial-qr-${esc(selTable)}.png">⬇️ Abrir / Descargar QR</a>
              ${selTable !== 'general' ? `<button type="button" class="admin-btn-sm success" data-action="admin-test-table" data-table="${esc(selTable)}">🧪 Probar vista Mesa ${esc(selTable)}</button>` : ''}
            </div>
          </div>

          <div class="admin-qr-form">
            <div class="res-field">
              <label for="admin-qr-table-sel">Seleccionar QR por Mesa (1 – ${count})</label>
              <select id="admin-qr-table-sel" class="admin-select" style="width:100%;">${tableOptions.join('')}</select>
              <div style="font-size:.72rem;color:#999;margin-top:4px;word-break:break-all;">Enlace codificado: <code>${esc(targetUrl)}</code></div>
            </div>

            <div class="res-field">
              <label for="admin-qr-url">URL base del dominio</label>
              <div style="display:flex;gap:.5rem;flex-wrap:wrap;">
                <input type="url" id="admin-qr-url" class="admin-input" style="flex:1;min-width:190px;" value="${esc(model.qrConfig.url)}" placeholder="https://laprovincial.pe/carta"/>
                <button type="button" class="admin-btn-sm" data-action="admin-use-current-url">📍 Usar URL actual</button>
              </div>
            </div>

            <div style="display:flex;gap:1rem;align-items:center;flex-wrap:wrap;">
              <label style="display:inline-flex;align-items:center;gap:6px;font-size:.84rem;color:#eee;cursor:pointer;">
                <input type="checkbox" id="admin-qr-permanent" ${model.qrConfig.permanent ? 'checked' : ''}/>
                ♾️ QR Permanente (No caduca nunca)
              </label>
              <div class="res-field" style="flex:1;min-width:150px;">
                <label for="admin-qr-expires">Fecha de caducidad</label>
                <input type="date" id="admin-qr-expires" class="admin-input" value="${esc(model.qrConfig.expiresAt || '')}" ${model.qrConfig.permanent ? 'disabled' : ''}/>
              </div>
            </div>

            <div style="display:flex;gap:.45rem;flex-wrap:wrap;">
              <button type="button" class="admin-btn-sm primary" data-action="admin-save-qr">💾 Guardar QR</button>
              <button type="button" class="admin-btn-sm success" data-action="admin-renew-qr" data-days="permanent">♾️ Renovar permanente</button>
              <button type="button" class="admin-btn-sm" data-action="admin-renew-qr" data-days="30">🔄 +30 días</button>
              <button type="button" class="admin-btn-sm" data-action="admin-expire-qr">⚠️ Probar caducado</button>
            </div>

            <div class="res-field">
              <label for="admin-qr-custom">Imagen QR general personalizada (opcional)</label>
              <div style="display:flex;gap:.5rem;flex-wrap:wrap;align-items:center;">
                <input type="text" id="admin-qr-custom" class="admin-input" style="flex:1;min-width:180px;" value="${esc(model.qrConfig.customQrImg || '')}" placeholder="Dejar vacío para generar QR automático"/>
                <label class="admin-upload-lbl">
                  📁 Subir QR
                  <input type="file" accept="image/*" style="display:none;" data-action="admin-upload-qr-img"/>
                </label>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    renderConfigTab(model) {
      return `
        <div class="admin-config-grid">
          <div class="admin-config-card">
            <strong style="color:#fff;font-family:'Cinzel',serif;">🛒 Reglas de Pedido & Restaurante</strong>
            <div class="res-field">
              <label for="admin-min-order">Pedido mínimo para enviar por WhatsApp (S/)</label>
              <input type="number" step="1" min="0" id="admin-min-order" class="admin-input" value="${esc(model.getMinOrderAmount())}"/>
            </div>
            <div class="res-field">
              <label for="admin-wa-phone">WhatsApp de recepción de pedidos (con código país)</label>
              <input type="text" id="admin-wa-phone" class="admin-input" value="${esc(model.getWhatsAppPhone())}" placeholder="51960400760"/>
            </div>
            <div class="res-field">
              <label for="admin-table-count">Cantidad de mesas con QR</label>
              <input type="number" min="1" max="99" id="admin-table-count" class="admin-input" value="${esc(model.getTableCount())}"/>
            </div>
            <button type="button" class="admin-btn-sm primary" data-action="admin-save-store-config">💾 Guardar configuración</button>
          </div>

          <div class="admin-config-card">
            <strong style="color:#fff;font-family:'Cinzel',serif;">🔐 Seguridad & Respaldo Backend</strong>
            <div class="res-field">
              <label for="admin-cfg-user">Usuario Administrador</label>
              <input type="text" id="admin-cfg-user" class="admin-input" value="${esc(model.adminAuth.user || 'admin')}"/>
            </div>
            <div class="res-field">
              <label for="admin-cfg-pass">Nueva contraseña (mín. 6 caracteres)</label>
              <input type="password" id="admin-cfg-pass" class="admin-input" placeholder="••••••"/>
            </div>
            <button type="button" class="admin-btn-sm" data-action="admin-change-creds">🔑 Actualizar acceso</button>

            <hr style="border:none;border-top:1px solid #2b2b2b;margin:.2rem 0;"/>

            <div style="display:flex;gap:.5rem;flex-wrap:wrap;">
              <button type="button" class="admin-btn-sm" data-action="admin-export-json">⬇️ Exportar JSON (PHP/MySQL)</button>
              <label class="admin-upload-lbl">
                ⬆️ Importar JSON
                <input type="file" accept=".json,application/json" style="display:none;" data-action="admin-import-json"/>
              </label>
            </div>
            <div class="admin-note-banner">
              La exportación incluye platos modificados, nuevos platos creados, reglas de pedido mínimo y configuración de QRs por mesa.
            </div>
          </div>
        </div>
      `;
    }
  }

  global.AdminView = AdminView;
})(window);
