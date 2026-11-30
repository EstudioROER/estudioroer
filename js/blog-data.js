// ============================================================================
// ESTUDIO ROER - CATÁLOGO CENTRALIZADO DEL BLOG Y NOTICIAS
// ============================================================================
// CÓMO AGREGAR UNA NUEVA NOTICIA:
// 1. Duplica la plantilla en _material_offline/PLANTILLA_BLOG/_plantilla-articulo.html
//    y guárdala en la raíz del proyecto con un nombre limpio (ej: nueva-nota-2026.html).
// 2. Agrega un nuevo bloque al PRINCIPIO de ROER_BLOG_POSTS abajo.
// 3. Automáticamente aparecerá en blog.html (como destacada si es la primera)
//    y en la sección "Últimas noticias" del Inicio (index.html).
// ============================================================================

window.ROER_BLOG_CATEGORIES = [
  { id: 'all', label: 'Todos' },
  { id: 'normativa', label: 'Normativa & Leyes' },
  { id: 'impuestos', label: 'Impuestos & Plusvalía' },
  { id: 'vivienda', label: 'Construcción & Vivienda' },
  { id: 'cultura', label: 'Cultura & Arquitectura' }
];

window.ROER_BLOG_POSTS = [
  {
    slug: 'ley-del-mono-2-actualizacion-senado-2026.html',
    title: 'Ley del Mono 2.0: qué aprobó el Senado en noviembre de 2026 y qué rige hoy mientras espera el Diario Oficial',
    shortTitle: 'Ley del Mono 2.0: qué aprobó el Senado y qué rige hoy',
    excerpt: 'El Senado aprobó por unanimidad el Boletín 18.189-14 para ampliar el plazo hasta 2029 e incluir ampliaciones hechas hasta fines de 2025. Te explicamos qué falta para que sea ley y qué sirve hoy ante la DOM.',
    category: 'normativa',
    categoryLabel: 'Normativa & Leyes',
    chipClass: 'chip-blue',
    dateISO: '2026-11-30',
    dateLabel: '30 nov 2026',
    readTime: '5 min',
    image: 'assets/images/blog-ley-del-mono-2026.jpg',
    imageAlt: 'Vivienda familiar en Chile con ampliación residencial moderna y bien integrada',
    tags: ['ley del mono', '20898', 'boletin 18189', 'senado', 'diario oficial', 'regularizacion', '2029', 'dom', 'ampliacion'],
    featured: true
  },
  {
    slug: 'reavaluo-sii-2027-contribuciones-regularizacion.html',
    title: 'Reavalúo SII 2027: por qué se postergó al 1 de enero, cómo afecta tus contribuciones y qué revisar antes de regularizar',
    shortTitle: 'Reavalúo SII 2027: cómo afecta tus contribuciones y regularización',
    excerpt: 'El Reavalúo General de Bienes Raíces No Agrícolas parte el 1 de enero de 2027 y las cartas llegan en abril. Revisa cómo verificar tus metros en sii.cl y cómo se cruza con los topes de la Ley del Mono.',
    category: 'impuestos',
    categoryLabel: 'Impuestos & Plusvalía',
    chipClass: 'chip-green',
    dateISO: '2026-11-30',
    dateLabel: '30 nov 2026',
    readTime: '5 min',
    image: 'assets/images/blog-reavaluo-sii-2027.jpg',
    imageAlt: 'Planos de arquitectura y medidor láser sobre escritorio técnico frente a barrio residencial',
    tags: ['reavaluo', 'sii', 'contribuciones', 'avaluo fiscal', '2027', 'ley 21806', 'mis bienes raices', 'impuesto territorial', 'uf'],
    featured: false
  },
  {
    slug: 'decreto-68-oguc-guetos-verticales-chile.html',
    title: 'Decreto Supremo 68 y el debate por los "guetos verticales": ¿qué cambia realmente en los barrios?',
    shortTitle: 'Decreto Supremo 68 (OGUC): qué cambia en los barrios de Chile',
    excerpt: 'Entiende en palabras simples los cambios de octubre de 2026 en los cálculos de densidad cerca del Metro y avenidas, la disputa judicial y qué debes revisar en tu CIP antes de construir o vender.',
    category: 'normativa',
    categoryLabel: 'Normativa & Leyes',
    chipClass: 'chip-blue',
    dateISO: '2026-11-27',
    dateLabel: '27 nov 2026',
    readTime: '5 min',
    image: 'assets/images/blog-decreto-68-oguc.jpg',
    imageAlt: 'Contraste entre casas residenciales y edificios en altura en Santiago de Chile',
    tags: ['decreto 68', 'ds 68', 'oguc', 'guetos verticales', 'densidad', 'cip', 'plan regulador', 'minvu', 'estacionamientos'],
    featured: false
  },
  {
    slug: 'obras-urbanas-plusvalia-regularizacion-2026.html',
    title: 'Nueva Alameda, Parque Barón y Teleférico Bicentenario: cómo las obras 2026-2027 suben la plusvalía',
    shortTitle: 'Nueva Alameda, Parque Barón y Teleférico: impacto en plusvalía',
    excerpt: 'Avances reales en Santiago (ciclovía hacia Maipú), Valparaíso (apertura de Parque Barón en enero 2027) y por qué tener la Recepción Final define cuánto te tasará el banco.',
    category: 'impuestos',
    categoryLabel: 'Impuestos & Plusvalía',
    chipClass: 'chip-green',
    dateISO: '2026-11-27',
    dateLabel: '27 nov 2026',
    readTime: '5 min',
    image: 'assets/images/blog-obras-urbanas-2026.jpg',
    imageAlt: 'Parque costero renovado y paseo peatonal urbano en Chile',
    tags: ['plusvalia', 'parque baron', 'nueva alameda', 'teleferico', 'valparaiso', 'santiago', 'tasacion', 'recepcion final'],
    featured: false
  },
  {
    slug: 'plan-42k-viviendas-industrializadas-permisos-dom.html',
    title: 'Plan 42K y casas industrializadas: ¿necesitan permiso de edificación igual que una obra tradicional?',
    shortTitle: 'Plan 42K y casas industrializadas: permisos DOM obligatorios',
    excerpt: 'Qué trae la meta de 42 mil viviendas prefabricadas al 2030 y qué trámites ante la DOM siguen siendo obligatorios para instalar sin multas ni rechazos bancarios.',
    category: 'vivienda',
    categoryLabel: 'Construcción & Vivienda',
    chipClass: 'chip-blue',
    dateISO: '2026-11-27',
    dateLabel: '27 nov 2026',
    readTime: '5 min',
    image: 'assets/images/blog-plan-42k-industrializada.jpg',
    imageAlt: 'Vivienda modular industrializada de madera y acero en montaje',
    tags: ['plan 42k', 'viviendas industrializadas', 'prefabricadas', 'modular', 'permiso edificacion', 'dom', 'construccion'],
    featured: false
  },
  {
    slug: 'arquitectura-chilena-2026-smiljan-radic-bienal.html',
    title: 'Smiljan Radić (Pritzker 2026), Premio Nacional y la tendencia de readaptar lo ya construido',
    shortTitle: 'Smiljan Radić, Bienal y la tendencia de readaptar viviendas',
    excerpt: 'Un 2026 histórico con dos Pritzker chilenos, los finalistas del Premio Aporte Urbano y el cierre de la XXIII Bienal en Concepción sobre cómo optimizar viviendas existentes.',
    category: 'cultura',
    categoryLabel: 'Cultura & Arquitectura',
    chipClass: 'chip-amber',
    dateISO: '2026-11-27',
    dateLabel: '27 nov 2026',
    readTime: '4 min',
    image: 'assets/images/blog-arquitectura-chilena-2026.jpg',
    imageAlt: 'Pabellón contemporáneo de hormigón, madera y vidrio integrado a patio patrimonial chileno',
    tags: ['smiljan radic', 'pritzker', 'bienal', 'arquitectura chilena', 'patrimonio', 'readaptacion', 'diseño'],
    featured: false
  }
];

(function () {
  function normalizeText(str) {
    return (str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderHomeLatestPosts() {
    const container = document.getElementById('homeBlogGrid');
    if (!container || !Array.isArray(window.ROER_BLOG_POSTS)) return;

    const latest = window.ROER_BLOG_POSTS.slice(0, 3);
    container.innerHTML = latest.map(post => `
      <article class="roer-blog-card">
        <a href="${escapeHtml(post.slug)}" class="roer-blog-card-media">
          <img src="${escapeHtml(post.image)}" alt="${escapeHtml(post.imageAlt)}" loading="lazy">
        </a>
        <div class="roer-blog-card-body">
          <div class="roer-blog-card-meta">
            <span class="chip ${escapeHtml(post.chipClass)}">${escapeHtml(post.categoryLabel)}</span>
            <span>${escapeHtml(post.dateLabel)} · ${escapeHtml(post.readTime)}</span>
          </div>
          <h3>
            <a href="${escapeHtml(post.slug)}">${escapeHtml(post.shortTitle || post.title)}</a>
          </h3>
          <p>${escapeHtml(post.excerpt)}</p>
          <a href="${escapeHtml(post.slug)}" class="roer-blog-card-link">Leer artículo →</a>
        </div>
      </article>
    `).join('');
  }

  function initBlogHub() {
    const featuredSlot = document.getElementById('blogFeaturedSlot');
    const gridSlot = document.getElementById('blogCardsGrid');
    const filterBar = document.getElementById('blogFilterBar');
    const searchInput = document.getElementById('blogSearchInput');
    const clearSearchBtn = document.getElementById('blogSearchClear');
    const resultsMeta = document.getElementById('blogResultsMeta');
    const emptyState = document.getElementById('blogEmptyState');
    const resetEmptyBtn = document.getElementById('blogResetEmptyBtn');

    if (!gridSlot || !Array.isArray(window.ROER_BLOG_POSTS)) return;

    const posts = window.ROER_BLOG_POSTS;
    const categories = window.ROER_BLOG_CATEGORIES || [];
    let activeCategory = 'all';
    let searchTerm = '';

    // Permitir abrir el blog filtrado por URL (?categoria=normativa o ?q=reavaluo)
    const params = new URLSearchParams(window.location.search);
    if (params.get('categoria')) {
      const requested = params.get('categoria');
      if (categories.some(c => c.id === requested)) {
        activeCategory = requested;
      }
    }
    if (params.get('q') && searchInput) {
      searchTerm = params.get('q');
      searchInput.value = searchTerm;
    }

    // Construir botones de categoría con conteo real
    if (filterBar && categories.length) {
      filterBar.innerHTML = categories.map(cat => {
        const count = cat.id === 'all'
          ? posts.length
          : posts.filter(p => p.category === cat.id).length;
        const isActive = cat.id === activeCategory;
        return `<button type="button" class="roer-filter-btn${isActive ? ' active' : ''}" data-filter="${escapeHtml(cat.id)}" aria-pressed="${isActive ? 'true' : 'false'}">${escapeHtml(cat.label)} (${count})</button>`;
      }).join('');

      filterBar.querySelectorAll('.roer-filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          activeCategory = btn.dataset.filter;
          filterBar.querySelectorAll('.roer-filter-btn').forEach(b => {
            const on = b === btn;
            b.classList.toggle('active', on);
            b.setAttribute('aria-pressed', on ? 'true' : 'false');
          });
          render();
        });
      });
    }

    function render() {
      const queryNorm = normalizeText(searchTerm.trim());
      if (clearSearchBtn) {
        clearSearchBtn.style.display = queryNorm ? 'inline-flex' : 'none';
      }

      const filtered = posts.filter(post => {
        const matchesCat = activeCategory === 'all' || post.category === activeCategory;
        if (!matchesCat) return false;
        if (!queryNorm) return true;
        const haystack = normalizeText([
          post.title,
          post.shortTitle,
          post.excerpt,
          post.categoryLabel,
          (post.tags || []).join(' ')
        ].join(' '));
        return haystack.includes(queryNorm);
      });

      if (resultsMeta) {
        if (queryNorm || activeCategory !== 'all') {
          resultsMeta.textContent = `Mostrando ${filtered.length} de ${posts.length} artículos`;
        } else {
          resultsMeta.textContent = `${posts.length} artículos publicados · Actualizado noviembre 2026`;
        }
      }

      if (filtered.length === 0) {
        if (featuredSlot) featuredSlot.innerHTML = '';
        gridSlot.innerHTML = '';
        if (emptyState) emptyState.style.display = 'block';
        return;
      }

      if (emptyState) emptyState.style.display = 'none';

      // Mostrar artículo destacado solo cuando está en "Todos" y sin búsqueda activa
      const showFeatured = activeCategory === 'all' && !queryNorm && featuredSlot;
      let gridPosts = filtered;

      if (showFeatured) {
        const featured = filtered.find(p => p.featured) || filtered[0];
        gridPosts = filtered.filter(p => p.slug !== featured.slug);
        featuredSlot.innerHTML = `
          <article class="roer-blog-featured">
            <a href="${escapeHtml(featured.slug)}" class="roer-blog-featured-media">
              <img src="${escapeHtml(featured.image)}" alt="${escapeHtml(featured.imageAlt)}">
            </a>
            <div class="roer-blog-featured-content">
              <div class="roer-blog-card-meta">
                <span class="chip ${escapeHtml(featured.chipClass)}">${escapeHtml(featured.categoryLabel)}</span>
                <span>${escapeHtml(featured.dateLabel)} · ${escapeHtml(featured.readTime)}</span>
              </div>
              <h2>
                <a href="${escapeHtml(featured.slug)}">${escapeHtml(featured.title)}</a>
              </h2>
              <p>${escapeHtml(featured.excerpt)}</p>
              <a href="${escapeHtml(featured.slug)}" class="btn-pill btn-dark">
                <span>Leer artículo completo</span>
                <span class="btn-arrow">→</span>
              </a>
            </div>
          </article>
        `;
      } else if (featuredSlot) {
        featuredSlot.innerHTML = '';
      }

      gridSlot.innerHTML = gridPosts.map(post => `
        <article class="roer-blog-card">
          <a href="${escapeHtml(post.slug)}" class="roer-blog-card-media">
            <img src="${escapeHtml(post.image)}" alt="${escapeHtml(post.imageAlt)}" loading="lazy">
          </a>
          <div class="roer-blog-card-body">
            <div class="roer-blog-card-meta">
              <span class="chip ${escapeHtml(post.chipClass)}">${escapeHtml(post.categoryLabel)}</span>
              <span>${escapeHtml(post.dateLabel)} · ${escapeHtml(post.readTime)}</span>
            </div>
            <h3>
              <a href="${escapeHtml(post.slug)}">${escapeHtml(post.title)}</a>
            </h3>
            <p>${escapeHtml(post.excerpt)}</p>
            <a href="${escapeHtml(post.slug)}" class="roer-blog-card-link">Leer artículo →</a>
          </div>
        </article>
      `).join('');
    }

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        searchTerm = searchInput.value;
        render();
      });
    }

    if (clearSearchBtn) {
      clearSearchBtn.addEventListener('click', () => {
        searchTerm = '';
        if (searchInput) {
          searchInput.value = '';
          searchInput.focus();
        }
        render();
      });
    }

    if (resetEmptyBtn) {
      resetEmptyBtn.addEventListener('click', () => {
        activeCategory = 'all';
        searchTerm = '';
        if (searchInput) searchInput.value = '';
        if (filterBar) {
          filterBar.querySelectorAll('.roer-filter-btn').forEach(b => {
            const on = b.dataset.filter === 'all';
            b.classList.toggle('active', on);
            b.setAttribute('aria-pressed', on ? 'true' : 'false');
          });
        }
        render();
      });
    }

    render();
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderHomeLatestPosts();
    initBlogHub();
  });
})();
