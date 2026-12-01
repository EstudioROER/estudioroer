// ESTUDIO ROER - INTERACTIVE SCRIPTS, GIFT MODAL, FUNNEL TRACKING & SIMULATOR
document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================================
  // MEDICIÓN OPCIONAL DEL EMBUDO (META PIXEL & GA4 desde js/tracking-config.js)
  // ==========================================================================
  const trackingCfg = window.ROER_TRACKING || {};
  const metaPixelId = (trackingCfg.META_PIXEL_ID || '').trim();
  const ga4Id = (trackingCfg.GA4_ID || '').trim();

  if (metaPixelId && !window.fbq) {
    (function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0';
      n.queue = []; t = b.createElement(e); t.async = !0;
      t.src = v; s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', metaPixelId);
    window.fbq('track', 'PageView');
  }

  if (ga4Id && !window.gtag) {
    const gaScript = document.createElement('script');
    gaScript.async = true;
    gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`;
    document.head.appendChild(gaScript);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', ga4Id);
  }

  function trackRoerEvent(metaEvent, gaEvent, params) {
    const payload = Object.assign({ page_path: window.location.pathname }, params || {});
    try {
      if (typeof window.fbq === 'function' && metaEvent) {
        window.fbq('track', metaEvent, payload);
      }
      if (typeof window.gtag === 'function' && gaEvent) {
        window.gtag('event', gaEvent, payload);
      }
    } catch (e) {}
  }

  // Registrar clics en WhatsApp y Google Calendar en todo el sitio
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href]');
    if (!link) return;
    const href = link.getAttribute('href') || '';
    if (href.includes('wa.me/')) {
      trackRoerEvent('Contact', 'contact_whatsapp', { link_id: link.id || 'whatsapp_cta' });
    } else if (href.includes('calendar.app.google')) {
      trackRoerEvent('Schedule', 'schedule_visit', { link_id: link.id || 'calendar_cta' });
    }
  });

  if (/(^|\/)gracias\.html$/i.test(window.location.pathname)) {
    trackRoerEvent('CompleteRegistration', 'conversion_contacto_gracias', { source: 'contacto_web' });
  }

  // Mobile Nav Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');
  if (mobileToggle && navMenu) {
    const setMenu = (open) => {
      navMenu.classList.toggle('open', open);
      mobileToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      mobileToggle.textContent = open ? '✕' : '☰';
    };

    mobileToggle.setAttribute('aria-expanded', 'false');
    mobileToggle.addEventListener('click', () => {
      setMenu(!navMenu.classList.contains('open'));
    });

    // Cierra el menú al tocar un enlace
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => setMenu(false));
    });

    // Cierra con Escape o al tocar fuera del menú
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setMenu(false);
    });
    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target)) setMenu(false);
    });

    // Al pasar a pantalla grande, restablece el estado
    window.addEventListener('resize', () => {
      if (window.innerWidth > 1100) setMenu(false);
    });
  }

  // FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(other => other.classList.remove('active'));
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // Gift Modal & Floating Gift Button (inyectados automáticamente si no existen en la página)
  const isNoGiftPage = /(^|\/)(gracias|legal)\.html$/i.test(window.location.pathname);

  if (!isNoGiftPage && !document.getElementById('giftModal')) {
    const modalWrapper = document.createElement('div');
    modalWrapper.innerHTML = `
      <div class="gift-modal-overlay" id="giftModal">
        <div class="gift-modal-card">
          <button class="gift-modal-close" id="giftModalClose" aria-label="Cerrar modal">✕</button>
          <div id="giftFormContainer">
            <div class="gift-modal-header">
              <span class="chip chip-amber">🎁 Regalo Exclusivo 2026-2027</span>
              <h3 class="gift-modal-title">Compendio General: Resumen de Todos los Temas DOM</h3>
              <p class="gift-modal-subtitle">
                Ingresa tus datos para acceder inmediatamente a la guía descargable gratuita con requisitos, plazos y pasos para regularizar sin multas.
              </p>
            </div>
            <div class="gift-modal-features">
              <div>✓ Síntesis práctica de Ley del Mono, Tasaciones y Deslindes.</div>
              <div>✓ Checklist de documentos obligatorios para la DOM.</div>
              <div>✓ Hoja de ruta en 4 pasos con Estudio ROER.</div>
            </div>
            <form id="giftLeadForm">
              <input type="hidden" name="access_key" value="8c6ca19f-765e-4694-8783-618b34e9f2b8">
              <div class="gift-form-grid">
                <div class="gift-form-group">
                  <label for="giftName">Nombre y Apellido *</label>
                  <input type="text" id="giftName" name="name" class="gift-form-input" placeholder="Ej: Marcela González" required>
                </div>
                <div class="gift-form-group">
                  <label for="giftEmail">Correo Electrónico *</label>
                  <input type="email" id="giftEmail" name="email" class="gift-form-input" placeholder="Ej: marcela@gmail.com" required>
                </div>
                <div class="gift-form-group">
                  <label for="giftPhone">WhatsApp (opcional)</label>
                  <input type="tel" id="giftPhone" name="phone" class="gift-form-input" placeholder="Opcional · avisos DOM">
                </div>
                <div class="gift-form-group">
                  <label for="giftComuna">Comuna del Inmueble</label>
                  <select id="giftComuna" name="comuna" class="gift-form-select">
                    <option value="San Bernardo">San Bernardo</option>
                    <option value="El Bosque">El Bosque</option>
                    <option value="Peñaflor">Peñaflor</option>
                    <option value="Buin">Buin</option>
                    <option value="Paine">Paine</option>
                    <option value="Maipú">Maipú</option>
                    <option value="Puente Alto">Puente Alto</option>
                    <option value="La Florida">La Florida</option>
                    <option value="Valparaíso">Valparaíso</option>
                    <option value="Otra Comuna">Otra Comuna RM / V Región</option>
                  </select>
                </div>
              </div>
              <button type="submit" class="gift-modal-submit-btn">
                <span>👁️ Visualizar Guía Completa</span>
              </button>
              <p style="text-align: center; font-size: 0.7rem; color: var(--text-muted); margin-top: 0.55rem;">
                🔒 100% gratis · Cero spam · Sin compromiso de contratación
              </p>
            </form>
          </div>
          <div class="gift-success-state" id="giftSuccessState">
            <div class="gift-success-icon">🎉</div>
            <h3 style="font-size: 1.3rem; margin-bottom: 0.45rem;">¡Listo, <span id="giftUserNameDisplay"></span>!</h3>
            <p style="font-size: 0.84rem; color: var(--text-body); line-height: 1.5; margin-bottom: 1rem;">
              Tu guía se abrió en una pestaña nueva y te enviamos el enlace a tu correo. Si prefieres que revisemos tu caso particular sin costo ni compromiso, puedes agendar 20 min directos:
            </p>
            <a href="assets/docs/guia-regularizacion-roer.html" target="_blank" class="btn-pill btn-dark" style="margin-bottom: 0.6rem; width: 100%; justify-content: center;">
              <span>📄 Abrir Guía en Pantalla Completa</span>
            </a>
            <a href="https://calendar.app.google/KHPY2PfRjG3rM1SR8" id="giftCalendarBtn" target="_blank" rel="noopener noreferrer" class="btn-pill btn-dark" style="margin-bottom: 0.6rem; width: 100%; justify-content: center; background: #b4832c; border-color: #b4832c;">
              <span>📅 Agendar Evaluación Gratuita (20 min)</span>
            </a>
            <a href="#" id="giftWspConfirmBtn" target="_blank" rel="noopener noreferrer" class="btn-pill btn-light" style="width: 100%; justify-content: center; border-color: #25D366; color: #15803d;">
              <span>💬 Consultar con Arquitecto en WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modalWrapper.firstElementChild);
  }

  if (!isNoGiftPage && !document.querySelector('.floating-gift-btn')) {
    const giftBtn = document.createElement('button');
    giftBtn.type = 'button';
    giftBtn.className = 'floating-gift-btn open-gift-trigger';
    giftBtn.setAttribute('data-guide-file', 'assets/docs/guia-regularizacion-roer.html');
    giftBtn.setAttribute('data-guide-title', 'Compendio General: Resumen de Todos los Temas DOM');
    giftBtn.setAttribute('aria-label', 'Descargar Guía General Gratuita');
    giftBtn.innerHTML = '<span class="floating-gift-icon">🎁</span><span>Guía Gratis</span>';
    document.body.appendChild(giftBtn);
  }

  // Gift Modal Open / Close Logic
  const giftModal = document.getElementById('giftModal');
  const giftModalClose = document.getElementById('giftModalClose');
  const giftForm = document.getElementById('giftLeadForm');
  const giftFormContainer = document.getElementById('giftFormContainer');
  const giftSuccessState = document.getElementById('giftSuccessState');
  const openGiftBtns = document.querySelectorAll('.open-gift-trigger');

  let activeGuideFile = 'assets/docs/guia-regularizacion-roer.html';
  let activeGuideTitle = 'Guía Práctica de Regularización DOM';

  const guideDetailsMap = {
    'assets/docs/guia-regularizacion-roer.html': {
      title: 'Compendio Didáctico: Resumen de Todos los Temas DOM',
      badge: '📖 Compendio Integral 2026-2027',
      subtitle: 'Accede al resumen ejecutivo que sintetiza Ley del Mono, Tasaciones Bancarias y Deslindes en un solo documento.',
      features: [
        '✓ Síntesis práctica de Ley 20.898, Tasaciones y Deslindes.',
        '✓ Matriz comparativa entre vivienda irregular vs recepcionada.',
        '✓ Hoja de ruta en 4 pasos para regularizar con Estudio ROER.'
      ],
      btnText: '👁️ Visualizar Compendio General'
    },
    'assets/docs/guia-ley-del-mono-20898.html': {
      title: 'Guía Ley del Mono 20.898 (Vigencia 2027)',
      badge: '📜 Ley 20.898 Transitoria',
      subtitle: 'Ingresa tus datos para acceder a los requisitos de superficie, avalúo fiscal y trámite simultáneo sin multas.',
      features: [
        '✓ Tramos de 90 m² (1.000 UF) y 140 m² (2.000 UF).',
        '✓ Checklist de documentos exigidos por la DOM comunal.',
        '✓ Vigencia improrrogable confirmada hasta diciembre de 2027.'
      ],
      btnText: '👁️ Visualizar Guía Ley del Mono'
    },
    'assets/docs/guia-recepcion-final-bancos.html': {
      title: 'Por qué los Bancos Exigen Recepción Final para Créditos',
      badge: '🏦 Tasación & Financiamiento',
      subtitle: 'Aprende cómo evitar que el banco rechace el crédito hipotecario o tase a valor cero las ampliaciones de tu propiedad.',
      features: [
        '✓ Por qué el tasador desestima metros sin recepción.',
        '✓ Cómo aumentar el valor comercial entre un +30% y +50%.',
        '✓ Cobertura 100% de pólizas de incendio y sismo.'
      ],
      btnText: '👁️ Visualizar Guía Financiera Bancos'
    },
    'assets/docs/guia-deslinde-vecino-oguc.html': {
      title: 'Construcción en Deslinde: Muros Cortafuego y OGUC',
      badge: '📏 Deslindes & Normativa OGUC',
      subtitle: 'Conoce los márgenes técnicos de adosamiento, alturas permitidas y muros cortafuego para regularizar sin demolición.',
      features: [
        '✓ Exigencias de muro cortafuego F-60 / F-120 y sobrepaso.',
        '✓ Porcentaje máximo de adosamiento (40%) y altura de 3,5 m.',
        '✓ Cómo evitar multas de Policía Local o denuncias de vecinos.'
      ],
      btnText: '👁️ Visualizar Guía de Deslindes'
    }
  };

  function openGiftModal(file, title) {
    activeGuideFile = file || 'assets/docs/guia-regularizacion-roer.html';
    activeGuideTitle = title || 'Guía Práctica de Regularización DOM';

    const info = guideDetailsMap[activeGuideFile] || {
      title: activeGuideTitle,
      badge: '📖 Guía Didáctica Oficial',
      subtitle: 'Ingresa tus datos para acceder inmediatamente al documento técnico interactivo con las respuestas normativas.',
      features: [
        '✓ Criterios de habitabilidad y seguridad estructural.',
        '✓ Checklist de planos y documentos requeridos en la DOM.',
        '✓ Recomendaciones de arquitectos especialistas.'
      ],
      btnText: '👁️ Visualizar Guía en Línea'
    };

    const modalTitleEl = document.querySelector('.gift-modal-title');
    if (modalTitleEl) modalTitleEl.textContent = info.title;

    const modalSubEl = document.querySelector('.gift-modal-subtitle');
    if (modalSubEl) modalSubEl.textContent = info.subtitle;

    const modalBadgeEl = document.querySelector('.gift-modal-header .chip');
    if (modalBadgeEl) modalBadgeEl.textContent = info.badge;

    const modalFeaturesEl = document.querySelector('.gift-modal-features');
    if (modalFeaturesEl && info.features) {
      modalFeaturesEl.innerHTML = info.features.map(f => `<div>${f}</div>`).join('');
    }

    const modalBtnSpan = document.querySelector('.gift-modal-submit-btn span');
    if (modalBtnSpan) modalBtnSpan.textContent = info.btnText;

    if (giftFormContainer && giftSuccessState) {
      giftFormContainer.style.display = 'block';
      giftSuccessState.style.display = 'none';
    }

    if (giftModal) {
      giftModal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeGiftModal() {
    if (giftModal) {
      giftModal.classList.remove('open');
      document.body.style.overflow = '';
    }
  }



  if (openGiftBtns) {
    openGiftBtns.forEach(btn => btn.addEventListener('click', (e) => {
      e.preventDefault();
      const file = btn.getAttribute('data-guide-file');
      const title = btn.getAttribute('data-guide-title');
      openGiftModal(file, title);
    }));
  }

  if (giftModalClose) {
    giftModalClose.addEventListener('click', closeGiftModal);
  }

  if (giftModal) {
    giftModal.addEventListener('click', (e) => {
      if (e.target === giftModal) {
        closeGiftModal();
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && giftModal.classList.contains('open')) {
        closeGiftModal();
      }
    });
  }

  // Handle Gift Form Submission
  if (giftForm) {
    giftForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nombre = document.getElementById('giftName').value.trim();
      const phone = document.getElementById('giftPhone').value.trim();
      const email = document.getElementById('giftEmail').value.trim();
      const comuna = document.getElementById('giftComuna').value;
      const paginaOrigen = window.location.pathname || '/index.html';

      // Save lead locally
      const leadData = { 
        nombre, 
        phone, 
        email, 
        comuna, 
        guia: activeGuideTitle,
        archivo: activeGuideFile,
        origen: paginaOrigen,
        fecha: new Date().toISOString() 
      };
      try {
        localStorage.setItem('roer_lead_guide', JSON.stringify(leadData));
      } catch (err) {}

      // Medición de conversión (si Meta Pixel o GA4 están configurados)
      trackRoerEvent('Lead', 'generate_lead', {
        content_name: activeGuideTitle,
        comuna: comuna,
        source_page: paginaOrigen
      });

      // Enviar notificación inmediata a Web3Forms hacia el correo de Estudio ROER
      const accessKeyInput = document.querySelector('#giftLeadForm input[name="access_key"]') || document.querySelector('#contactForm input[name="access_key"]');
      const accessKey = accessKeyInput ? accessKeyInput.value : '';

      if (accessKey) {
        fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            access_key: accessKey,
            subject: `🎁 ¡Nuevo Prospecto: Descarga de Guía (${comuna})!`,
            from_name: 'Web Estudio ROER (Lead Guía)',
            Nombre: nombre,
            Telefono: phone || 'No ingresado (opcional)',
            Email: email,
            Comuna: comuna,
            Guia_Descargada: activeGuideTitle,
            Pagina_Origen: paginaOrigen,
            Fecha: new Date().toLocaleString('es-CL')
          })
        }).catch(err => {
          console.warn('Aviso Web3Forms:', err);
        });
      }

      // Enviar prospecto a Google Sheets y activar secuencia de 4 correos
      const sheetsWebhookUrl = 'https://script.google.com/macros/s/AKfycbxp1W3oSkpv7WoefhQV_UUqoJpTHp339vsSXpZsicQLgOQ4G7unP5CI5E-7Poyz1KYhvA/exec';
      fetch(sheetsWebhookUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(leadData)
      }).catch(err => {
        console.warn('Aviso Google Sheets:', err);
      });

      // Switch to success view
      if (giftFormContainer && giftSuccessState) {
        giftFormContainer.style.display = 'none';
        giftSuccessState.style.display = 'block';

        const userNameDisplay = document.getElementById('giftUserNameDisplay');
        if (userNameDisplay) userNameDisplay.textContent = nombre;

        // Actualizar botón de descarga directa en modal de éxito
        const directGuideBtn = giftSuccessState.querySelector('a[href*="guia"]');
        if (directGuideBtn) {
          directGuideBtn.href = activeGuideFile;
        }

        // Auto open guide doc after 1s or direct link
        setTimeout(() => {
          window.open(activeGuideFile, '_blank');
        }, 1200);

        // Prepare WhatsApp link
        const wspGuideBtn = document.getElementById('giftWspConfirmBtn');
        if (wspGuideBtn) {
          const msg = encodeURIComponent(`Hola Estudio ROER! Acabo de descargar la "${activeGuideTitle}" en su web. Mi nombre es ${nombre} de la comuna de ${comuna}.`);
          wspGuideBtn.href = `https://wa.me/56950196861?text=${msg}`;
        }
      }
    });
  }

  // Contact Form (Web3Forms)
  const contactForm = document.getElementById('contactForm');
  const contactStatus = document.getElementById('contactFormStatus');

  function showContactStatus(message, ok) {
    if (!contactStatus) return;
    contactStatus.style.display = 'block';
    contactStatus.textContent = message;
    contactStatus.style.background = ok ? '#f0fdf4' : '#fef2f2';
    contactStatus.style.color = ok ? '#15803d' : '#b91c1c';
    contactStatus.style.border = ok ? '1px solid #bbf7d0' : '1px solid #fecaca';
  }

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const btnLabel = submitBtn ? submitBtn.querySelector('span') : null;
      const originalLabel = btnLabel ? btnLabel.textContent : '';

      if (btnLabel) btnLabel.textContent = 'Enviando...';

      // Si se prueba en local (file://), redirigir directamente a gracias.html para ver la experiencia
      if (window.location.protocol === 'file:') {
        e.preventDefault();
        window.location.href = 'gracias.html';
        return;
      }

      e.preventDefault();
      if (submitBtn) submitBtn.disabled = true;

      try {
        const response = await fetch(contactForm.action, {
          method: 'POST',
          headers: { 'Accept': 'application/json' },
          body: new FormData(contactForm)
        });
        const result = await response.json();

        if (response.ok && result.success) {
          trackRoerEvent('Lead', 'contact_form_submit', { source: 'contacto_html' });
          window.location.href = 'gracias.html';
        } else {
          // Si la API requiere envío nativo, enviar formulario estándar
          contactForm.submit();
        }
      } catch (err) {
        // En caso de bloqueo de fetch o red, fallback a envío estándar
        contactForm.submit();
      }
    });
  }

  // Calculator Logic
  const calcComuna = document.getElementById('calcComuna');
  const calcTipo = document.getElementById('calcTipo');
  const calcM2 = document.getElementById('calcM2');
  const calcPriceDisplay = document.getElementById('calcPriceDisplay');
  const calcTimeDisplay = document.getElementById('calcTimeDisplay');
  const calcWspBtn = document.getElementById('calcWspBtn');

  function updateEstimate() {
    if (!calcM2 || !calcTipo || !calcPriceDisplay) return;
    const m2 = Math.max(1, parseFloat(calcM2.value) || 70);
    const tipo = calcTipo.value;
    const comuna = calcComuna ? calcComuna.value : 'San Bernardo';
    const valorUF_CLP = 39500; // Valor referencial actualizado de la UF

    let baseUF = 13.0;
    let weeks = '4 a 8 semanas';
    let tipoNombre = 'Regularización de Inmueble';

    // Fórmulas directamente proporcionales al m²:
    // El valor sube o baja continuamente con cada m² ingresado.
    if (tipo === 'ley_mono') {
      tipoNombre = 'Regularización Ley del Mono (Ley 20.898)';
      // Tasa directa: 8.5 UF base fija + 0.11 UF por cada m²
      // Ejemplos: 40 m² = 13.0 UF | 70 m² = 16.2 UF | 100 m² = 19.5 UF | 140 m² = 23.9 UF
      baseUF = 8.5 + m2 * 0.11;
      weeks = '4 a 8 semanas';
    } else if (tipo === 'ampliacion') {
      tipoNombre = 'Ampliación / Segundo Piso (Vía General LGUC)';
      // Tasa directa: 9.5 UF base fija + 0.15 UF por cada m²
      // Ejemplos: 30 m² = 14.0 UF | 50 m² = 17.0 UF | 70 m² = 20.0 UF | 100 m² = 24.5 UF
      baseUF = 9.5 + m2 * 0.15;
      weeks = '6 a 10 semanas';
    } else if (tipo === 'recepcion') {
      tipoNombre = 'Recepción Final Municipal';
      // Tasa directa: 9.0 UF base fija + 0.08 UF por cada m²
      // Ejemplos: 50 m² = 13.0 UF | 70 m² = 14.6 UF | 100 m² = 17.0 UF
      baseUF = 9.0 + m2 * 0.08;
      weeks = '4 a 6 semanas';
    } else if (tipo === 'regularizacion_comercial') {
      tipoNombre = 'Regularización Comercial / Patente';
      // Tasa directa: 12.0 UF base fija + 0.18 UF por cada m²
      // Ejemplos: 40 m² = 19.2 UF | 70 m² = 24.6 UF | 100 m² = 30.0 UF
      baseUF = 12.0 + m2 * 0.18;
      weeks = '6 a 10 semanas';
    } else if (tipo === 'obra_nueva') {
      tipoNombre = 'Permiso Obra Nueva (Casa Completa)';
      // Tasa directa: 15.0 UF base fija + 0.22 UF por cada m²
      // Ejemplos: 50 m² = 26.0 UF | 70 m² = 30.4 UF | 100 m² = 37.0 UF | 140 m² = 45.8 UF
      baseUF = 15.0 + m2 * 0.22;
      weeks = '8 a 14 semanas';
    } else if (tipo === 'subdivision') {
      tipoNombre = 'Subdivisión o Fusión de Terreno';
      // Base predial: 18.0 UF + 0.008 UF por cada m² de terreno
      baseUF = 18.0 + m2 * 0.008;
      weeks = '6 a 12 semanas';
    } else if (tipo === 'cambio_destino') {
      tipoNombre = 'Cambio de Destino Inmueble';
      // Tasa directa: 11.0 UF base fija + 0.14 UF por cada m²
      baseUF = 11.0 + m2 * 0.14;
      weeks = '5 a 8 semanas';
    } else if (tipo === 'levantamiento') {
      tipoNombre = 'Levantamiento Planimétrico As-Built';
      // Tasa directa: 8.5 UF base fija + 0.09 UF por cada m²
      baseUF = 8.5 + m2 * 0.09;
      weeks = '2 a 4 semanas';
    }

    const calcPlanos = document.getElementById('calcPlanos');
    const estadoPlanos = calcPlanos ? calcPlanos.value : 'sin_planos';
    let estadoPlanosTxt = 'Sin planos previos (levantamiento completo)';

    if (estadoPlanos === 'con_planos') {
      estadoPlanosTxt = 'Cuenta con planos aprobados previos';
    } else if (estadoPlanos === 'duda') {
      estadoPlanosTxt = 'Por confirmar / Búsqueda en archivo DOM';
    }

    // Regla de piso mínimo absoluto: nunca menos de 13.0 UF (~$513.500 CLP)
    if (baseUF < 13.0) baseUF = 13.0;

    const baseUFRedondeado = baseUF.toFixed(1);
    const montoCLP = Math.round(baseUF * valorUF_CLP);
    const montoCLPFormateado = '$' + montoCLP.toLocaleString('es-CL');

    calcPriceDisplay.textContent = `Desde ${baseUFRedondeado} UF (~${montoCLPFormateado} CLP)`;
    if (calcTimeDisplay) {
      calcTimeDisplay.textContent = `Plazo estimado DOM: ${weeks} • Honorarios referenciales certificados en visita`;
    }

    // Actualizar medidor visual y badge de superficie
    const calcM2ValueBadge = document.getElementById('calcM2ValueBadge');
    if (calcM2ValueBadge) {
      calcM2ValueBadge.textContent = `${m2} m²`;
    }

    const calcMeterBar = document.getElementById('calcMeterBar');
    const calcMeterPctLabel = document.getElementById('calcMeterPctLabel');
    if (calcMeterBar) {
      // Escala visual entre 13 UF (mínimo) y 45 UF (máximo referencial)
      const minScaleUF = 13.0;
      const maxScaleUF = 45.0;
      let pct = ((baseUF - minScaleUF) / (maxScaleUF - minScaleUF)) * 100;
      pct = Math.max(10, Math.min(100, Math.round(pct)));
      calcMeterBar.style.width = `${pct}%`;

      if (calcMeterPctLabel) {
        calcMeterPctLabel.textContent = `Nivel de Complejidad: ${pct}%`;
      }
    }
    
    let msgText = `Hola Estudio ROER! Acabo de simular un presupuesto en la web para ${comuna}: ${tipoNombre} de aprox ${m2} m². Antecedentes: ${estadoPlanosTxt}. El simulador estimó honorarios desde ${baseUFRedondeado} UF (~${montoCLPFormateado} CLP). Me gustaría coordinar la visita técnica presencial.`;
    
    const msg = encodeURIComponent(msgText);
    if (calcWspBtn) {
      calcWspBtn.href = `https://wa.me/56950196861?text=${msg}`;
    }
  }

  if (calcComuna && calcTipo && calcM2) {
    const calcM2Range = document.getElementById('calcM2Range');

    // Sincronizar input numérico con slider range
    if (calcM2Range) {
      calcM2Range.addEventListener('input', () => {
        calcM2.value = calcM2Range.value;
        updateEstimate();
      });

      calcM2.addEventListener('input', () => {
        calcM2Range.value = calcM2.value;
        updateEstimate();
      });
    } else {
      calcM2.addEventListener('input', updateEstimate);
    }

    calcComuna.addEventListener('change', updateEstimate);
    calcTipo.addEventListener('change', updateEstimate);
    
    const calcPlanos = document.getElementById('calcPlanos');
    if (calcPlanos) {
      calcPlanos.addEventListener('change', updateEstimate);
    }

    // Permitir preselección desde enlaces (ej: tarifas.html?tipo=ampliacion#simulador)
    const simParams = new URLSearchParams(window.location.search);
    const presetTipo = simParams.get('tipo');
    if (presetTipo && Array.from(calcTipo.options).some(opt => opt.value === presetTipo)) {
      calcTipo.value = presetTipo;
    }
    const presetComuna = simParams.get('comuna');
    if (presetComuna && Array.from(calcComuna.options).some(opt => opt.value === presetComuna)) {
      calcComuna.value = presetComuna;
    }

    // Botones de tarjetas de tarifas en la misma página que seleccionan tipo en simulador
    document.querySelectorAll('[data-select-tipo]').forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute('data-select-tipo');
        if (val && Array.from(calcTipo.options).some(opt => opt.value === val)) {
          calcTipo.value = val;
          updateEstimate();
        }
      });
    });

    updateEstimate();
  }

  // ==========================================================================
  // OFICINA VIRTUAL INTELIGENTE - KUMOSPACE (Mar y Jue · 18:00 a 20:30 Chile)
  // ==========================================================================
  const voCard = document.getElementById('oficina-virtual');
  const voStatusBadge = document.getElementById('voStatusBadge');
  const voStatusTitle = document.getElementById('voStatusTitle');
  const voTitle = document.getElementById('voTitle');
  const voDescription = document.getElementById('voDescription');
  const voActions = document.getElementById('voActions');
  const navOfficeDot = document.getElementById('navOfficeDot');
  const navOfficeText = document.getElementById('navOfficeText');

  function getChileSchedule() {
    try {
      const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Santiago',
        weekday: 'short',
        hour: 'numeric',
        minute: 'numeric',
        hourCycle: 'h23'
      });
      const parts = formatter.formatToParts(new Date());
      const map = {};
      parts.forEach(p => map[p.type] = p.value);
      return {
        weekday: map.weekday, // 'Tue', 'Thu', etc.
        hour: parseInt(map.hour, 10),
        minute: parseInt(map.minute, 10)
      };
    } catch (e) {
      const now = new Date();
      const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      return {
        weekday: days[now.getDay()],
        hour: now.getHours(),
        minute: now.getMinutes()
      };
    }
  }

  function isVirtualOfficeOpen() {
    // Parámetro de prueba opcional en URL: ?test_office=open o ?test_office=closed
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('test_office') === 'open') return true;
    if (urlParams.get('test_office') === 'closed') return false;

    const t = getChileSchedule();
    const isTueOrThu = (t.weekday === 'Tue' || t.weekday === 'Thu');
    const totalMinutes = t.hour * 60 + t.minute;
    // 18:00 hrs = 1080 min | 20:30 hrs = 1230 min
    return isTueOrThu && (totalMinutes >= 1080 && totalMinutes < 1230);
  }

  function updateVirtualOfficeUI() {
    const isOpen = isVirtualOfficeOpen();

    if (navOfficeDot) navOfficeDot.classList.toggle('open', isOpen);
    if (navOfficeText) navOfficeText.textContent = isOpen ? 'Oficina Virtual (En Vivo 🟢)' : 'Oficina Virtual';

    if (!voCard || !voActions) return;

    if (isOpen) {
      // Estado: EN VIVO
      voCard.classList.remove('is-closed');
      if (voStatusBadge) {
        voStatusBadge.className = 'vo-status-badge open';
        voStatusBadge.innerHTML = '<span class="vo-dot"></span><span>🟢 EN VIVO · ARQUITECTO EN LÍNEA</span>';
      }
      if (voTitle) {
        voTitle.textContent = 'El arquitecto está disponible en el despacho';
      }
      if (voDescription) {
        voDescription.textContent = 'Estamos en horario de atención. Ingresa ahora para una consulta técnica preliminar, resolver dudas de permisos o revisar tu propiedad en directo.';
      }
      voActions.innerHTML = `
        <a href="https://www.kumospace.com/estudioroer" target="_blank" rel="noopener noreferrer" class="vo-btn-live">
          <span>🏛️ Entrar a la Oficina Virtual</span>
          <span style="font-size: 1.05rem;">↗</span>
        </a>
        <a href="https://wa.me/56950196861?text=Hola%20Estudio%20ROER,%20los%20veo%20en%20l%C3%ADnea%20en%20su%20oficina%20virtual." target="_blank" rel="noopener noreferrer" class="vo-btn-secondary" style="border-color: #25D366; color: #15803d !important;">
          <span>💬 Avisar por WhatsApp</span>
        </a>
      `;

      if (navOfficeDot) navOfficeDot.classList.add('open');
      if (navOfficeText) navOfficeText.textContent = 'Oficina Virtual (En Vivo 🟢)';
    } else {
      // Estado: FUERA DE HORARIO
      voCard.classList.add('is-closed');
      if (voStatusBadge) {
        voStatusBadge.className = 'vo-status-badge closed';
        voStatusBadge.innerHTML = '<span class="vo-dot"></span><span>⚪ FUERA DE HORARIO EN VIVO</span>';
      }
      if (voTitle) {
        voTitle.textContent = 'Atención en Vivo en el Estudio';
      }
      if (voDescription) {
        voDescription.textContent = 'Nuestra atención directa en el estudio virtual es los Martes y Jueves de 18:00 a 20:30 hrs (hora de Chile). Fuera de este horario, puedes agendar una visita técnica o dejarnos tu consulta.';
      }
      voActions.innerHTML = `
        <a href="https://calendar.app.google/KHPY2PfRjG3rM1SR8" target="_blank" rel="noopener noreferrer" class="vo-btn-secondary">
          <span>📅 Agendar Visita Técnica</span>
        </a>
        <a href="https://wa.me/56950196861?text=Hola%20Estudio%20ROER,%20quisiera%20hacer%20una%20consulta%20con%20el%20arquitecto." target="_blank" rel="noopener noreferrer" class="vo-btn-secondary" style="border-color: #25D366; color: #15803d !important;">
          <span>💬 Escribir al WhatsApp</span>
        </a>
      `;

      if (navOfficeDot) navOfficeDot.classList.remove('open');
      if (navOfficeText) navOfficeText.textContent = 'Oficina Virtual';
    }
  }

  // Inicializar estado y actualizar cada 1 minuto automáticamente
  updateVirtualOfficeUI();
  setInterval(updateVirtualOfficeUI, 60000);
});

