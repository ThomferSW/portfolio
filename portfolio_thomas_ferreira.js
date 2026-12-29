    (function () {
      'use strict';

      /* -------------------------------------------------------------------
         TABLEAU DES 6 PROJETS — À PERSONNALISER DIRECTEMENT ICI
         Renseigne `image`, `gallery`, `title`, `category`, `role`, `tools`,
         `url` et `description`. Tant que `image` est vide, l'emplacement
         affiche proprement le repère `assets/projet-0X.jpg`.
         ------------------------------------------------------------------- */
      const PROJECTS = [
        {
          id: 'projet-01',
          index: '01',
          title: 'Projet 01',
          year: '2026',
          category: 'Développement web',
          role: 'À compléter',
          tools: 'À compléter',
          ratio: '16 / 10',
          offset: '-28px',
          width: '340px',
          image: '',
          gallery: ['', ''],
          url: '',
          description: 'Courte description du projet 01 à remplacer (contexte, objectif, choix techniques).',
        },
        {
          id: 'projet-02',
          index: '02',
          title: 'Projet 02',
          year: '2026',
          category: 'CSS & Accessibilité',
          role: 'À compléter',
          tools: 'À compléter',
          ratio: '4 / 5',
          offset: '30px',
          width: '250px',
          image: '',
          gallery: ['', ''],
          url: '',
          description: 'Courte description du projet 02 à remplacer (contexte, objectif, choix techniques).',
        },
        {
          id: 'projet-03',
          index: '03',
          title: 'Projet 03',
          year: '2026',
          category: 'Interface & Web',
          role: 'À compléter',
          tools: 'À compléter',
          ratio: '1 / 1',
          offset: '-16px',
          width: '285px',
          image: '',
          gallery: ['', ''],
          url: '',
          description: 'Courte description du projet 03 à remplacer (contexte, objectif, choix techniques).',
        },
        {
          id: 'projet-04',
          index: '04',
          title: 'Projet 04',
          year: '2025',
          category: 'Audiovisuel',
          role: 'À compléter',
          tools: 'À compléter',
          ratio: '3 / 4',
          offset: '24px',
          width: '245px',
          image: '',
          gallery: ['', ''],
          url: '',
          description: 'Courte description du projet 04 à remplacer (contexte, objectif, choix techniques).',
        },
        {
          id: 'projet-05',
          index: '05',
          title: 'Projet 05',
          year: '2025',
          category: 'Développement back-end',
          role: 'À compléter',
          tools: 'À compléter',
          ratio: '16 / 9',
          offset: '-22px',
          width: '360px',
          image: '',
          gallery: ['', ''],
          url: '',
          description: 'Courte description du projet 05 à remplacer (contexte, objectif, choix techniques).',
        },
        {
          id: 'projet-06',
          index: '06',
          title: 'Projet 06',
          year: '2025',
          category: 'Design & Intégration',
          role: 'À compléter',
          tools: 'À compléter',
          ratio: '4 / 5',
          offset: '18px',
          width: '250px',
          image: '',
          gallery: ['', ''],
          url: '',
          description: 'Courte description du projet 06 à remplacer (contexte, objectif, choix techniques).',
        },
      ];

      const EMAIL = 'thomas.ferreira@exemple.fr';
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const announcer = document.getElementById('sr-announcer');

      function announce(message) {
        if (!announcer) return;
        announcer.textContent = '';
        window.setTimeout(() => {
          announcer.textContent = message;
        }, 40);
      }

      /* Gestion gracieuse du portrait s'il n'est pas encore présent */
      const portraitImg = document.getElementById('portrait-img');
      const portraitWatermark = document.getElementById('portrait-watermark');
      if (portraitImg && portraitWatermark) {
        portraitImg.addEventListener('load', () => {
          portraitWatermark.classList.add('is-hidden');
        });
        portraitImg.addEventListener('error', () => {
          portraitImg.style.display = 'none';
          portraitWatermark.classList.remove('is-hidden');
        });
      }

      /* -------------------------------------------------------------------
         1. RENDU DU FILMSTRIP & DE LA VUE LISTE
         ------------------------------------------------------------------- */
      const workCount = document.getElementById('work-count');
      if (workCount) {
        workCount.textContent = `(${String(PROJECTS.length).padStart(2, '0')})`;
      }

      const filmstripTrack = document.getElementById('filmstrip-track');
      const editorialList = document.getElementById('editorial-list');
      const hoverTitleBanner = document.getElementById('hover-title-banner');
      const cursorVoir = document.getElementById('cursor-voir');

      filmstripTrack.innerHTML = PROJECTS.map((p, idx) => {
        const hasImg = Boolean(p.image);
        return `
          <article
            class="film-item"
            style="--ratio: ${p.ratio}; --y-offset: ${p.offset}; --item-w: ${p.width};"
          >
            <button
              type="button"
              class="film-btn"
              data-open-project="${idx}"
              data-title="${p.title}"
              aria-label="Ouvrir ${p.title}, ${p.category}, ${p.year}"
            >
              <div class="film-media">
                <img src="${p.image}" alt="${hasImg ? 'Aperçu de ' + p.title : ''}" loading="lazy" />
                <div class="slot-watermark ${hasImg ? 'is-hidden' : ''}" aria-hidden="true">
                  <span class="slot-index">( ${p.index} )</span>
                  <span class="slot-file">assets/projet-${p.index}.jpg</span>
                </div>
              </div>
              <div class="film-caption">
                <span class="film-title">${p.title}</span>
                <span class="film-year">( ${p.year} )</span>
              </div>
            </button>
          </article>
        `;
      }).join('');

      editorialList.innerHTML = PROJECTS.map((p, idx) => `
        <li>
          <button
            type="button"
            class="list-row-btn"
            data-open-project="${idx}"
            data-list-index="${idx}"
            aria-label="Ouvrir ${p.title}, ${p.category}, ${p.year}"
          >
            <span class="list-row-index">( ${p.index} )</span>
            <span class="list-row-title">${p.title}</span>
            <span class="list-row-meta">${p.category} — ( ${p.year} )</span>
          </button>
        </li>
      `).join('');

      /* -------------------------------------------------------------------
         2. CURSEUR "VOIR" + BANDEAU TITRE AU SURVOL
         ------------------------------------------------------------------- */
      let cursorXTo = null;
      let cursorYTo = null;
      let previewXTo = null;
      let previewYTo = null;

      function initQuickTo() {
        if (prefersReducedMotion || typeof window.gsap === 'undefined') return;
        cursorXTo = gsap.quickTo(cursorVoir, 'x', { duration: 0.22, ease: 'power3.out' });
        cursorYTo = gsap.quickTo(cursorVoir, 'y', { duration: 0.22, ease: 'power3.out' });
        previewXTo = gsap.quickTo(listPreview, 'x', { duration: 0.25, ease: 'power3.out' });
        previewYTo = gsap.quickTo(listPreview, 'y', { duration: 0.25, ease: 'power3.out' });
      }

      const listPreview = document.getElementById('list-preview');
      const listPreviewImg = document.getElementById('list-preview-img');
      const listPreviewLabel = document.getElementById('list-preview-label');
      const listPreviewIndex = document.getElementById('list-preview-index');
      const listPreviewFile = document.getElementById('list-preview-file');

      document.addEventListener('mousemove', (e) => {
        if (cursorXTo && cursorYTo) {
          cursorXTo(e.clientX);
          cursorYTo(e.clientY);
        }
        if (previewXTo && previewYTo) {
          previewXTo(e.clientX + 24);
          previewYTo(e.clientY - 70);
        }
      });

      filmstripTrack.querySelectorAll('.film-btn').forEach((btn) => {
        btn.addEventListener('mouseenter', () => {
          hoverTitleBanner.textContent = btn.getAttribute('data-title');
          hoverTitleBanner.classList.add('is-visible');
          cursorVoir.classList.add('is-visible');
          if (!prefersReducedMotion && typeof window.gsap !== 'undefined') {
            gsap.to(cursorVoir, { scale: 1, duration: 0.22, ease: 'power3.out' });
          }
        });
        btn.addEventListener('mouseleave', () => {
          hoverTitleBanner.classList.remove('is-visible');
          cursorVoir.classList.remove('is-visible');
          if (!prefersReducedMotion && typeof window.gsap !== 'undefined') {
            gsap.to(cursorVoir, { scale: 0.35, duration: 0.2, ease: 'power3.out' });
          }
        });
        btn.addEventListener('click', () => {
          openProject(Number(btn.getAttribute('data-open-project')), btn);
        });
      });

      editorialList.querySelectorAll('.list-row-btn').forEach((btn) => {
        btn.addEventListener('mouseenter', () => {
          const p = PROJECTS[Number(btn.getAttribute('data-list-index'))];
          if (!p) return;
          if (p.image) {
            listPreviewImg.src = p.image;
            listPreviewImg.style.display = 'block';
            listPreviewLabel.style.display = 'none';
          } else {
            listPreviewImg.src = '';
            listPreviewImg.style.display = 'none';
            listPreviewLabel.style.display = 'flex';
            listPreviewIndex.textContent = `( ${p.index} )`;
            listPreviewFile.textContent = `assets/projet-${p.index}.jpg`;
          }
          listPreview.classList.add('is-visible');
        });
        btn.addEventListener('mouseleave', () => {
          listPreview.classList.remove('is-visible');
        });
        btn.addEventListener('click', () => {
          openProject(Number(btn.getAttribute('data-open-project')), btn);
        });
      });

      /* -------------------------------------------------------------------
         3. SCROLL HORIZONTAL (MOLETTE + GLISSER-DÉPOSER + FLÈCHES)
         ------------------------------------------------------------------- */
      const filmstripViewport = document.getElementById('filmstrip-viewport');
      let targetScrollLeft = filmstripViewport.scrollLeft;
      const scrollFilmstripTo = !prefersReducedMotion && typeof window.gsap !== 'undefined'
        ? gsap.quickTo(filmstripViewport, 'scrollLeft', { duration: 0.65, ease: 'power3.out' })
        : null;

      function scrollFilmstripBy(distance) {
        const maxScroll = filmstripViewport.scrollWidth - filmstripViewport.clientWidth;
        targetScrollLeft = Math.max(0, Math.min(maxScroll, targetScrollLeft + distance));
        if (scrollFilmstripTo) {
          scrollFilmstripTo(targetScrollLeft);
        } else {
          filmstripViewport.scrollLeft = targetScrollLeft;
        }
      }

      filmstripViewport.addEventListener(
        'wheel',
        (e) => {
          const distance = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY * 1.15 : e.deltaX;
          if (distance !== 0) {
            e.preventDefault();
            scrollFilmstripBy(distance);
          }
        },
        { passive: false }
      );

      let isDown = false;
      let startX = 0;
      let startScroll = 0;

      filmstripViewport.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX - filmstripViewport.offsetLeft;
        startScroll = filmstripViewport.scrollLeft;
        targetScrollLeft = startScroll;
        if (scrollFilmstripTo) gsap.killTweensOf(filmstripViewport, 'scrollLeft');
        filmstripViewport.classList.add('is-dragging');
      });

      window.addEventListener('mouseup', () => {
        isDown = false;
        filmstripViewport.classList.remove('is-dragging');
      });

      filmstripViewport.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        const x = e.pageX - filmstripViewport.offsetLeft;
        targetScrollLeft = startScroll - (x - startX) * 1.2;
        filmstripViewport.scrollLeft = targetScrollLeft;
      });

      /* -------------------------------------------------------------------
         4. BASCULE PARCOURS HORIZONTAL / VUE LISTE
         ------------------------------------------------------------------- */
      const stage = document.getElementById('scene-principale');
      const toggleViewBtn = document.getElementById('toggle-view');
      const backToFilmstripBtn = document.getElementById('back-to-filmstrip');
      const listView = document.getElementById('list-view');
      const modeHint = document.getElementById('mode-hint');
      let isListMode = false;

      function setListMode(active) {
        isListMode = active;
        stage.classList.toggle('is-list-mode', active);
        listView.classList.toggle('is-active', active);
        toggleViewBtn.setAttribute('aria-pressed', String(active));
        toggleViewBtn.textContent = active ? 'Vue galerie' : 'Vue liste';
        modeHint.style.visibility = active ? 'hidden' : 'visible';
        hoverTitleBanner.classList.remove('is-visible');
        cursorVoir.classList.remove('is-visible');
        listPreview.classList.remove('is-visible');
        announce(active ? 'Vue liste des projets affichée.' : 'Parcours horizontal des projets affiché.');
      }

      toggleViewBtn.addEventListener('click', () => setListMode(!isListMode));
      backToFilmstripBtn.addEventListener('click', () => setListMode(false));

      /* -------------------------------------------------------------------
         5. RIDEAU DE TRANSITION BLEU COBALT PUIS NOIR MAT (GSAP clipPath)
         ------------------------------------------------------------------- */
      const curtainBlue = document.getElementById('curtain-blue');
      const curtainDark = document.getElementById('curtain-dark');

      function runCurtain(onMid) {
        if (prefersReducedMotion || typeof window.gsap === 'undefined') {
          onMid();
          return;
        }
        const tl = gsap.timeline();
        tl.set([curtainBlue, curtainDark], { clipPath: 'inset(0 100% 0 0)' })
          .to(curtainBlue, { clipPath: 'inset(0 0% 0 0)', duration: 0.28, ease: 'power3.inOut' })
          .to(curtainDark, { clipPath: 'inset(0 0% 0 0)', duration: 0.26, ease: 'power3.inOut' }, '-=0.14')
          .add(onMid)
          .to(curtainDark, { clipPath: 'inset(0 0% 0 100%)', duration: 0.3, ease: 'power3.inOut' })
          .to(curtainBlue, { clipPath: 'inset(0 0% 0 100%)', duration: 0.28, ease: 'power3.inOut' }, '-=0.18');
      }

      /* -------------------------------------------------------------------
         6. OVERLAYS PROJET & À PROPOS (Focus trap, Échap, flèches clavier)
         ------------------------------------------------------------------- */
      const projectOverlay = document.getElementById('project-overlay');
      const aboutOverlay = document.getElementById('about-overlay');
      const navWork = document.getElementById('nav-work');
      const navAbout = document.getElementById('nav-about');
      const navHome = document.getElementById('nav-home');

      let activeProjectIndex = -1;
      let lastTrigger = null;

      function trapFocus(overlayEl, event) {
        if (event.key !== 'Tab') return;
        const focusables = overlayEl.querySelectorAll(
          'button, [href], input, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }

      function populateProject(index) {
        const p = PROJECTS[index];
        if (!p) return;
        activeProjectIndex = index;

        document.getElementById('detail-counter').textContent = `( ${p.index} / ${String(PROJECTS.length).padStart(2, '0')} )`;
        document.getElementById('detail-title').textContent = p.title;
        document.getElementById('detail-year').textContent = `( ${p.year} )`;
        document.getElementById('detail-category').textContent = p.category || '—';
        document.getElementById('detail-role').textContent = p.role || '—';
        document.getElementById('detail-tools').textContent = p.tools || '—';
        document.getElementById('detail-desc').textContent = p.description || '';

        const urlEl = document.getElementById('detail-url');
        urlEl.innerHTML = p.url
          ? `<a href="${p.url}" target="_blank" rel="noopener noreferrer" class="u-link">Voir en ligne ↗</a>`
          : '—';

        const makeSlot = (src, label, file) => `
          <div class="detail-media">
            <img src="${src}" alt="${src ? label : ''}" loading="lazy" />
            <div class="slot-watermark ${src ? 'is-hidden' : ''}" aria-hidden="true">
              <span class="slot-index">${label}</span>
              <span class="slot-file">${file}</span>
            </div>
          </div>
        `;

        const secondary = (p.gallery || ['', '']).slice(0, 2);
        document.getElementById('detail-gallery').innerHTML = `
          ${makeSlot(p.image, `( ${p.index} )`, `assets/projet-${p.index}.jpg`)}
          <div class="detail-gallery-pair">
            ${makeSlot(secondary[0] || '', `( ${p.index}a )`, `assets/projet-${p.index}-2.jpg`)}
            ${makeSlot(secondary[1] || '', `( ${p.index}b )`, `assets/projet-${p.index}-3.jpg`)}
          </div>
        `;

        projectOverlay.scrollTop = 0;
        announce(`Projet ouvert : ${p.title}, ${p.year}.`);
      }

      function openProject(index, trigger) {
        lastTrigger = trigger || document.activeElement;
        runCurtain(() => {
          aboutOverlay.classList.remove('is-open');
          populateProject(index);
          projectOverlay.classList.add('is-open');
          hoverTitleBanner.classList.remove('is-visible');
          cursorVoir.classList.remove('is-visible');
          listPreview.classList.remove('is-visible');
          document.getElementById('project-close').focus();
        });
      }

      function closeOverlays() {
        const wasOpen =
          projectOverlay.classList.contains('is-open') || aboutOverlay.classList.contains('is-open');
        if (!wasOpen) return;

        runCurtain(() => {
          projectOverlay.classList.remove('is-open');
          aboutOverlay.classList.remove('is-open');
          navWork.setAttribute('aria-current', 'true');
          navAbout.setAttribute('aria-current', 'false');
          if (lastTrigger && typeof lastTrigger.focus === 'function') {
            lastTrigger.focus();
          }
          announce('Retour à la galerie principale.');
        });
      }

      function openAbout() {
        if (aboutOverlay.classList.contains('is-open')) return;
        lastTrigger = navAbout;
        runCurtain(() => {
          projectOverlay.classList.remove('is-open');
          aboutOverlay.classList.add('is-open');
          aboutOverlay.scrollTop = 0;
          navWork.setAttribute('aria-current', 'false');
          navAbout.setAttribute('aria-current', 'true');
          document.getElementById('about-close').focus();
          announce('Page À propos ouverte.');
        });
      }

      document.getElementById('project-close').addEventListener('click', closeOverlays);
      document.getElementById('about-close').addEventListener('click', closeOverlays);
      navAbout.addEventListener('click', openAbout);
      navWork.addEventListener('click', closeOverlays);
      navHome.addEventListener('click', (e) => {
        if (projectOverlay.classList.contains('is-open') || aboutOverlay.classList.contains('is-open')) {
          e.preventDefault();
          closeOverlays();
        }
      });

      const prevProject = () => populateProject((activeProjectIndex - 1 + PROJECTS.length) % PROJECTS.length);
      const nextProject = () => populateProject((activeProjectIndex + 1) % PROJECTS.length);

      document.getElementById('project-prev-top').addEventListener('click', prevProject);
      document.getElementById('project-prev-bottom').addEventListener('click', prevProject);
      document.getElementById('project-next-top').addEventListener('click', nextProject);
      document.getElementById('project-next-bottom').addEventListener('click', nextProject);

      document.addEventListener('keydown', (e) => {
        if (projectOverlay.classList.contains('is-open')) {
          if (e.key === 'Escape') closeOverlays();
          else if (e.key === 'ArrowLeft') prevProject();
          else if (e.key === 'ArrowRight') nextProject();
          else trapFocus(projectOverlay, e);
          return;
        }
        if (aboutOverlay.classList.contains('is-open')) {
          if (e.key === 'Escape') closeOverlays();
          else trapFocus(aboutOverlay, e);
          return;
        }
        if (!isListMode && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
          scrollFilmstripBy(e.key === 'ArrowRight' ? 180 : -180);
        }
      });

      /* -------------------------------------------------------------------
         7. COPIE DE L'ADRESSE E-MAIL (aria-live)
         ------------------------------------------------------------------- */
      const copyEmailBtn = document.getElementById('copy-email');
      const copyNote = document.getElementById('copy-note');

      copyEmailBtn.addEventListener('click', () => {
        const ta = document.createElement('textarea');
        ta.value = EMAIL;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand('copy');
          copyNote.classList.add('is-visible');
          window.setTimeout(() => copyNote.classList.remove('is-visible'), 2000);
          announce(`Adresse e-mail ${EMAIL} copiée.`);
        } catch (err) {
          announce('Impossible de copier automatiquement l’adresse e-mail.');
        } finally {
          document.body.removeChild(ta);
        }
      });

      /* -------------------------------------------------------------------
         8. INTRO RIDEAU GSAP + PARALLAXE TYPOGRAPHIQUE 2D
         ------------------------------------------------------------------- */
      const introCurtain = document.getElementById('intro-curtain');
      const introEnter = document.getElementById('intro-enter');

      function closeIntro() {
        if (introCurtain.classList.contains('is-done')) return;
        if (prefersReducedMotion || typeof window.gsap === 'undefined') {
          introCurtain.classList.add('is-done');
          return;
        }
        gsap.to(introCurtain, {
          yPercent: -100,
          duration: 0.75,
          ease: 'power4.inOut',
          onComplete: () => introCurtain.classList.add('is-done'),
        });
      }

      introEnter.addEventListener('click', closeIntro);

      window.addEventListener('load', () => {
        if (prefersReducedMotion || typeof window.gsap === 'undefined') {
          introCurtain.classList.add('is-done');
          return;
        }

        initQuickTo();

        // Ouverture automatique fluide de l'intro après un court instant
        window.setTimeout(closeIntro, 1300);

        // Léger mouvement parallaxe 2D au déplacement de la souris sur la typographie
        const l1 = gsap.quickTo('#typo-l1', 'x', { duration: 0.8, ease: 'power3.out' });
        const l2 = gsap.quickTo('#typo-l2', 'x', { duration: 0.9, ease: 'power3.out' });
        const l3 = gsap.quickTo('#typo-l3', 'x', { duration: 0.8, ease: 'power3.out' });

        document.addEventListener('mousemove', (e) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          l1(nx * 24);
          l2(nx * -34);
          l3(nx * 20);
        });
      });
    })();
