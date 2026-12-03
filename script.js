document.addEventListener('DOMContentLoaded', () => {
  initHeaderNavigation();
  initHeroSustainabilityJourney();
  initProductSpecsModal();
  initScrollSectionReveals();
  initApplicationsShowcase();
  initTestimonialsSlider();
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

  const handleScroll = () => {
    if (!siteHeader) return;
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (productsDropdown && productsToggle) {
    productsToggle.addEventListener('click', (event) => {
      event.preventDefault();
      const isOpen = productsDropdown.classList.toggle('is-open');
      productsToggle.setAttribute('aria-expanded', String(isOpen));
    });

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
  const playToggleBtn = document.getElementById('heroPlayToggle');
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

  // Pause / Play button
  if (playToggleBtn) {
    playToggleBtn.addEventListener('click', () => {
      setPausedState(!isPaused);
    });
  }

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
    if (playToggleBtn) {
      playToggleBtn.setAttribute('aria-pressed', String(isPaused));
      playToggleBtn.setAttribute(
        'aria-label',
        isPaused ? 'Play stage animation' : 'Pause stage animation'
      );
    }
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
  if (quoteLink) quoteLink.addEventListener('click', closeModal);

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
    'Roll Bags',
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
