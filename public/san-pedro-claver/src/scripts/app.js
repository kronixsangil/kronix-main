/* ==========================================================================
   Aplicación Principal — Centro de Bienestar del Anciano San Pedro Claver
   Comparte datos y lógica entre la vista de escritorio y la PWA móvil.
   ========================================================================== */

(function () {
  'use strict';

  const CONFIG = window.CENTRO_CONFIG;
  const DATA = window.CENTRO_DATA;

  if (!CONFIG || !DATA) {
    console.error('Faltan archivos de configuración o contenido.');
    return;
  }

  // Estado local en memoria (solo sesión actual, nunca se transmite ni guarda en servidor)
  const state = {
    activeFilter: 'todos',
    filteredSpaces: [...DATA.espacios],
    lightboxIndex: 0,
    deferredInstallPrompt: null,
    sessionDemoRadicados: { ...DATA.radicadosDemostracion }
  };

  /* ------------------------------------------------------------------------
     Utilidades
     ------------------------------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  let toastTimer = null;
  function showToast(message) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 3200);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ------------------------------------------------------------------------
     1. Accesibilidad (Tamaño de texto y Alto Contraste)
     ------------------------------------------------------------------------ */
  function initAccessibility() {
    const html = document.documentElement;
    const savedScale = localStorage.getItem('spc_font_scale') || 'normal';
    const savedContrast = localStorage.getItem('spc_contrast') || 'normal';

    function applyScale(scale) {
      html.setAttribute('data-font-scale', scale);
      localStorage.setItem('spc_font_scale', scale);
      $$('[data-font-btn]').forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.dataset.fontBtn === scale));
      });
    }

    function applyContrast(mode) {
      html.setAttribute('data-contrast', mode);
      localStorage.setItem('spc_contrast', mode);
      $$('[data-contrast-toggle]').forEach((btn) => {
        btn.setAttribute('aria-pressed', String(mode === 'high'));
      });
    }

    applyScale(savedScale);
    applyContrast(savedContrast);

    $$('[data-font-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyScale(btn.dataset.fontBtn);
        showToast('Tamaño de lectura actualizado');
      });
    });

    $$('[data-contrast-toggle]').forEach((contrastBtn) => {
      contrastBtn.addEventListener('click', () => {
        const next = html.getAttribute('data-contrast') === 'high' ? 'normal' : 'high';
        applyContrast(next);
        showToast(next === 'high' ? 'Modo alto contraste activado' : 'Contraste estándar restaurado');
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. Renderizado dinámico desde DATA y CONFIG (Escritorio + PWA sincronizados)
     ------------------------------------------------------------------------ */
  function renderTimeline() {
    const container = $('#timeline-list');
    if (!container) return;
    container.innerHTML = DATA.hitosHistoria
      .map(
        (item) => `
      <article class="timeline-item reveal">
        <span class="timeline-item__tag">${escapeHtml(item.etiqueta)} · ${escapeHtml(item.fecha)}</span>
        <h3 class="timeline-item__title">${escapeHtml(item.titulo)}</h3>
        <p class="timeline-item__desc">${escapeHtml(item.descripcion)}</p>
      </article>`
      )
      .join('');
  }

  function renderSpaces(filter = 'todos') {
    const container = $('#spaces-grid');
    if (!container) return;
    state.activeFilter = filter;
    state.filteredSpaces =
      filter === 'todos'
        ? [...DATA.espacios]
        : DATA.espacios.filter((s) => s.categoria === filter);

    container.innerHTML = state.filteredSpaces
      .map(
        (space, idx) => `
      <article class="space-card reveal is-visible" tabindex="0" role="button"
               data-space-index="${idx}"
               aria-label="Ampliar fotografía: ${escapeHtml(space.titulo)}">
        <div class="space-card__media">
          <img src="${space.imagen}" alt="${escapeHtml(space.alt)}" loading="lazy" />
          <span class="space-card__badge">${escapeHtml(space.categoriaLabel)}</span>
          <span class="space-card__zoom" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="7"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              <line x1="11" y1="8" x2="11" y2="14"></line>
              <line x1="8" y1="11" x2="14" y2="11"></line>
            </svg>
          </span>
        </div>
        <div class="space-card__body">
          <h3 class="space-card__title">${escapeHtml(space.titulo)}</h3>
          <p class="space-card__desc">${escapeHtml(space.descripcion)}</p>
        </div>
      </article>`
      )
      .join('');

    // Eventos de Lightbox y efecto 3D Tilt sutil en escritorio
    $$('.space-card', container).forEach((card) => {
      const idx = Number(card.dataset.spaceIndex);
      card.addEventListener('click', () => openLightbox(idx));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(idx);
        }
      });

      if (window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        card.addEventListener('mousemove', (e) => {
          const rect = card.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width - 0.5;
          const y = (e.clientY - rect.top) / rect.height - 0.5;
          card.style.transform = `perspective(900px) rotateX(${(-y * 4.5).toFixed(2)}deg) rotateY(${(x * 5.5).toFixed(2)}deg) translateY(-4px)`;
        });
        card.addEventListener('mouseleave', () => {
          card.style.transform = '';
        });
      }
    });
  }

  function renderCarePillars() {
    const container = $('#care-grid');
    if (!container) return;
    container.innerHTML = DATA.pilaresBienestar
      .map(
        (p) => `
      <article class="care-card reveal">
        <div class="care-card__num" aria-hidden="true">${escapeHtml(p.numero)}</div>
        <h3 class="care-card__title">${escapeHtml(p.titulo)}</h3>
        <p class="care-card__desc">${escapeHtml(p.descripcion)}</p>
      </article>`
      )
      .join('');
  }

  function renderNoticesAndChecklist() {
    const noticeBox = $('#notice-list');
    if (noticeBox) {
      noticeBox.innerHTML = DATA.avisosDemostracion
        .map(
          (n) => `
        <article class="notice-card">
          <div class="notice-card__meta">
            <span class="notice-card__cat">${escapeHtml(n.categoria)}</span>
            <span class="badge-demo">Contenido de demostración</span>
          </div>
          <h4 class="notice-card__title">${escapeHtml(n.titulo)}</h4>
          <p class="notice-card__body">${escapeHtml(n.resumen)}</p>
        </article>`
        )
        .join('');
    }

    const cmsPre = $('#cms-schema-preview');
    if (cmsPre) {
      cmsPre.textContent = JSON.stringify(
        {
          endpointEditorialFuturo: CONFIG.integracionKroniX.avisosEditorialEndpointUrl,
          estructuraAviso: {
            id: 'string',
            categoria: 'Visitas | Comunidad | Solidaridad',
            titulo: 'string',
            resumen: 'string',
            fechaPublicacion: 'YYYY-MM-DD',
            visibleEnWebYPwa: true
          }
        },
        null,
        2
      );
    }

    const checklistBox = $('#visit-checklist');
    if (checklistBox) {
      checklistBox.innerHTML = DATA.guiaVisita
        .map(
          (step) => `
        <li>
          <label class="checklist-item">
            <input type="checkbox" />
            <div>
              <strong>${escapeHtml(step.titulo)}</strong>
              <span>${escapeHtml(step.detalle)}</span>
            </div>
          </label>
        </li>`
        )
        .join('');
    }
  }

  function bindConfigValues() {
    $$('[data-config-address]').forEach((el) => {
      el.textContent = CONFIG.institucion.direccionReportada;
    });
    $$('[data-config-maps]').forEach((el) => {
      el.setAttribute('href', CONFIG.institucion.googleMapsSearchUrl);
    });
    $$('[data-config-hours]').forEach((el) => {
      el.textContent = CONFIG.horarios.visitasTexto;
    });
    $$('[data-config-endpoint]').forEach((el) => {
      el.textContent = CONFIG.integracionKroniX.pqrEndpointUrl;
    });
    $$('[data-config-ruta]').forEach((el) => {
      el.textContent = CONFIG.integracionKroniX.rutaSugerida;
    });
  }

  /* ------------------------------------------------------------------------
     3. Lightbox accesible para la galería de Espacios
     ------------------------------------------------------------------------ */
  function openLightbox(index) {
    const backdrop = $('#lightbox-modal');
    if (!backdrop || !state.filteredSpaces.length) return;
    state.lightboxIndex = (index + state.filteredSpaces.length) % state.filteredSpaces.length;
    const item = state.filteredSpaces[state.lightboxIndex];

    $('#lightbox-img').src = item.imagen;
    $('#lightbox-img').alt = item.alt;
    $('#lightbox-title').textContent = item.titulo;
    $('#lightbox-desc').textContent = item.descripcion;
    $('#lightbox-counter').textContent = `${state.lightboxIndex + 1} / ${state.filteredSpaces.length}`;

    backdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    $('#lightbox-close').focus();
  }

  function closeLightbox() {
    const backdrop = $('#lightbox-modal');
    if (!backdrop) return;
    backdrop.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function initLightbox() {
    $('#lightbox-close')?.addEventListener('click', closeLightbox);
    $('#lightbox-prev')?.addEventListener('click', () => openLightbox(state.lightboxIndex - 1));
    $('#lightbox-next')?.addEventListener('click', () => openLightbox(state.lightboxIndex + 1));

    const backdrop = $('#lightbox-modal');
    backdrop?.addEventListener('click', (e) => {
      if (e.target === backdrop) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (!backdrop?.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') openLightbox(state.lightboxIndex - 1);
      if (e.key === 'ArrowRight') openLightbox(state.lightboxIndex + 1);
    });
  }

  /* ------------------------------------------------------------------------
     4. Botones configurables "Consultar con Secretaría" y Modales
     ------------------------------------------------------------------------ */
  function openSecretariaModal(contexto = 'orientación general') {
    const c = CONFIG.contactoOficial;
    if (c.canalAutorizado && c.whatsapp) {
      window.open(`https://wa.me/${c.whatsapp}`, '_blank', 'noopener');
      return;
    }
    if (c.canalAutorizado && c.telefono) {
      window.location.href = `tel:${c.telefono}`;
      return;
    }

    const modal = $('#secretaria-modal');
    const ctxEl = $('#secretaria-context');
    if (ctxEl) ctxEl.textContent = contexto;
    if (modal) {
      modal.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      $('#secretaria-close')?.focus();
    }
  }

  function closeModalById(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function initModalsAndSecretaria() {
    $$('[data-secretaria-btn]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openSecretariaModal(btn.dataset.secretariaBtn || 'orientación institucional');
      });
    });

    ['secretaria-modal', 'pwa-guide-modal', 'mobile-menu-modal'].forEach((id) => {
      const backdrop = document.getElementById(id);
      if (!backdrop) return;
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeModalById(id);
      });
      $$('[data-close-modal]', backdrop).forEach((btn) => {
        btn.addEventListener('click', () => closeModalById(id));
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        ['secretaria-modal', 'pwa-guide-modal', 'mobile-menu-modal'].forEach(closeModalById);
      }
    });

    $('#btn-copy-address')?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(CONFIG.institucion.direccionReportada);
        showToast('Dirección copiada al portapapeles');
      } catch {
        showToast('Dirección: ' + CONFIG.institucion.direccionReportada);
      }
    });

    $('#btn-toggle-cms')?.addEventListener('click', () => {
      const box = $('#cms-schema-preview');
      if (!box) return;
      const open = box.classList.toggle('is-open');
      $('#btn-toggle-cms').textContent = open
        ? 'Ocultar esquema editorial futuro'
        : 'Ver esquema preparado para panel editorial';
    });
  }

  /* ------------------------------------------------------------------------
     5. Formulario PQR Demostrativo + Consulta por Radicado (Sin transmisión real)
     ------------------------------------------------------------------------ */
  function initPqrDemo() {
    const form = $('#pqr-form');
    const statusBox = $('#pqr-status');
    if (!form) return;

    function setError(fieldId, msg) {
      const input = document.getElementById(fieldId);
      const wrapper = input?.closest('.form-field');
      const errEl = wrapper?.querySelector('.field-error');
      if (wrapper) wrapper.classList.toggle('has-error', Boolean(msg));
      if (errEl) errEl.textContent = msg || '';
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const tipo = $('#pqr-tipo').value.trim();
      const nombre = $('#pqr-nombre').value.trim();
      const contacto = $('#pqr-contacto').value.trim();
      const asunto = $('#pqr-asunto').value.trim();
      const mensaje = $('#pqr-mensaje').value.trim();
      const acepta = $('#pqr-datos').checked;

      let valid = true;

      if (!tipo) { setError('pqr-tipo', 'Seleccione el tipo de solicitud.'); valid = false; } else setError('pqr-tipo', '');
      if (nombre.length < 3) { setError('pqr-nombre', 'Ingrese su nombre completo (mínimo 3 caracteres).'); valid = false; } else setError('pqr-nombre', '');

      const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contacto);
      const isPhone = /^[+\d\s()-]{7,18}$/.test(contacto);
      if (!isEmail && !isPhone) {
        setError('pqr-contacto', 'Ingrese un correo electrónico o número telefónico válido.');
        valid = false;
      } else {
        setError('pqr-contacto', '');
      }

      if (asunto.length < 4) { setError('pqr-asunto', 'Escriba un asunto breve (mínimo 4 caracteres).'); valid = false; } else setError('pqr-asunto', '');
      if (mensaje.length < 15) { setError('pqr-mensaje', 'Describa su solicitud con al menos 15 caracteres (sin incluir datos médicos sensibles).'); valid = false; } else setError('pqr-mensaje', '');

      const datosErr = $('#pqr-datos-error');
      if (!acepta) {
        if (datosErr) datosErr.textContent = 'Debe aceptar el aviso de tratamiento de datos para continuar con la demostración.';
        valid = false;
      } else if (datosErr) {
        datosErr.textContent = '';
      }

      if (!valid) {
        showToast('Revise los campos señalados en el formulario');
        return;
      }

      // Simulación local (NO envía ni guarda datos reales en servidor ni localStorage)
      const randomNum = String(Math.floor(100 + Math.random() * 900));
      const demoRadicado = `DEMO-SPC-2026-${randomNum}`;

      state.sessionDemoRadicados[demoRadicado] = {
        radicado: demoRadicado,
        tipo,
        asunto,
        estado: 'Simulación local (no enviada)',
        fecha: 'Sesión actual de demostración',
        nota:
          'Comprobante visual de demostración. Ningún dato fue transmitido ni almacenado. En producción se enviará al endpoint oficial de KroniX.'
      };

      if (statusBox) {
        statusBox.innerHTML = `
          <strong>Demostración completada — Radicado de ejemplo: ${escapeHtml(demoRadicado)}</strong>
          <p style="margin:0.5rem 0 0;">
            Validación visual exitosa. <strong>Esta es una demostración:</strong> ningún dato fue enviado ni almacenado.
            Cuando la institución apruebe la propuesta, el formulario se conectará al canal oficial en
            <code>src/config/centro.config.js</code> (<code>${escapeHtml(CONFIG.integracionKroniX.pqrEndpointUrl)}</code>).
          </p>
        `;
        statusBox.classList.add('is-visible');
        statusBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }

      const radInput = $('#radicado-input');
      if (radInput) radInput.value = demoRadicado;

      form.reset();
      showToast(`Radicado de demostración generado: ${demoRadicado}`);
    });

    // Consulta de radicado en modo demostración
    const radForm = $('#radicado-form');
    const radResult = $('#radicado-result');
    radForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const code = ($('#radicado-input')?.value || '').trim().toUpperCase();
      if (!code) {
        showToast('Ingrese un número de radicado de demostración');
        return;
      }
      const match = state.sessionDemoRadicados[code];
      if (radResult) {
        if (match) {
          radResult.innerHTML = `
            <span class="badge-demo" style="margin-bottom:0.5rem;">Consulta de demostración</span>
            <p style="margin:0.25rem 0;"><strong>Radicado:</strong> ${escapeHtml(match.radicado)}</p>
            <p style="margin:0.25rem 0;"><strong>Tipo:</strong> ${escapeHtml(match.tipo)}</p>
            <p style="margin:0.25rem 0;"><strong>Asunto:</strong> ${escapeHtml(match.asunto)}</p>
            <p style="margin:0.25rem 0;"><strong>Estado:</strong> ${escapeHtml(match.estado)}</p>
            <p style="margin:0.45rem 0 0; color:var(--ink-muted); font-size:0.83rem;">${escapeHtml(match.nota)}</p>
          `;
        } else {
          radResult.innerHTML = `
            <span class="badge-demo" style="margin-bottom:0.5rem;">Consulta de demostración</span>
            <p style="margin:0.25rem 0;">No se encontró el radicado <strong>${escapeHtml(code)}</strong> en esta simulación local.</p>
            <p style="margin:0.35rem 0 0; color:var(--ink-muted); font-size:0.83rem;">
              Pruebe con el ejemplo <strong>DEMO-SPC-2026-001</strong> o envíe una solicitud de prueba en el formulario. En producción se conectará al endpoint oficial de KroniX.
            </p>
          `;
        }
        radResult.classList.add('is-visible');
      }
    });

    $('#btn-use-demo-radicado')?.addEventListener('click', () => {
      const inp = $('#radicado-input');
      if (inp) {
        inp.value = 'DEMO-SPC-2026-001';
        radForm?.requestSubmit();
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. PWA: Service Worker, Estado Offline e Instalación Inteligente
     ------------------------------------------------------------------------ */
  function initPwa() {
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch((err) => {
          console.info('Service Worker no registrado en este entorno:', err.message);
        });
      });
    }

    const offlineBanner = $('#offline-banner');
    function updateOnlineStatus() {
      if (!offlineBanner) return;
      offlineBanner.classList.toggle('is-visible', !navigator.onLine);
    }
    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);
    updateOnlineStatus();

    const installBtns = $$('[data-pwa-install]');
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      state.deferredInstallPrompt = e;
      installBtns.forEach((b) => {
        b.dataset.nativeInstall = 'true';
        const label = b.querySelector('span');
        if (label) label.textContent = 'Instalar app';
      });
    });

    window.addEventListener('appinstalled', () => {
      state.deferredInstallPrompt = null;
      showToast('Demo instalada en la pantalla de inicio');
    });

    installBtns.forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (state.deferredInstallPrompt) {
          state.deferredInstallPrompt.prompt();
          const { outcome } = await state.deferredInstallPrompt.userChoice;
          state.deferredInstallPrompt = null;
          if (outcome === 'accepted') {
            showToast('Instalación iniciada');
          }
        } else {
          const guide = $('#pwa-guide-modal');
          if (guide) {
            guide.classList.add('is-open');
            document.body.style.overflow = 'hidden';
          }
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. Navegación activa, Parallax Hero 3D sutil, Scroll Reveal y Menú Móvil
     ------------------------------------------------------------------------ */
  function initNavigationAndEffects() {
    const header = $('#site-header');
    const progress = $('#reading-progress');
    const sections = $$('main section[id]');
    const desktopLinks = $$('.desktop-nav a');
    const mobileLinks = $$('.mobile-bottom-nav a[data-nav-section]');

    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      header?.classList.toggle('is-scrolled', y > 24);

      if (progress) {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 0 ? Math.min(100, (y / docH) * 100) : 0;
        progress.style.width = `${pct}%`;
      }
    }, { passive: true });

    // Seguimiento de sección visible
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          desktopLinks.forEach((a) => {
            a.classList.toggle('is-active', a.getAttribute('href') === `#${id}`);
          });
          mobileLinks.forEach((a) => {
            a.classList.toggle('is-active', a.dataset.navSection === id);
          });
        });
      },
      { rootMargin: '-28% 0px -58% 0px' }
    );
    sections.forEach((s) => sectionObserver.observe(s));

    // Scroll reveal suave
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    $$('.reveal').forEach((el) => revealObserver.observe(el));

    // Efecto parallax sutil en Hero escritorio (sin distorsionar el retrato)
    const heroStage = $('#hero-stage');
    const heroImg = $('#hero-portrait-img');
    if (heroStage && heroImg && window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      heroStage.addEventListener('mousemove', (e) => {
        const rect = heroStage.getBoundingClientRect();
        const rx = (e.clientX - rect.left) / rect.width - 0.5;
        const ry = (e.clientY - rect.top) / rect.height - 0.5;
        heroImg.style.transform = `scale(1.035) translate(${(-rx * 10).toFixed(1)}px, ${(-ry * 8).toFixed(1)}px)`;
      });
      heroStage.addEventListener('mouseleave', () => {
        heroImg.style.transform = '';
      });
    }

    // Filtros de galería
    $$('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        $$('[data-filter]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        renderSpaces(btn.dataset.filter);
      });
    });

    // Menú móvil completo
    $('#btn-mobile-menu')?.addEventListener('click', () => {
      const m = $('#mobile-menu-modal');
      if (m) {
        m.classList.add('is-open');
        document.body.style.overflow = 'hidden';
      }
    });
    $$('#mobile-menu-modal a').forEach((link) => {
      link.addEventListener('click', () => closeModalById('mobile-menu-modal'));
    });
  }

  /* ------------------------------------------------------------------------
     Inicialización
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initAccessibility();
    bindConfigValues();
    renderTimeline();
    renderSpaces('todos');
    renderCarePillars();
    renderNoticesAndChecklist();
    initLightbox();
    initModalsAndSecretaria();
    initPqrDemo();
    initPwa();
    initNavigationAndEffects();
  });
})();
