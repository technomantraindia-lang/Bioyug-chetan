document.addEventListener('DOMContentLoaded', () => {
  [
    initHeaderNavigation,
    initHeroSustainabilityJourney,
    initProductSpecsModal,
    initScrollSectionReveals,
    initApplicationsShowcase,
    initTestimonialsSlider,
    initEnquiryPopup,
  ].forEach((fn) => {
    try {
      fn();
    } catch (_) {
      // Prevent any page-specific section from blocking global UI
    }
  });
});

/* ==========================================================================
   1. Header Navigation & Mobile Drawer
   ========================================================================== */
function initHeaderNavigation() {
  const siteHeader = document.getElementById('siteHeader');
  const productsDropdown = document.getElementById('productsDropdown');
  const productsToggle = document.getElementById('productsToggle');
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileProductsBtn = document.getElementById('mobileProductsBtn');
  const mobileProductsMenu = document.getElementById('mobileProductsMenu');
  const navLinks = document.querySelectorAll('.main-nav .nav-link');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link[href]');
  let lastScrollY = window.scrollY;

  const handleScroll = () => {
    if (!siteHeader) return;
    const currentScrollY = window.scrollY;
    const scrollingDown = currentScrollY > lastScrollY;
    const scrollingUp = currentScrollY < lastScrollY;
    const mobileMenuIsOpen = mobileDrawer && mobileDrawer.classList.contains('is-open');

    siteHeader.classList.toggle('is-scrolled', currentScrollY > 8);

    if (currentScrollY <= 8 || scrollingUp || mobileMenuIsOpen) {
      siteHeader.classList.remove('is-hidden');
    } else if (scrollingDown && currentScrollY > siteHeader.offsetHeight) {
      siteHeader.classList.add('is-hidden');
    }

    lastScrollY = currentScrollY;
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (productsDropdown && productsToggle) {
    document.addEventListener('click', (event) => {
      if (!productsDropdown.contains(event.target)) {
        productsDropdown.classList.remove('is-open');
        productsToggle.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        productsDropdown.classList.remove('is-open');
        productsToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  if (mobileMenuToggle && mobileDrawer) {
    mobileMenuToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('is-open');
      mobileMenuToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  if (mobileProductsBtn && mobileProductsMenu) {
    mobileProductsBtn.addEventListener('click', () => {
      const isOpen = mobileProductsMenu.classList.toggle('is-open');
      mobileProductsBtn.setAttribute('aria-expanded', String(isOpen));
    });
  }

  navLinks.forEach((link) => {
    if (link === productsToggle) return;
    link.addEventListener('click', () => {
      navLinks.forEach((item) => item.classList.remove('is-active'));
      link.classList.add('is-active');
    });
  });

  mobileNavLinks.forEach((link) => {
    link.addEventListener('click', () => {
      mobileNavLinks.forEach((item) => item.classList.remove('is-active'));
      link.classList.add('is-active');
      if (mobileDrawer && mobileMenuToggle) {
        mobileDrawer.classList.remove('is-open');
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });
}

/* ==========================================================================
   2. Hero Banner: Synchronized 4-Stage Background & Curved Orbital Path
   ========================================================================== */
function initHeroSustainabilityJourney() {
  const heroSection = document.getElementById('home');
  const orbitalStage = document.getElementById('orbitalStage');
  const arcPath = document.getElementById('orbitalArcPath');
  const nodesLayer = document.getElementById('orbitalNodesLayer');
  const bgSlides = Array.from(document.querySelectorAll('.hero-bg-slide'));
  const thumbs = Array.from(document.querySelectorAll('.orbital-thumb'));
  const stageStepEl = document.getElementById('heroStageStep');
  const stageNameEl = document.getElementById('heroStageName');
  const textStageEl = document.getElementById('heroTextStage');
  const eyebrowEl = document.getElementById('heroEyebrow');
  const titleEl = document.getElementById('heroTitle');
  const subtitleEl = document.getElementById('heroSubtitle');
  const descriptionEl = document.getElementById('heroDescription');

  if (!heroSection || !orbitalStage || !arcPath || bgSlides.length !== 4 || thumbs.length !== 4) {
    return;
  }

  const STAGES = [
    {
      label: 'Fresh Biodegradable Carry Bag',
      eyebrow: 'BIOYUG • ISO 9001:2015',
      title: 'Bio-Degradable Bag Machines',
      subtitle: 'Complete Blown Film Plant Solutions',
      description:
        'Engineered in Vadodara for 100% compostable carry bags, grocery bags & garbage bags (20–100 micron) using plant-based corn-starch resins.',
      bg: 'assect/h1.png',
      thumb: 'assect/c1.png',
    },
    {
      label: 'Initial Decomposition',
      eyebrow: 'AE-2035 • AE-2040 • AE-2045 SERIES',
      title: 'Natural Breakdown Begins',
      subtitle: 'Zero Toxic Chemicals. 100% Plant-Based.',
      description:
        'Films extruded with our Groove Feed & Bio Die Head technology initiate natural microbial decomposition without artificial toxins or landfill harm.',
      bg: 'assect/h2.png',
      thumb: 'assect/c2.png',
    },
    {
      label: 'Advanced Decomposition & Fragmentation',
      eyebrow: 'PRECISION BLOWN FILM EXTRUSION',
      title: 'Seamless Fragmentation',
      subtitle: 'Up to 60 Kg/Hr High-Efficiency Output',
      description:
        'Consistent 100–712 mm film width and uniform gauge control with AE-2045 & Rotating Die options—built for lower energy and reduced carbon emissions.',
      bg: 'assect/h3.png',
      thumb: 'assect/c3.png',
    },
    {
      label: 'Natural Soil & Green Plant',
      eyebrow: '100% COMPOSTABLE PACKAGING',
      title: 'Returns Safely to Nature',
      subtitle: 'Enriching Soil for a Greener Tomorrow',
      description:
        'Decomposes naturally into fertile compost that improves soil quality—helping manufacturers switch to eco-friendly, government-approved bio bags.',
      bg: 'assect/h4.png',
      thumb: 'assect/c4.png',
    },
  ];

  // Orbital anchor positions along the curved SVG path (left-to-right)
  const SLOT_T = [0.16, 0.39, 0.62, 0.85];
  const NODE_T = [0.055, 0.275, 0.505, 0.735, 0.945];
  const SVG_VIEWBOX_W = 640;
  const SVG_VIEWBOX_H = 270;
  const INTERVAL_MS = 4000;
  const GLIDE_DURATION_MS = 950;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pathLength = arcPath.getTotalLength();

  // Shared state
  let activeStage = 0;
  let isPaused = prefersReducedMotion;
  let autoplayTimer = null;
  let animFrameId = null;
  let textSwapTimer = null;

  // Per-thumbnail animated orbital parameter along [0..1]
  // Slot 0 = active focal slot (larger, full opacity), Slots 1..3 = trailing orbital slots
  const thumbState = thumbs.map((_, index) => ({
    t: SLOT_T[index],
    scale: index === 0 ? 1.18 : 0.94,
    opacity: index === 0 ? 1 : 0.78,
  }));

  renderGlowNodes();
  applyAllTransforms();
  syncUIState(0, false);
  syncStageText(0, false);

  if (prefersReducedMotion) {
    setPausedState(true);
  }

  // Preload all 4 background images and thumbnails before starting autoplay
  preloadHeroImages(STAGES).then(() => {
    if (!isPaused) {
      startAutoplay();
    }
  });

  // Thumbnail click & keyboard handlers
  thumbs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetStage = Number(btn.dataset.stage);
      if (Number.isNaN(targetStage) || targetStage === activeStage) return;
      goToStage(targetStage);
      if (!isPaused) restartAutoplay();
    });

    btn.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        event.preventDefault();
        const next = (activeStage + 1) % STAGES.length;
        goToStage(next);
        thumbs[next].focus();
        if (!isPaused) restartAutoplay();
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        event.preventDefault();
        const prev = (activeStage - 1 + STAGES.length) % STAGES.length;
        goToStage(prev);
        thumbs[prev].focus();
        if (!isPaused) restartAutoplay();
      }
    });
  });

  // Keep timers clean when page visibility changes
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopAutoplay();
    } else if (!isPaused) {
      restartAutoplay();
    }
  });

  // Re-evaluate orbital pixel positions cleanly on container resize
  if (typeof ResizeObserver !== 'undefined') {
    const resizeObserver = new ResizeObserver(() => applyAllTransforms());
    resizeObserver.observe(orbitalStage);
  } else {
    window.addEventListener('resize', applyAllTransforms, { passive: true });
  }

  function setPausedState(paused) {
    isPaused = paused;
    heroSection.classList.toggle('is-paused', isPaused);
    if (isPaused) {
      stopAutoplay();
    } else {
      startAutoplay();
    }
  }

  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = window.setInterval(() => {
      goToStage((activeStage + 1) % STAGES.length);
    }, INTERVAL_MS);
  }

  function stopAutoplay() {
    if (autoplayTimer !== null) {
      window.clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  }

  function restartAutoplay() {
    stopAutoplay();
    startAutoplay();
  }

  function goToStage(nextStage) {
    if (nextStage === activeStage) return;
    const prevStage = activeStage;
    activeStage = nextStage;

    syncBackgroundSlides(prevStage, nextStage);
    syncUIState(nextStage, true);
    syncStageText(nextStage, true);
    animateThumbsAlongCurve(nextStage);
  }

  function syncBackgroundSlides(prevStage, nextStage) {
    bgSlides.forEach((slide, idx) => {
      slide.classList.remove('is-leaving');
      if (idx === prevStage) {
        slide.classList.remove('is-active');
        slide.classList.add('is-leaving');
      } else if (idx === nextStage) {
        // Reset scale cleanly before activating Ken Burns zoom
        const img = slide.querySelector('.hero-bg-img');
        if (img) {
          img.style.transition = 'none';
          img.style.transform = 'scale(1)';
          void img.offsetWidth;
          img.style.transition = '';
          img.style.transform = '';
        }
        slide.classList.add('is-active');
      } else {
        slide.classList.remove('is-active');
      }
    });
  }

  function syncUIState(stageIndex, updateLabels = true) {
    thumbs.forEach((btn, idx) => {
      const isActive = idx === stageIndex;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    if (updateLabels || stageStepEl || stageNameEl) {
      if (stageStepEl) stageStepEl.textContent = `Stage ${stageIndex + 1}/4`;
      if (stageNameEl) stageNameEl.textContent = STAGES[stageIndex].label;
    }
  }

  function syncStageText(stageIndex, animate = true) {
    const stage = STAGES[stageIndex];
    if (!stage || !textStageEl) return;

    const applyCopy = () => {
      if (eyebrowEl) eyebrowEl.textContent = stage.eyebrow;
      if (titleEl) titleEl.textContent = stage.title;
      if (subtitleEl) subtitleEl.textContent = stage.subtitle;
      if (descriptionEl) descriptionEl.textContent = stage.description;
    };

    if (textSwapTimer !== null) {
      window.clearTimeout(textSwapTimer);
      textSwapTimer = null;
    }

    if (!animate || prefersReducedMotion) {
      textStageEl.classList.remove('is-switching');
      applyCopy();
      return;
    }

    textStageEl.classList.add('is-switching');
    textSwapTimer = window.setTimeout(() => {
      applyCopy();
      textStageEl.classList.remove('is-switching');
      textSwapTimer = null;
    }, 240);
  }

  function animateThumbsAlongCurve(targetStage) {
    if (animFrameId !== null) {
      window.cancelAnimationFrame(animFrameId);
      animFrameId = null;
    }

    // Target slot for each thumbnail i when targetStage is active:
    // active thumbnail lands at Slot 0 (t=0.16); others follow sequentially along the arc
    const startStates = thumbState.map((s) => ({ ...s }));
    const targetSlots = thumbs.map((_, i) => (i - targetStage + STAGES.length) % STAGES.length);

    if (prefersReducedMotion) {
      targetSlots.forEach((slot, i) => {
        thumbState[i].t = SLOT_T[slot];
        thumbState[i].scale = slot === 0 ? 1.18 : 0.94;
        thumbState[i].opacity = slot === 0 ? 1 : 0.78;
      });
      applyAllTransforms();
      return;
    }

    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const rawProgress = Math.min(1, elapsed / GLIDE_DURATION_MS);
      const ease = easeInOutCubic(rawProgress);

      thumbs.forEach((_, i) => {
        const startT = startStates[i].t;
        const targetSlot = targetSlots[i];
        const endT = SLOT_T[targetSlot];
        const endScale = targetSlot === 0 ? 1.18 : 0.94;
        const endOpacity = targetSlot === 0 ? 1 : 0.78;

        // Forward wrap along curve (e.g. Slot 0 -> Slot 3):
        // smoothly exit left tail [startT -> 0.01] and re-enter smoothly from right tail [0.99 -> endT]
        const delta = endT - startT;
        if (delta > 0.35) {
          if (rawProgress < 0.45) {
            const pExit = easeInOutCubic(rawProgress / 0.45);
            thumbState[i].t = lerp(startT, 0.01, pExit);
            thumbState[i].opacity = lerp(startStates[i].opacity, 0, pExit);
            thumbState[i].scale = lerp(startStates[i].scale, 0.72, pExit);
          } else {
            const pEnter = easeInOutCubic((rawProgress - 0.45) / 0.55);
            thumbState[i].t = lerp(0.99, endT, pEnter);
            thumbState[i].opacity = lerp(0, endOpacity, pEnter);
            thumbState[i].scale = lerp(0.72, endScale, pEnter);
          }
        } else if (delta < -0.35) {
          // Reverse wrap (when clicking earlier stage): exit right tail [startT -> 0.99], enter left [0.01 -> endT]
          if (rawProgress < 0.45) {
            const pExit = easeInOutCubic(rawProgress / 0.45);
            thumbState[i].t = lerp(startT, 0.99, pExit);
            thumbState[i].opacity = lerp(startStates[i].opacity, 0, pExit);
            thumbState[i].scale = lerp(startStates[i].scale, 0.72, pExit);
          } else {
            const pEnter = easeInOutCubic((rawProgress - 0.45) / 0.55);
            thumbState[i].t = lerp(0.01, endT, pEnter);
            thumbState[i].opacity = lerp(0, endOpacity, pEnter);
            thumbState[i].scale = lerp(0.72, endScale, pEnter);
          }
        } else {
          // Direct smooth glide along the curved orbital path
          thumbState[i].t = lerp(startT, endT, ease);
          thumbState[i].scale = lerp(startStates[i].scale, endScale, ease);
          thumbState[i].opacity = lerp(startStates[i].opacity, endOpacity, ease);
        }
      });

      applyAllTransforms();

      if (rawProgress < 1) {
        animFrameId = window.requestAnimationFrame(step);
      } else {
        animFrameId = null;
      }
    };

    animFrameId = window.requestAnimationFrame(step);
  }

  function applyAllTransforms() {
    const stageWidth = orbitalStage.clientWidth;
    const stageHeight = orbitalStage.clientHeight;
    if (!stageWidth || !stageHeight) return;

    const scaleX = stageWidth / SVG_VIEWBOX_W;
    const scaleY = stageHeight / SVG_VIEWBOX_H;

    thumbs.forEach((btn, i) => {
      const clampedT = Math.max(0, Math.min(1, thumbState[i].t));
      const point = arcPath.getPointAtLength(clampedT * pathLength);
      const px = point.x * scaleX;
      const py = point.y * scaleY;

      btn.style.transform = `translate3d(${px}px, ${py}px, 0) translate(-50%, -50%) scale(${thumbState[i].scale})`;
      btn.style.opacity = String(thumbState[i].opacity);
    });
  }

  function renderGlowNodes() {
    if (!nodesLayer) return;
    nodesLayer.innerHTML = '';

    NODE_T.forEach((t, idx) => {
      const pt = arcPath.getPointAtLength(t * pathLength);
      const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');

      const outerHalo = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      outerHalo.setAttribute('cx', pt.x.toFixed(1));
      outerHalo.setAttribute('cy', pt.y.toFixed(1));
      outerHalo.setAttribute('r', '7.5');
      outerHalo.setAttribute('fill', 'rgba(150, 242, 68, 0.25)');
      outerHalo.setAttribute('class', 'orbital-node-dot');
      outerHalo.style.animationDelay = `${idx * 0.4}s`;

      const core = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      core.setAttribute('cx', pt.x.toFixed(1));
      core.setAttribute('cy', pt.y.toFixed(1));
      core.setAttribute('r', '3.6');
      core.setAttribute('fill', '#e9ffd0');
      core.setAttribute('class', 'orbital-node-dot');
      core.style.animationDelay = `${idx * 0.4}s`;

      group.appendChild(outerHalo);
      group.appendChild(core);
      nodesLayer.appendChild(group);
    });
  }
}

function preloadHeroImages(stages) {
  const urls = [];
  stages.forEach((stage) => {
    urls.push(stage.bg, stage.thumb);
  });

  const loaders = urls.map(
    (src) =>
      new Promise((resolve) => {
        const img = new Image();
        img.onload = resolve;
        img.onerror = resolve;
        img.src = src;
      })
  );

  return Promise.all(loaders);
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function lerp(start, end, t) {
  return start + (end - start) * t;
}

/* ==========================================================================
   3. Products Section: Technical Specifications Modal (Catalogue Data)
   ========================================================================== */
function initProductSpecsModal() {
  const modal = document.getElementById('productSpecModal');
  const backdrop = document.getElementById('specModalBackdrop');
  const closeBtn = document.getElementById('specModalClose');
  const titleEl = document.getElementById('specModalTitle');
  const rowsEl = document.getElementById('specModalRows');
  const quoteLink = document.getElementById('specModalQuote');
  const detailButtons = document.querySelectorAll('.product-btn[data-model]');

  if (!modal || !titleEl || !rowsEl || detailButtons.length === 0) return;
  let currentModelName = '';

  const MACHINE_SPECS = {
    'AE-2035': [
      ['Material To Be Processed', 'Bio Compostable'],
      ['Screw Dia', '35 MM'],
      ['Barrel Feed Type', 'Groove Feed'],
      ['Bag Width Range', '100 to 450 MM'],
      ['Film Thickness Range', '20 to 100 Micron'],
      ['Screen Change Type', 'Manual Candle'],
      ['Die Type', 'Stationary Die'],
      ['Winder Station Type', 'Single Attach'],
      ['Machine Connecting Load', '21 Kw ( 28 HP )'],
      ['Maximum Output', '25 to 30 Kg/Hr.'],
      ['Dimension L x W x H Approx.', '8.5 x 8.5 x 10'],
      ['Optional Attachment', 'Rotating Die Unit, Bio Die Head, Double Winder'],
    ],
    'AE-2040': [
      ['Material To Be Processed', 'Bio Compostable'],
      ['Screw Dia', '40 MM'],
      ['Barrel Feed Type', 'Groove Feed'],
      ['Bag Width Range', '150 to 600 MM'],
      ['Film Thickness Range', '20 to 100 Micron'],
      ['Screen Change Type', 'Manual Candle'],
      ['Die Type', 'Stationary Die'],
      ['Winder Station Type', 'Single Attach'],
      ['Machine Connecting Load', '29 Kw ( 39 HP )'],
      ['Maximum Output', '28 to 38 Kg/Hr.'],
      ['Dimension L x W x H Approx.', '9 x 9 x 13'],
      ['Optional Attachment', 'Rotating Die Unit, Bio Die Head, Double Winder'],
    ],
    'AE-2045': [
      ['Material To Be Processed', 'Bio Compostable'],
      ['Screw Dia', '45 MM'],
      ['Barrel Feed Type', 'Groove Feed'],
      ['Bag Width Range', '150 to 712 MM'],
      ['Film Thickness Range', '20 to 100 Micron'],
      ['Screen Change Type', 'Manual Candle'],
      ['Die Type', 'Stationary Die'],
      ['Winder Station Type', 'Single Attach'],
      ['Machine Connecting Load', '32 Kw ( 42 HP )'],
      ['Maximum Output', '25 to 60 Kg/Hr.'],
      ['Dimension L x W x H Approx.', '10 x 10 x 13'],
      ['Optional Attachment', 'Rotating Die Unit, Bio Die Head, Double Winder'],
    ],
  };

  let lastTriggerBtn = null;

  const openModal = (model, triggerBtn) => {
    const rows = MACHINE_SPECS[model];
    if (!rows) return;
    lastTriggerBtn = triggerBtn || null;
    titleEl.textContent = `Model ${model} — Blown Film Plant`;
    rowsEl.textContent = '';

    rows.forEach(([label, value]) => {
      const tr = document.createElement('tr');
      const th = document.createElement('th');
      const td = document.createElement('td');
      th.textContent = label;
      td.textContent = value;
      tr.appendChild(th);
      tr.appendChild(td);
      rowsEl.appendChild(tr);
    });

    if (quoteLink) quoteLink.dataset.preselectModel = modelName;
    currentModelName = modelName;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastTriggerBtn) {
      lastTriggerBtn.focus();
      lastTriggerBtn = null;
    }
  };

  detailButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      openModal(btn.dataset.model, btn);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (backdrop) backdrop.addEventListener('click', closeModal);
  if (quoteLink) {
    quoteLink.addEventListener('click', (e) => {
      e.preventDefault();
      const selectedModel = quoteLink.dataset.preselectModel || currentModelName;
      closeModal();
      if (typeof window.openBioyugEnquiry === 'function') {
        window.openBioyugEnquiry({ machine: selectedModel });
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  });
}

/* ==========================================================================
   4. Applications Section: Synchronized 6-Category Showcase & Scroll Reveal
   ========================================================================== */
function initApplicationsShowcase() {
  const section = document.getElementById('applications');
  const stageLayout = document.getElementById('appsStageLayout');
  const cards = Array.from(document.querySelectorAll('.app-card[data-app]'));
  const slides = Array.from(document.querySelectorAll('.apps-product-item[data-app-slide]'));
  const connLines = Array.from(document.querySelectorAll('.apps-conn-line[data-conn]'));
  const connPulse = document.getElementById('appsConnPulse');
  const connectorsSvg = document.getElementById('appsConnectors');
  const showcaseEl = section.querySelector('.apps-showcase');
  const rotatingRing = section.querySelector('.apps-rotating-ring');
  const activeNameEl = document.getElementById('appsActiveName');

  if (!section || !stageLayout || cards.length !== 6 || slides.length !== 6) {
    return;
  }

  const APP_NAMES = [
    'Shopping Bags',
    'Bag on Roll',
    'Garbage Bags',
    'Carry Bags',
    'Waste Collection Bags',
    'Grocery Bags',
  ];

  // Center endpoints matching SVG paths data-conn="0..5" (updated dynamically on layout)
  const PULSE_ENDPOINTS = [
    { x: 505, y: 195 },
    { x: 495, y: 230 },
    { x: 505, y: 265 },
    { x: 695, y: 195 },
    { x: 705, y: 230 },
    { x: 695, y: 265 },
  ];

  /**
   * Compute layout offset of an element relative to stageLayout without CSS transform skew.
   */
  function getOffsetRelativeToStage(el) {
    let x = 0;
    let y = 0;
    let node = el;
    while (node && node !== stageLayout) {
      x += node.offsetLeft || 0;
      y += node.offsetTop || 0;
      node = node.offsetParent;
    }
    return { x, y, w: el.offsetWidth, h: el.offsetHeight };
  }

  /**
   * Align all 6 connector SVG paths & active pulse cleanly to card borders and center ring.
   */
  function updateConnectorGeometry() {
    if (!connectorsSvg || !showcaseEl || !rotatingRing || window.innerWidth <= 1024) return;
    const stageW = stageLayout.clientWidth;
    const stageH = stageLayout.clientHeight;
    if (!stageW || !stageH) return;

    connectorsSvg.setAttribute('viewBox', `0 0 ${stageW} ${stageH}`);

    const showcaseBox = getOffsetRelativeToStage(showcaseEl);
    const ringStyle = window.getComputedStyle(rotatingRing);
    const ringSize = parseFloat(ringStyle.width) || 356;
    const ringTop = parseFloat(ringStyle.top) || 2;
    const ringCx = showcaseBox.x + showcaseBox.w / 2;
    const ringCy = showcaseBox.y + ringTop + ringSize / 2;
    const ringRadius = ringSize * (168 / 360);
    const angleOffsetsDeg = [-22, 0, 22, -22, 0, 22];

    cards.forEach((card, idx) => {
      const line = connLines.find((item) => Number(item.dataset.conn) === idx);
      if (!line) return;

      const box = getOffsetRelativeToStage(card);
      const isLeft = idx < 3;
      const startX = isLeft ? box.x + box.w + 2 : box.x - 2;
      const startY = box.y + box.h / 2;

      const rad = (angleOffsetsDeg[idx] * Math.PI) / 180;
      const dir = isLeft ? -1 : 1;
      const endX = ringCx + dir * ringRadius * Math.cos(rad);
      const endY = ringCy + ringRadius * Math.sin(rad);

      const dx = endX - startX;
      const c1x = startX + dx * 0.45;
      const c2x = endX - dx * 0.35;

      line.setAttribute(
        'd',
        `M ${startX.toFixed(1)},${startY.toFixed(1)} C ${c1x.toFixed(1)},${startY.toFixed(1)} ${c2x.toFixed(1)},${endY.toFixed(1)} ${endX.toFixed(1)},${endY.toFixed(1)}`
      );
      PULSE_ENDPOINTS[idx] = { x: Number(endX.toFixed(1)), y: Number(endY.toFixed(1)) };
    });

    if (connPulse && PULSE_ENDPOINTS[activeApp]) {
      connPulse.setAttribute('cx', String(PULSE_ENDPOINTS[activeApp].x));
      connPulse.setAttribute('cy', String(PULSE_ENDPOINTS[activeApp].y));
    }
  }

  const INTERVAL_MS = 3000;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let activeApp = 0;
  let autoplayTimer = null;
  let resumeTimer = null;
  let isUserHovering = false;

  // Preload all 6 center showcase transparent PNGs
  ['c1', 'c2', 'c3', 'c4', 'c5', 'c6'].forEach((name) => {
    const img = new Image();
    img.src = `assect/why/${name}.png`;
  });

  // Scroll-reveal staggered animation for left & right cards
  if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
    section.classList.add('is-visible', 'is-revealed');
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            section.classList.add('is-visible');
            window.setTimeout(() => {
              section.classList.add('is-revealed');
            }, 950);
            observer.unobserve(section);
          }
        });
      },
      { threshold: 0.16 }
    );
    observer.observe(section);
  }

  // Initialize active state & connector line geometry on load
  applyActiveApp(0, false);
  updateConnectorGeometry();

  if (typeof ResizeObserver !== 'undefined') {
    const resizeObserver = new ResizeObserver(updateConnectorGeometry);
    resizeObserver.observe(stageLayout);
  }
  window.addEventListener('resize', updateConnectorGeometry);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(updateConnectorGeometry);
  }

  if (!prefersReducedMotion) {
    startAutoplay();
  }

  // Click, hover, and keyboard interactions on all 6 category cards
  cards.forEach((card) => {
    const index = Number(card.dataset.app);

    card.addEventListener('mouseenter', () => {
      isUserHovering = true;
      stopAutoplay();
      if (!Number.isNaN(index)) applyActiveApp(index, true);
    });

    card.addEventListener('mouseleave', () => {
      isUserHovering = false;
      if (!prefersReducedMotion) scheduleResume(900);
    });

    card.addEventListener('focus', () => {
      isUserHovering = true;
      stopAutoplay();
      if (!Number.isNaN(index)) applyActiveApp(index, true);
    });

    card.addEventListener('blur', () => {
      isUserHovering = false;
      if (!prefersReducedMotion) scheduleResume(900);
    });

    card.addEventListener('click', () => {
      if (!Number.isNaN(index)) applyActiveApp(index, true);
      if (!prefersReducedMotion) {
        stopAutoplay();
        if (!isUserHovering) {
          scheduleResume(4000);
        }
      }
    });

    card.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
        event.preventDefault();
        const next = (activeApp + 1) % cards.length;
        applyActiveApp(next, true);
        cards[next].focus();
      } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
        event.preventDefault();
        const prev = (activeApp - 1 + cards.length) % cards.length;
        applyActiveApp(prev, true);
        cards[prev].focus();
      }
    });
  });

  // Pause when hovering the center showcase as well
  stageLayout.addEventListener('mouseenter', () => {
    isUserHovering = true;
    stopAutoplay();
  });

  stageLayout.addEventListener('mouseleave', () => {
    isUserHovering = false;
    if (!prefersReducedMotion) scheduleResume(800);
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopAutoplay();
    } else if (!prefersReducedMotion && !isUserHovering) {
      startAutoplay();
    }
  });

  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = window.setInterval(() => {
      applyActiveApp((activeApp + 1) % cards.length, true);
    }, INTERVAL_MS);
  }

  function stopAutoplay() {
    if (autoplayTimer !== null) {
      window.clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
    if (resumeTimer !== null) {
      window.clearTimeout(resumeTimer);
      resumeTimer = null;
    }
  }

  function scheduleResume(delayMs) {
    if (resumeTimer !== null) {
      window.clearTimeout(resumeTimer);
    }
    resumeTimer = window.setTimeout(() => {
      if (!isUserHovering && !prefersReducedMotion) {
        startAutoplay();
      }
      resumeTimer = null;
    }, delayMs);
  }

  function applyActiveApp(nextIndex, animateTransition = true) {
    if (nextIndex === activeApp && animateTransition) return;
    const prevIndex = activeApp;
    activeApp = nextIndex;

    cards.forEach((btn, idx) => {
      const isActive = idx === nextIndex;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    slides.forEach((slide, idx) => {
      slide.classList.remove('is-leaving');
      if (animateTransition && idx === prevIndex && prevIndex !== nextIndex) {
        slide.classList.remove('is-active');
        slide.classList.add('is-leaving');
      } else if (idx === nextIndex) {
        slide.classList.add('is-active');
      } else {
        slide.classList.remove('is-active');
      }
    });

    connLines.forEach((line) => {
      const connIdx = Number(line.dataset.conn);
      line.classList.toggle('is-active', connIdx === nextIndex);
    });

    if (connPulse && PULSE_ENDPOINTS[nextIndex]) {
      connPulse.setAttribute('cx', String(PULSE_ENDPOINTS[nextIndex].x));
      connPulse.setAttribute('cy', String(PULSE_ENDPOINTS[nextIndex].y));
    }

    if (activeNameEl && APP_NAMES[nextIndex]) {
      activeNameEl.textContent = APP_NAMES[nextIndex];
    }
  }
}

/* ==========================================================================
   5. Client Testimonials Section: Seamless Infinite Circular Carousel
   ========================================================================== */
function initTestimonialsSlider() {
  const carousel = document.getElementById('testiCarousel');
  const viewport = document.getElementById('testiViewport');
  const track = document.getElementById('testiTrack');
  const prevBtn = document.getElementById('testiPrevBtn');
  const nextBtn = document.getElementById('testiNextBtn');
  const dotsWrap = document.getElementById('testiDots');

  if (!carousel || !viewport || !track) return;

  const originalCards = Array.from(track.querySelectorAll('.testi-card'));
  const total = originalCards.length;
  if (total === 0) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const INTERVAL_MS = 4500;
  const CLONE_COUNT = Math.min(total, 4);

  // Clone trailing cards to the start & leading cards to the end for seamless loop + edge peeks
  const headClones = originalCards.slice(-CLONE_COUNT).map((card) => {
    const clone = card.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    return clone;
  });
  const tailClones = originalCards.slice(0, CLONE_COUNT).map((card) => {
    const clone = card.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    return clone;
  });

  headClones.reverse().forEach((clone) => track.insertBefore(clone, track.firstChild));
  tailClones.forEach((clone) => track.appendChild(clone));

  const allCards = Array.from(track.querySelectorAll('.testi-card'));
  let trackIndex = CLONE_COUNT; // Starts at first real card with left & right peeks already filled
  let timer = null;
  let isHovering = false;

  function getLogicalIndex(idx = trackIndex) {
    return (((idx - CLONE_COUNT) % total) + total) % total;
  }

  function buildDots() {
    if (!dotsWrap) return;
    dotsWrap.innerHTML = '';
    for (let i = 0; i < total; i += 1) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'testi-dot';
      btn.setAttribute('aria-label', `Show testimonial ${i + 1}`);
      btn.addEventListener('click', () => {
        goToLogical(i);
        restartAutoplay();
      });
      dotsWrap.appendChild(btn);
    }
  }

  function applyTransform(animate = true) {
    const gap = parseFloat(window.getComputedStyle(track).gap) || 24;
    const cardW = allCards[0].offsetWidth;
    const offsetPx = trackIndex * (cardW + gap);

    if (!animate || prefersReducedMotion) {
      track.style.transition = 'none';
      track.style.transform = `translate3d(-${offsetPx}px, 0, 0)`;
      void track.offsetWidth;
      track.style.transition = '';
    } else {
      track.style.transform = `translate3d(-${offsetPx}px, 0, 0)`;
    }

    if (dotsWrap) {
      const activeDot = getLogicalIndex();
      Array.from(dotsWrap.children).forEach((dot, idx) => {
        dot.classList.toggle('is-active', idx === activeDot);
      });
    }
  }

  function normalizeBoundary() {
    if (trackIndex >= CLONE_COUNT + total) {
      trackIndex = CLONE_COUNT + getLogicalIndex(trackIndex);
      applyTransform(false);
    } else if (trackIndex < CLONE_COUNT) {
      trackIndex = CLONE_COUNT + getLogicalIndex(trackIndex);
      applyTransform(false);
    }
  }

  function step(delta) {
    normalizeBoundary();
    trackIndex += delta;
    applyTransform(true);
  }

  function goToLogical(logicalIdx) {
    normalizeBoundary();
    trackIndex = CLONE_COUNT + logicalIdx;
    applyTransform(true);
  }

  track.addEventListener('transitionend', (e) => {
    if (e.target !== track || e.propertyName !== 'transform') return;
    normalizeBoundary();
  });

  function handleResize() {
    applyTransform(false);
  }

  function startAutoplay() {
    if (prefersReducedMotion) return;
    stopAutoplay();
    timer = window.setInterval(() => {
      step(1);
    }, INTERVAL_MS);
  }

  function stopAutoplay() {
    if (timer !== null) {
      window.clearInterval(timer);
      timer = null;
    }
  }

  function restartAutoplay() {
    if (!isHovering) startAutoplay();
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      step(-1);
      restartAutoplay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      step(1);
      restartAutoplay();
    });
  }

  carousel.addEventListener('mouseenter', () => {
    isHovering = true;
    stopAutoplay();
  });

  carousel.addEventListener('mouseleave', () => {
    isHovering = false;
    startAutoplay();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopAutoplay();
    else if (!isHovering) startAutoplay();
  });

  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(handleResize);
    ro.observe(viewport);
  } else {
    window.addEventListener('resize', handleResize);
  }

  buildDots();
  applyTransform(false);
  startAutoplay();
}

/* ==========================================================================
   6. Scroll-Triggered Directional Section Animations (#products & #why-choose)
   ========================================================================== */
function observeSectionReveal(sectionId, readyClass, settleDelayMs) {
  const section = document.getElementById(sectionId);
  if (!section) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
    section.classList.add('is-in-view', 'is-settled');
    return;
  }

  section.classList.add(readyClass);

  let settleTimer = null;

  const triggerEntrance = () => {
    if (section.classList.contains('is-in-view')) return;
    window.requestAnimationFrame(() => {
      section.classList.add('is-in-view');
      settleTimer = window.setTimeout(() => {
        section.classList.add('is-settled');
      }, settleDelayMs);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.18) {
          triggerEntrance();
          observer.unobserve(section);
        }
      });
    },
    {
      threshold: [0.18],
      rootMargin: '0px 0px -60px 0px',
    }
  );

  observer.observe(section);

  window.addEventListener('beforeunload', () => {
    if (settleTimer !== null) window.clearTimeout(settleTimer);
  });
}

function initScrollSectionReveals() {
  observeSectionReveal('products', 'products-scroll-ready', 1100);
  observeSectionReveal('why-choose', 'why-scroll-ready', 1250);
}

/* ==========================================================================
   7. Global Quick Enquiry Popup Modal & Floating Enquire Trigger
   ========================================================================== */
function initEnquiryPopup() {
  const modalWrapper = document.createElement('div');
  modalWrapper.innerHTML = `
    <a href="https://wa.me/919033535390" target="_blank" rel="noopener noreferrer" class="floating-whatsapp-btn" id="floatingWhatsappBtn" aria-label="Chat on WhatsApp" title="Chat on WhatsApp">
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.02c-.24.68-1.42 1.3-1.97 1.38-.5.07-1.14.1-1.84-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.28-5.06-4.48-.15-.2-1.21-1.61-1.21-3.07s.76-2.18 1.03-2.48c.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.24.59.83 2.04.9 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.64-.07.18-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.96.3.15.5.22.57.35.07.12.07.72-.17 1.4z" />
      </svg>
    </a>

    <div class="enquiry-modal" id="enquiryModal" role="dialog" aria-modal="true" aria-labelledby="enquiryModalTitle" hidden>
      <div class="enquiry-modal-backdrop" id="enquiryModalBackdrop"></div>
      <div class="enquiry-modal-dialog">
        <span class="enquiry-bracket enquiry-bracket--tr" aria-hidden="true"></span>
        <span class="enquiry-bracket enquiry-bracket--bl" aria-hidden="true"></span>

        <div class="enquiry-card">
          <button type="button" class="enquiry-close" id="enquiryModalClose" aria-label="Close enquiry popup">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>

          <div class="enquiry-head">
            <span class="enquiry-badge" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
              </svg>
            </span>
            <div>
              <h2 class="enquiry-title" id="enquiryModalTitle">Product / Project Enquiry</h2>
              <p class="enquiry-sub">
                Share your requirement and our team will get back to you with the right solution.
              </p>
            </div>
          </div>

          <form id="enquiryPopupForm" novalidate>
            <div class="enquiry-form-grid">
              <!-- Your Name * -->
              <div class="enquiry-field">
                <span class="enquiry-field-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                  </svg>
                </span>
                <input type="text" id="eqName" name="name" placeholder="Your Name *" required aria-label="Your Name" />
              </div>

              <!-- Company Name * -->
              <div class="enquiry-field">
                <span class="enquiry-field-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M4 21h16v-9h-3V7h-4V3H5v18H4zm3-2v-2h2v2H7zm0-4v-2h2v2H7zm0-4V9h2v2H7zm0-4V5h2v2H7zm4 12v-2h2v2h-2zm0-4v-2h2v2h-2zm0-4V9h2v2h-2zm4 8v-2h2v2h-2zm0-4v-2h2v2h-2z" />
                  </svg>
                </span>
                <input type="text" id="eqCompany" name="company" placeholder="Company Name *" required aria-label="Company Name" />
              </div>

              <!-- Business Email * -->
              <div class="enquiry-field">
                <span class="enquiry-field-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                </span>
                <input type="email" id="eqEmail" name="email" placeholder="Business Email *" required aria-label="Business Email" />
              </div>

              <!-- Mobile Number * -->
              <div class="enquiry-field">
                <span class="enquiry-field-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" />
                  </svg>
                </span>
                <input type="tel" id="eqPhone" name="phone" placeholder="Mobile Number *" required aria-label="Mobile Number" />
              </div>

              <!-- Location (City) * -->
              <div class="enquiry-field enquiry-field--full">
                <span class="enquiry-field-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
                  </svg>
                </span>
                <input type="text" id="eqCity" name="city" placeholder="Location (City) *" required aria-label="Location City" />
              </div>

              <!-- Machine Model Required * (Two-Line Select matching Contact Form) -->
              <div class="enquiry-field enquiry-field--full enquiry-field--model-select">
                <span class="enquiry-field-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.14 12.94c.04-.31.06-.63.06-.94s-.02-.63-.06-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96a7.03 7.03 0 0 0-1.62-.94l-.36-2.54a.48.48 0 0 0-.48-.41h-3.84a.48.48 0 0 0-.48.41l-.36 2.54c-.59.24-1.13.56-1.62.94l-2.39-.96a.49.49 0 0 0-.59.22L2.74 8.87a.48.48 0 0 0 .12.61l2.03 1.58c-.04.31-.06.63-.06.94s.02.63.06.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.26.41.48.41h3.84c.24 0 .44-.17.48-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32a.49.49 0 0 0-.12-.61l-2.01-1.58ZM12 15.6A3.6 3.6 0 1 1 15.6 12 3.6 3.6 0 0 1 12 15.6Z" />
                  </svg>
                </span>
                <div class="enquiry-model-label-stack">
                  <span class="enquiry-model-heading" id="eqModelHeading">Machine Model Required *</span>
                  <span class="enquiry-model-hint" id="eqModelHint">Select the biodegradable / compostable machine you need</span>
                </div>
                <select id="eqMachine" name="machine" aria-label="Machine Model Required" required>
                  <option value="">Machine Model Required *</option>
                  <option value="Biodegradable / Compostable Mono Layer Blown Film Plant">Biodegradable / Compostable Mono Layer Blown Film Plant</option>
                  <option value="Biodegradable / Compostable Two Layer Blown Film Plant">Biodegradable / Compostable Two Layer Blown Film Plant</option>
                  <option value="Bottom Sealing Cutting Machine">Bottom Sealing Cutting Machine</option>
                  <option value="Bag Handle Punching Machine">Bag Handle Punching Machine</option>
                  <option value="Compostable Punch Waste Recycling Machine">Compostable Punch Waste Recycling Machine</option>
                </select>
                <span class="enquiry-select-arrow" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </span>
              </div>

              <!-- Your Requirement / Project Details (Optional) -->
              <div class="enquiry-field enquiry-field--full enquiry-field--textarea">
                <span class="enquiry-field-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                </span>
                <textarea id="eqMessage" name="message" rows="4" placeholder="Your Requirement / Project Details (Optional)" aria-label="Your Requirement or Project Details"></textarea>
              </div>
            </div>

            <div class="enquiry-actions">
              <button type="submit" class="enquiry-submit-btn">
                <span>Submit Enquiry</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="13 6 19 12 13 18" />
                </svg>
              </button>
            </div>

            <p class="enquiry-status" id="enquiryPopupStatus" hidden role="status" aria-live="polite"></p>
          </form>
        </div>
      </div>
    </div>
  `;

  while (modalWrapper.firstElementChild) {
    document.body.appendChild(modalWrapper.firstElementChild);
  }

  const modal = document.getElementById('enquiryModal');
  const backdrop = document.getElementById('enquiryModalBackdrop');
  const closeBtn = document.getElementById('enquiryModalClose');
  const form = document.getElementById('enquiryPopupForm');
  const statusEl = document.getElementById('enquiryPopupStatus');
  const machineSelect = document.getElementById('eqMachine');
  const modelHintEl = document.getElementById('eqModelHint');
  const appSelect = document.getElementById('eqApplication');
  const nameInput = document.getElementById('eqName');

  if (!modal || !form) return;

  const syncModelHint = () => {
    if (!modelHintEl || !machineSelect) return;
    modelHintEl.textContent = machineSelect.value
      ? machineSelect.value
      : 'Select the biodegradable / compostable machine you need';
  };

  if (machineSelect) {
    machineSelect.addEventListener('change', syncModelHint);
  }

  const openModal = (opts = {}) => {
    const mobileDrawer = document.getElementById('mobileDrawer');
    const mobileToggle = document.getElementById('mobileMenuToggle');
    if (mobileDrawer && mobileDrawer.classList.contains('is-open')) {
      mobileDrawer.classList.remove('is-open');
      if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
    }
    if (statusEl) statusEl.hidden = true;

    if (machineSelect) {
      let targetMachine = opts.machine || '';
      if (!targetMachine) {
        targetMachine = document.getElementById('detailBannerTitle')?.textContent?.trim() || '';
      }
      const match = targetMachine
        ? Array.from(machineSelect.options).find(
            (o) =>
              o.value &&
              (o.value.toLowerCase() === targetMachine.toLowerCase() ||
                o.value.toLowerCase().includes(targetMachine.toLowerCase()) ||
                targetMachine.toLowerCase().includes(o.value.toLowerCase()))
          )
        : null;
      if (match) {
        machineSelect.value = match.value;
      } else if (!machineSelect.value && machineSelect.options.length > 1) {
        machineSelect.value = machineSelect.options[1].value;
      }
      syncModelHint();
    }

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    setTimeout(() => {
      if (nameInput) {
        nameInput.focus();
      }
    }, 30);
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
  };

  window.openBioyugEnquiry = openModal;

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (backdrop) backdrop.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });

  const focusContactInlineForm = () => {
    const inquirySection = document.getElementById('inquirySection');
    const inqName = document.getElementById('inqName');
    if (inquirySection) {
      inquirySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (inqName) {
      setTimeout(() => {
        inqName.focus({ preventScroll: true });
      }, 320);
    }
  };

  // Auto-focus inline enquiry form if landing directly on contact.html#inquirySection
  if (document.getElementById('contactInquiryForm') && window.location.hash === '#inquirySection') {
    setTimeout(focusContactInlineForm, 120);
  }

  // Trigger popup (or inline form on Contact page) from Get a Quote buttons across all pages
  const quoteTriggerSelector = [
    '.btn-quote',
    '.cta-btn--primary',
    '.hero-cta',
    '.detail-primary-action',
    '.spec-modal-quote',
    'a[href*="#inquirySection"]',
    'a[href*="#get-quote"]',
  ].join(', ');

  document.querySelectorAll(quoteTriggerSelector).forEach((trigger) => {
    if (trigger.dataset.bioyugQuoteBound) return;
    trigger.dataset.bioyugQuoteBound = '1';
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      if (document.getElementById('contactInquiryForm')) {
        focusContactInlineForm();
        return;
      }
      const detailTitle = document.getElementById('detailBannerTitle')?.textContent?.trim();
      const specTitle = trigger.classList.contains('spec-modal-quote')
        ? document.getElementById('specModalTitle')?.textContent?.trim()
        : '';
      const targetMachine = detailTitle || specTitle;
      openModal(targetMachine ? { machine: targetMachine } : {});
    });
  });

  // Trigger popup with pre-filled application when clicking Application cards
  document.querySelectorAll('.our-app-card').forEach((card) => {
    card.addEventListener('click', (e) => {
      e.preventDefault();
      const titleText = (card.querySelector('.our-app-title')?.textContent || '').trim();
      let mappedApp = 'Biodegradable Carry Bags';
      if (/garbage/i.test(titleText)) mappedApp = 'Garbage & Waste Collection Bags';
      else if (/courier/i.test(titleText)) mappedApp = 'Garment & E-Commerce Packaging';
      else if (/milk|water|shrink|stretch|liner|mulch|shade|nursery|food/i.test(titleText)) mappedApp = 'Compostable Grocery & Retail Rolls';
      openModal({ application: mappedApp });
    });
  });

  // Trigger popup with pre-selected Optional Attachments when clicking attachment cards
  document.querySelectorAll('.prod-attach-card').forEach((card) => {
    card.addEventListener('click', (e) => {
      e.preventDefault();
      openModal({ machine: 'Rotating Die' });
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameVal = (document.getElementById('eqName')?.value || '').trim();
    const companyVal = (document.getElementById('eqCompany')?.value || '').trim();
    const emailVal = (document.getElementById('eqEmail')?.value || '').trim();
    const phoneVal = (document.getElementById('eqPhone')?.value || '').trim();
    const cityVal = (document.getElementById('eqCity')?.value || '').trim();
    const machineVal = machineSelect ? machineSelect.value : '';
    const msgVal = (document.getElementById('eqMessage')?.value || '').trim();

    if (!nameVal || !companyVal || !emailVal || !phoneVal || !cityVal || !machineVal) {
      statusEl.hidden = false;
      statusEl.className = 'enquiry-status is-error';
      statusEl.textContent = 'Please fill in all required (*) fields before submitting your enquiry.';
      return;
    }

    statusEl.hidden = false;
    statusEl.className = 'enquiry-status is-success';
    statusEl.textContent = `Thank you, ${nameVal}! Your enquiry for ${machineVal} has been received. Our Vadodara engineering team will contact you shortly.`;
    form.reset();
    syncModelHint();
  });
}

/* ==========================================================================
   PRODUCT DETAIL APPLICATIONS — SINGLE-ROW INFINITE MARQUEE
   ========================================================================== */
function initProductAppMarquee() {
  const grids = document.querySelectorAll('.product-detail-page .detail-application-grid');
  if (!grids.length) return;

  grids.forEach((grid) => {
    const items = Array.from(grid.children);
    if (!items.length) return;

    if (!grid.parentElement || !grid.parentElement.classList.contains('detail-app-marquee')) {
      const wrapper = document.createElement('div');
      wrapper.className = 'detail-app-marquee';
      grid.parentNode.insertBefore(wrapper, grid);
      wrapper.appendChild(grid);
    }

    if (!grid.dataset.marqueeReady) {
      items.forEach((item) => {
        const clone = item.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        grid.appendChild(clone);
      });
      grid.dataset.marqueeReady = '1';
    }
  });
}

/* ========================================================================
   MONO-LAYER PRODUCT IMAGE GALLERY
   ======================================================================== */
function initMonoLayerGallery() {
  const gallery = document.querySelector('.product-detail-page .mono-layer-gallery-stage');
  const mainImage = document.querySelector('.product-detail-page #detailMainImage');
  const thumbnails = Array.from(document.querySelectorAll('.product-detail-page .mono-layer-thumbnail'));
  if (!gallery || !mainImage || thumbnails.length < 2) return;

  let activeIndex = 0;
  let intervalId = null;

  const stop = () => {
    if (intervalId) window.clearInterval(intervalId);
    intervalId = null;
  };

  const showImage = (index, restart = true) => {
    activeIndex = (index + thumbnails.length) % thumbnails.length;
    const thumbnail = thumbnails[activeIndex];

    mainImage.classList.add('is-switching');
    window.setTimeout(() => {
      mainImage.src = thumbnail.dataset.image || mainImage.src;
      mainImage.alt = thumbnail.dataset.alt || '';
      mainImage.classList.remove('is-switching');
    }, 160);

    thumbnails.forEach((item, itemIndex) => {
      const isActive = itemIndex === activeIndex;
      item.classList.toggle('is-active', isActive);
      item.setAttribute('aria-pressed', String(isActive));
    });

    if (restart) {
      stop();
      intervalId = window.setInterval(() => showImage(activeIndex + 1, false), 4500);
    }
  };

  thumbnails.forEach((thumbnail, index) => {
    thumbnail.addEventListener('click', () => showImage(index));
  });

  gallery.addEventListener('focusin', stop);
  gallery.addEventListener('focusout', (event) => {
    if (!gallery.contains(event.relatedTarget)) showImage(activeIndex, true);
  });

  showImage(0, false);
  intervalId = window.setInterval(() => showImage(activeIndex + 1, false), 4500);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    initProductAppMarquee();
    initMonoLayerGallery();
    initScrollToTop();
    initDynamicProductsNav();
  });
} else {
  initProductAppMarquee();
  initMonoLayerGallery();
  initScrollToTop();
  initDynamicProductsNav();
}

/* ==========================================================================
   DYNAMIC PRODUCTS SYNC (HEADER DROPDOWN & QUOTE SELECT)
   ========================================================================== */
function initDynamicProductsNav() {
  const desktopMenu = document.querySelector('#productsDropdown .dropdown-menu');
  const mobileMenu = document.getElementById('mobileProductsMenu');
  const eqMachine = document.getElementById('eqMachine');
  if (!desktopMenu && !mobileMenu && !eqMachine) return;

  const esc = (s) =>
    String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const apiUrls = [
    'http://127.0.0.1:8000/api/products',
    '/api/products',
    'backend/public/api/products',
    '../backend/public/api/products',
    '../../backend/public/api/products',
  ];

  (async () => {
    for (const url of apiUrls) {
      try {
        const res = await fetch(url, { mode: 'cors' });
        if (!res.ok) continue;
        const payload = await res.json();
        if (!payload || !payload.success || !Array.isArray(payload.data) || !payload.data.length) continue;

        const staticSlugs = new Set([
          'mono-layer-blown-film-plant',
          'two-layer-blown-film-plant',
          'bottom-sealing-cutting-machine',
          'handle-punching-machine',
          'punch-waste-recycling-machine',
        ]);
        const extras = payload.data.filter((p) => !staticSlugs.has(p.slug));

        if (desktopMenu && extras.length) {
          extras.forEach((p) => {
            if (!desktopMenu.querySelector(`a[href="${p.detail_url}"]`)) {
              const li = document.createElement('li');
              li.innerHTML = `<a href="${esc(p.detail_url)}" class="dropdown-link">${esc(p.name)}</a>`;
              desktopMenu.appendChild(li);
            }
          });
        }
        if (mobileMenu && extras.length) {
          extras.forEach((p) => {
            if (!mobileMenu.querySelector(`a[href="${p.detail_url}"]`)) {
              const a = document.createElement('a');
              a.href = p.detail_url;
              a.textContent = p.name;
              mobileMenu.appendChild(a);
            }
          });
        }
        if (eqMachine) {
          const currentVal = eqMachine.value;
          eqMachine.innerHTML =
            '<option value="">Machine Model Required *</option>' +
            payload.data.map((p) => `<option value="${esc(p.name)}">${esc(p.name)}</option>`).join('');
          if (currentVal) eqMachine.value = currentVal;
        }

        // Sync extra thumbnail images onto static & dynamic product detail pages
        const mainImg = document.getElementById('detailMainImage');
        if (mainImg && document.body.classList.contains('product-detail-page')) {
          const pathParts = window.location.pathname.split('/').filter(Boolean);
          const lastSeg = (pathParts[pathParts.length - 1] || '').replace(/\.html$/i, '');
          const matched = payload.data.find((p) => p.slug === lastSeg);
          if (matched && Array.isArray(matched.gallery_urls) && matched.gallery_urls.length > 1) {
            const box = mainImg.closest('.product-main-image');
            if (box) {
              let stage = box.querySelector('.mono-layer-gallery-stage');
              if (!stage) {
                box.style.padding = '28px 18px 24px';
                stage = document.createElement('div');
                stage.className = 'mono-layer-gallery-stage';
                stage.style.cssText = 'position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;width:min(100%,760px);height:100%;';
                const frame = document.createElement('div');
                frame.className = 'mono-layer-main-frame';
                frame.style.cssText = 'display:grid;place-items:center;width:min(100%,640px);height:380px;padding:14px 22px;border:1px solid rgba(139,197,205,0.38);border-radius:20px;background:rgba(255,255,255,0.54);box-shadow:inset 0 0 0 3px rgba(255,255,255,0.42),0 10px 24px rgba(17,52,70,0.06);overflow:hidden;';
                mainImg.style.cssText = 'width:100%;height:100%;max-height:344px;object-fit:contain;';
                mainImg.parentNode.insertBefore(stage, mainImg);
                frame.appendChild(mainImg);
                stage.appendChild(frame);
              }
              let thumbs = stage.querySelector('.mono-layer-thumbnails');
              if (!thumbs) {
                thumbs = document.createElement('div');
                thumbs.className = 'mono-layer-thumbnails';
                thumbs.setAttribute('role', 'list');
                stage.appendChild(thumbs);
              }
              thumbs.style.cssText = 'display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:10px;width:100%;margin-top:8px;';
              thumbs.innerHTML = matched.gallery_urls
                .map(
                  (u, i) => `
                  <button class="mono-layer-thumbnail ${i === 0 ? 'is-active' : ''}" type="button" role="listitem"
                    data-image="${esc(u)}" data-alt="${esc(matched.name)}"
                    aria-label="Show view ${i + 1}" aria-pressed="${i === 0 ? 'true' : 'false'}"
                    style="flex:0 0 82px;width:82px;height:62px;padding:4px;border:1.5px solid ${i === 0 ? '#39ad24' : '#c9dfe2'};border-radius:10px;background:#fff;overflow:hidden;cursor:pointer;">
                    <img src="${esc(u)}" alt="" style="width:100%;height:100%;max-height:52px;object-fit:contain;filter:none;" />
                  </button>`
                )
                .join('');
              initMonoLayerGallery();
            }
          }
        }
        return;
      } catch (_) {
        // Ignore if backend is offline and keep static menu
      }
    }
  })();
}

/* ==========================================================================
   BACK TO TOP FLOATING BUTTON (ALL PAGES)
   ========================================================================== */
function initScrollToTop() {
  if (document.getElementById('bioyugScrollTopBtn')) return;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.id = 'bioyugScrollTopBtn';
  btn.className = 'scroll-top-btn';
  btn.setAttribute('aria-label', 'Scroll back to top');
  btn.setAttribute('title', 'Back to top');
  btn.innerHTML =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<polyline points="18 15 12 9 6 15"></polyline>' +
    '</svg>';

  document.body.appendChild(btn);

  const toggleVisibility = () => {
    btn.classList.toggle('is-visible', window.scrollY > 320);
  };

  window.addEventListener('scroll', toggleVisibility, { passive: true });
  toggleVisibility();

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
