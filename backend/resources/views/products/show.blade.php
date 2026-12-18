<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{{ $product->name }} | BIOYUG</title>
  <link rel="icon" type="image/x-icon" href="{{ asset('favicon.ico') }}" />
  <meta name="description" content="{{ $product->short_description }}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="{{ asset('site-assets/style.css') }}" />
  <link rel="stylesheet" href="{{ asset('site-assets/pages-style.css') }}" />
  <link rel="stylesheet" href="{{ asset('site-assets/product-detail-overrides.css') }}" />
</head>
<body class="product-detail-page mono-layer-product-page">
  <header class="site-header" id="siteHeader">
    <div class="top-bar">
      <div class="top-bar-inner">
        <div class="top-bar-tagline">A Brand of Shirke’s ASHOK EXTRUTECH</div>
        <div class="top-bar-item top-bar-phones">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" />
          </svg>
          <a href="tel:+919033535390">+91 90335 35390</a>
        </div>
        <div class="top-bar-right">
          <div class="top-bar-item top-bar-email">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
            </svg>
            <a href="mailto:bioyug@gmail.com">bioyug@gmail.com</a>
          </div>
          <span class="top-bar-vdivider" aria-hidden="true"></span>
          <div class="social-links" aria-label="Social media links">
            <a href="https://www.facebook.com/share/1A3XmrT6T8/" target="_blank" rel="noopener noreferrer" class="social-btn" aria-label="Facebook">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.87.24-1.46 1.5-1.46h1.6V5a21.4 21.4 0 0 0-2.3-.12c-2.28 0-3.84 1.39-3.84 3.95V11H8v3h2.46v8h3.04z" /></svg>
            </a>
            <a href="https://www.instagram.com/ashok_extrutech?gwpx=eWh1eXFpN2owa3Rv" target="_blank" rel="noopener noreferrer" class="social-btn" aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
            </a>
            <a href="https://youtube.com/@ashokextrutech?si=ZD4YEdz5YfqZINVM" target="_blank" rel="noopener noreferrer" class="social-btn" aria-label="YouTube">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.82.42A2.5 2.5 0 0 0 2.42 7.19C2 8.77 2 12 2 12s0 3.23.42 4.81a2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77C22 15.23 22 12 22 12s0-3.23-.42-4.81zM10 15V9l5.2 3L10 15z" /></svg>
            </a>
            <a href="https://wa.me/919033535390" class="social-btn" aria-label="WhatsApp" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.02c-.24.68-1.42 1.3-1.97 1.38-.5.07-1.14.1-1.84-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.28-5.06-4.48-.15-.2-1.21-1.61-1.21-3.07s.76-2.18 1.03-2.48c.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.24.59.83 2.04.9 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.64-.07.18-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.96.3.15.5.22.57.35.07.12.07.72-.17 1.4z" /></svg>
            </a>
          </div>
        </div>
      </div>
    </div>

    <div class="navbar-wrapper">
      <div class="navbar-surface">
        <div class="navbar-waves" aria-hidden="true">
          <svg class="wave-corner wave-corner--left" viewBox="0 0 180 72" preserveAspectRatio="none">
            <defs>
              <linearGradient id="detailHdrLight" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#8be036" />
                <stop offset="100%" stop-color="#58b824" />
              </linearGradient>
              <linearGradient id="detailHdrDark" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#3da622" />
                <stop offset="100%" stop-color="#1e7518" />
              </linearGradient>
            </defs>
            <path d="M0,6 C22,38 72,62 178,72 L0,72 Z" fill="url(#detailHdrLight)" />
            <path d="M0,26 C20,50 62,65 134,72 L0,72 Z" fill="url(#detailHdrDark)" />
          </svg>
          <svg class="wave-corner wave-corner--right" viewBox="0 0 180 72" preserveAspectRatio="none">
            <path d="M0,6 C22,38 72,62 178,72 L0,72 Z" fill="url(#detailHdrLight)" />
            <path d="M0,26 C20,50 62,65 134,72 L0,72 Z" fill="url(#detailHdrDark)" />
          </svg>
        </div>

        <div class="navbar-inner">
          <a href="/index.html#home" class="brand-link" aria-label="Bioyug Home">
            <img src="{{ asset('site-assets/assect/logo.png') }}" alt="BIOYUG Logo" class="brand-logo-img" />
          </a>

          <nav class="main-nav" aria-label="Primary Navigation">
            <ul class="nav-list">
              <li class="nav-item"><a href="/index.html" class="nav-link" data-nav="home">Home</a></li>
              <li class="nav-item"><a href="/pages/about.html" class="nav-link" data-nav="about">About Us</a></li>
              <li class="nav-item has-dropdown" id="productsDropdown">
                <a href="/pages/products.html" class="nav-link is-active" aria-haspopup="true" aria-expanded="false" aria-current="page" id="productsToggle">
                  <span>Products</span>
                  <svg class="nav-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" aria-hidden="true"><polyline points="6 9 12 15 18 9" /></svg>
                </a>
                <ul class="dropdown-menu" aria-label="Products submenu">
                  <li><a href="/pages/products/mono-layer-blown-film-plant.html" class="dropdown-link">Biodegradable / Compostable Mono Layer Blown Film Plant</a></li>
                  <li><a href="/pages/products/two-layer-blown-film-plant.html" class="dropdown-link">Biodegradable / Compostable Two Layer Blown Film Plant</a></li>
                  <li><a href="/pages/products/bottom-sealing-cutting-machine.html" class="dropdown-link">Bottom Sealing Cutting Machine</a></li>
                  <li><a href="/pages/products/handle-punching-machine.html" class="dropdown-link">Bag Handle Punching Machine</a></li>
                  <li><a href="/pages/products/punch-waste-recycling-machine.html" class="dropdown-link">Compostable Punch Waste Recycling Machine</a></li>
                                  <li><a href="/pages/raw-material.html" class="dropdown-link">Raw Material</a></li>
                </ul>
              </li>
              <li class="nav-item"><a href="/pages/application.html" class="nav-link" data-nav="applications">Applications</a></li>
              <li class="nav-item"><a href="/pages/gallery.html" class="nav-link" data-nav="gallery">Gallery</a></li>
              <li class="nav-item"><a href="/pages/contact.html" class="nav-link" data-nav="contact">Contact Us</a></li>
            </ul>
          </nav>

          <div class="header-actions">
            <a href="/pages/contact.html#inquirySection" class="btn-quote">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" aria-hidden="true">
                <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" stroke-linecap="round" stroke-linejoin="round" /><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
              <span>Get a Quote</span>
            </a>
            <button type="button" class="mobile-toggle" id="mobileMenuToggle" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="mobileDrawer">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div class="mobile-drawer" id="mobileDrawer">
        <ul class="mobile-nav-list">
          <li><a href="/index.html" class="mobile-nav-link">Home</a></li>
          <li><a href="/pages/about.html" class="mobile-nav-link">About Us</a></li>
          <li>
            <button type="button" class="mobile-nav-link is-active" id="mobileProductsBtn" aria-expanded="false">
              <span>Products</span>
              <svg class="nav-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" aria-hidden="true"><polyline points="6 9 12 15 18 9" /></svg>
            </button>
            <div class="mobile-submenu" id="mobileProductsMenu">
              <a href="/pages/products/mono-layer-blown-film-plant.html">Biodegradable / Compostable Mono Layer Blown Film Plant</a>
              <a href="/pages/products/two-layer-blown-film-plant.html">Biodegradable / Compostable Two Layer Blown Film Plant</a>
              <a href="/pages/products/bottom-sealing-cutting-machine.html">Bottom Sealing Cutting Machine</a>
              <a href="/pages/products/handle-punching-machine.html">Bag Handle Punching Machine</a>
              <a href="/pages/products/punch-waste-recycling-machine.html">Compostable Punch Waste Recycling Machine</a>
                          <a href="/pages/raw-material.html">Raw Material</a>
            </div>
          </li>
          <li><a href="/pages/application.html" class="mobile-nav-link">Applications</a></li>
          <li><a href="/pages/gallery.html" class="mobile-nav-link">Gallery</a></li>
          <li><a href="/pages/contact.html" class="mobile-nav-link">Contact Us</a></li>
        </ul>
      </div>
    </div>
  </header>

  <main>
    <section class="contact-hero-banner" aria-labelledby="detailBannerTitle">
      <div class="contact-banner-bg" aria-hidden="true">
        <img src="{{ asset('site-assets/assect/bannera.png') }}" alt="" class="contact-banner-img" />
      </div>

      <div class="contact-banner-container">
        <div class="contact-banner-content">
          <nav class="contact-breadcrumb" aria-label="Breadcrumb">
            <a href="/index.html">Home</a>
            <span class="contact-breadcrumb-sep" aria-hidden="true">&gt;</span>
            <a href="/pages/products.html">Products</a>
          </nav>

          <h1 class="contact-banner-title" id="detailBannerTitle">
            <span class="contact-banner-title-navy">{{ $product->name }}</span>
          </h1>
        </div>

        <div class="contact-banner-visual">
          <img src="{{ asset('site-assets/assect/left.png') }}" alt="Bioyug Biodegradable Blown Film Plant and Eco-Friendly Bags" class="contact-banner-machine" />
        </div>
      </div>
    </section>

    <!-- Showcase Intro -->
    <div class="detail-band detail-band--showcase">
      <div class="detail-band-decor" aria-hidden="true">
        <div class="detail-band-dots"></div>
      </div>
      <section class="product-detail-intro product-detail-container" aria-labelledby="detailTitle">
        <div class="product-gallery">
          @php $galleryUrls = $product->gallery_urls; @endphp
          <div class="product-main-image">
            <div class="detail-stage-grid" aria-hidden="true"></div>
            <div class="detail-stage-halo" aria-hidden="true"></div>
            <div class="mono-layer-gallery-stage">
              <div class="mono-layer-main-frame">
                <img id="detailMainImage" src="{{ $product->image_url }}" alt="{{ $product->name }}" />
              </div>
              @if (count($galleryUrls) > 1)
                <div class="mono-layer-thumbnails" role="list" aria-label="Product gallery views">
                  @foreach ($galleryUrls as $gIdx => $gUrl)
                    <button class="mono-layer-thumbnail {{ $gIdx === 0 ? 'is-active' : '' }}" type="button" role="listitem"
                      data-image="{{ $gUrl }}" data-alt="{{ $product->name }}"
                      aria-label="Show view {{ $gIdx + 1 }}" aria-pressed="{{ $gIdx === 0 ? 'true' : 'false' }}">
                      <img src="{{ $gUrl }}" alt="" />
                    </button>
                  @endforeach
                </div>
              @endif
            </div>
          </div>
        </div>

        <div class="product-detail-copy">
          <div class="detail-eyebrow">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8Z" />
            </svg>
            <span>{{ $product->eyebrow ?: $product->category }}</span>
            <i aria-hidden="true"></i>
          </div>

          <h2 id="detailTitle" class="detail-showcase-title"><span>{{ $product->name }}</span></h2>
          @if ($product->short_description)
            <p class="detail-lead">{{ $product->short_description }}</p>
          @endif

          @if (!empty($product->highlights))
            <div class="detail-highlights">
              @foreach ($product->highlights as $hIdx => $hl)
                <div class="detail-highlight">
                  <span class="detail-highlight-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                  </span>
                  <div>
                    <strong>{{ $hl['title'] ?? '' }}</strong>
                    @if (!empty($hl['subtitle']))
                      <small>{{ $hl['subtitle'] }}</small>
                    @endif
                  </div>
                </div>
              @endforeach
            </div>
          @endif

          @if (!empty($product->stats))
            <div class="detail-stats" aria-label="Machine performance highlights">
              @foreach ($product->stats as $stat)
                <div class="detail-stat-card">
                  <strong>{{ $stat['value'] ?? '' }}</strong>
                  <span>{{ $stat['label'] ?? '' }}</span>
                </div>
              @endforeach
            </div>
          @endif

          <div class="detail-actions">
            <a class="detail-primary-action" href="#get-quote">
              <span>Get a Quote</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
          </div>
        </div>
      </section>
    </div>

    <!-- Product Overview & Features -->
    <div class="detail-band detail-band--overview">
      <div class="detail-band-decor" aria-hidden="true">
        <div class="detail-band-grid"></div>
      </div>
      <section class="detail-overview product-detail-container" id="overview">
        <div class="detail-overview-copy">
          <span class="detail-card-badge">{{ strtoupper($product->category) }}</span>
          <h2>Product <span>Overview</span></h2>
          <span class="detail-heading-line"></span>

          @php
            $paragraphs = array_values(array_filter(array_map('trim', preg_split('/\r\n|\r|\n/', (string) $product->overview) ?: [])));
          @endphp
          @forelse ($paragraphs as $pIdx => $para)
            <p class="{{ $pIdx === 0 ? 'detail-overview-lead' : '' }}">{{ $para }}</p>
          @empty
            <p class="detail-overview-lead">{{ $product->short_description }}</p>
          @endforelse

          @if (!empty($product->compat_tags))
            <div class="detail-compat-strip">
              @foreach ($product->compat_tags as $cTag)
                <span>{{ $cTag }}</span>
              @endforeach
            </div>
          @endif
        </div>

        <div class="detail-features" id="features">
          <span class="detail-card-badge">{{ count($product->features ?? []) }} CORE ADVANTAGES</span>
          <h2>Key <span>Features</span></h2>
          <span class="detail-heading-line"></span>
          <div class="detail-feature-grid">
            @foreach ($product->features ?? [] as $feature)
              <div class="detail-feature-item">
                <i aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12" /></svg></i>
                <span>{{ $feature }}</span>
              </div>
            @endforeach
          </div>
        </div>
      </section>
    </div>

    <!-- Product Specification Table (Multi-Model Matrix) -->
    @if (!empty($product->specs))
      @php
        $models = $product->spec_models ?? [['name' => 'Details', 'subtitle' => 'Standard']];
        if (empty($models)) { $models = [['name' => 'Details', 'subtitle' => 'Standard']]; }
        $rowCount = count($product->specs);
      @endphp
      <div class="detail-band detail-band--specification">
        <div class="detail-band-decor" aria-hidden="true">
          <div class="detail-band-grid detail-band-grid--navy"></div>
        </div>
        <section class="detail-specification product-detail-container" id="specification" aria-labelledby="detailSpecTitle">
          <div class="detail-section-header">
            <div>
              <span class="detail-card-badge">TECHNICAL PARAMETERS</span>
              <h2 id="detailSpecTitle">Product <span>Specification</span></h2>
            </div>
            <p>Available in multiple scalable configurations. Custom engineering supported on request.</p>
          </div>
          <div class="detail-table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Specification / Model</th>
                  @foreach ($models as $m)
                    <th>
                      <span class="spec-model-name">{{ $m['name'] ?? '' }}</span>
                      @if (!empty($m['subtitle']))
                        <small>{{ $m['subtitle'] }}</small>
                      @endif
                    </th>
                  @endforeach
                </tr>
              </thead>
              <tbody>
                @foreach ($product->specs as $idx => $spec)
                  @php
                    $vals = $spec['values'] ?? (isset($spec['value']) ? [$spec['value']] : []);
                    $isFirst = $idx === 0;
                    $isLast = $rowCount > 2 && $idx === $rowCount - 1;
                  @endphp
                  <tr class="{{ $isFirst ? 'spec-row-highlight' : ($isLast ? 'spec-row-output' : '') }}">
                    <th>{{ $spec['label'] ?? '' }}</th>
                    @foreach ($models as $mIdx => $m)
                      <td>
                        @if ($isFirst)
                          <strong>{{ $vals[$mIdx] ?? '—' }}</strong>
                        @elseif ($isLast)
                          <span>{{ $vals[$mIdx] ?? '—' }}</span>
                        @else
                          {{ $vals[$mIdx] ?? '—' }}
                        @endif
                      </td>
                    @endforeach
                  </tr>
                @endforeach
              </tbody>
            </table>
          </div>
        </section>
      </div>
    @endif

    <!-- Pre-Footer CTA Banner -->
    <section class="cta-banner-section" id="get-quote" aria-labelledby="ctaBannerTitle">
      <div class="cta-banner-container">
        <div class="cta-banner-card">
          <div class="cta-visual-halo" aria-hidden="true"></div>
          <div class="cta-content">
            <div class="cta-eyebrow">
              <span class="apps-eyebrow-line" aria-hidden="true"></span>
              <span>LET'S BUILD A GREENER TOMORROW TOGETHER</span>
            </div>
            <h2 class="cta-title" id="ctaBannerTitle">
              <span class="cta-title-navy">Partner with Us for</span>
              <span class="cta-title-green">Biodegradable Bag Solutions</span>
            </h2>
            <p class="cta-subtitle">
              Get reliable, high-performance machinery with expert support, customization and long-term value.
            </p>
            <div class="cta-actions">
              <a href="#get-quote" class="cta-btn cta-btn--primary">
                <span>Get a Quote &rarr;</span>
              </a>
            </div>
          </div>
          <div class="cta-visual" aria-hidden="true">
            <div class="cta-visual-stage">
              <img src="{{ asset('site-assets/assect/left.png') }}" alt="" class="cta-machine-img" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>

  <script src="{{ asset('site-assets/script.js') }}"></script>
</body>
</html>
