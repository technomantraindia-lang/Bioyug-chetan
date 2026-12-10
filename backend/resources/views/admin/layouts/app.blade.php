<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>@yield('title', 'BIOYUG Admin Panel')</title>
  <link rel="icon" type="image/x-icon" href="{{ asset('favicon.ico') }}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="{{ asset('css/admin.css') }}" />
</head>
<body>
  <div class="admin-shell">
    <div class="sidebar-backdrop" id="sidebarBackdrop"></div>

    <!-- Left Sidebar -->
    <aside class="admin-sidebar" id="adminSidebar" aria-label="Admin navigation">
      <div class="sidebar-brand-box">
        <a href="{{ route('admin.dashboard') }}" class="sidebar-logo-wrap">
          <img src="{{ asset('images/logo.png') }}" alt="BIOYUG Logo" />
        </a>
        <button type="button" class="sidebar-close-btn" id="sidebarCloseBtn" aria-label="Close sidebar">&times;</button>
      </div>

      <div class="sidebar-section-label">Main Menu</div>
      <nav class="sidebar-nav">
        <a href="{{ route('admin.dashboard') }}" class="sidebar-link {{ request()->routeIs('admin.dashboard') ? 'is-active' : '' }}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>
          <span>Dashboard</span>
        </a>

        <a href="{{ route('admin.gallery.index') }}" class="sidebar-link {{ request()->routeIs('admin.gallery.*') ? 'is-active' : '' }}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
          <span>Gallery Manager</span>
        </a>

        <a href="{{ route('admin.products.index') }}" class="sidebar-link {{ request()->routeIs('admin.products.*') ? 'is-active' : '' }}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
          <span>Products</span>
        </a>
      </nav>

      <div class="sidebar-footer">
        <div class="sidebar-user-card">
          <span class="sidebar-user-avatar">B</span>
          <div>
            <span class="sidebar-user-name">{{ auth()->user()->name ?? 'BIOYUG Admin' }}</span>
            <span class="sidebar-user-role">Administrator</span>
          </div>
        </div>

        <form method="POST" action="{{ route('admin.logout') }}" style="margin: 0;">
          @csrf
          <button type="submit" class="sidebar-logout-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
            <span>Logout</span>
          </button>
        </form>
      </div>
    </aside>

    <!-- Main Right Content -->
    <div class="admin-content-wrap">
      <header class="admin-topbar">
        <div class="admin-topbar-left">
          <button type="button" class="sidebar-toggle-btn" id="sidebarToggleBtn" aria-label="Open menu">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          </button>
          <h2 class="admin-topbar-title">@yield('page_title', 'Dashboard')</h2>
        </div>

        <div class="admin-topbar-actions">
          @if (request()->routeIs('admin.products.*'))
            <a href="{{ route('admin.products.create') }}" class="btn-bio-green" style="padding: 8px 16px; font-size: 13px;">+ Add Product</a>
          @else
            <button type="button" class="btn-bio-green" id="openAddPhotoModalBtn" style="padding: 8px 16px; font-size: 13px;">+ Add Gallery Photo</button>
          @endif
        </div>
      </header>

      <main class="admin-main admin-main--fluid">
        @if (session('success'))
          <div class="admin-alert admin-alert--success">
            <span>{{ session('success') }}</span>
          </div>
        @endif

        @if ($errors->any())
          <div class="admin-alert admin-alert--error">
            <span>{{ $errors->first() }}</span>
          </div>
        @endif

        @yield('content')
      </main>
    </div>
  </div>

  <!-- Add Gallery Photo Popup Modal -->
  <div class="admin-modal" id="addPhotoModal" role="dialog" aria-modal="true" aria-labelledby="addPhotoModalTitle" hidden>
    <div class="admin-modal-backdrop" id="addPhotoModalBackdrop"></div>
    <div class="admin-modal-card">
      <div class="admin-modal-head">
        <div>
          <h2 class="panel-card-title" id="addPhotoModalTitle">Add New Gallery Photo</h2>
          <p class="panel-card-sub" style="margin-bottom: 0;">Upload JPG, PNG, or WEBP (max 5 MB).</p>
        </div>
        <button type="button" class="admin-modal-close" id="closeAddPhotoModalBtn" aria-label="Close modal">&times;</button>
      </div>

      <form method="POST" action="{{ route('admin.gallery.store') }}" enctype="multipart/form-data">
        @csrf

        <div class="form-group">
          <label for="modalImageInput">Select Photo *</label>
          <div class="upload-dropzone">
            <input id="modalImageInput" type="file" name="image" accept="image/jpeg,image/png,image/webp" required />
            <div id="modalUploadPlaceholder">
              <strong style="color: #082652; display: block; margin-bottom: 4px;">Click or drag photo here</strong>
              <span style="font-size: 12px; color: #586e82;">Recommended: 1200 &times; 800 px</span>
            </div>
            <img id="modalUploadPreview" class="upload-preview" alt="Selected photo preview" />
          </div>
        </div>

        <div class="form-group">
          <label for="modalCategory">Category *</label>
          <select id="modalCategory" name="category" class="form-control" required>
            <option value="plant">Manufacturing Plant</option>
            <option value="qc">Engineering &amp; QC</option>
            <option value="dispatch">Films &amp; Dispatch</option>
            <option value="plant dispatch">Plant &amp; Dispatch</option>
          </select>
        </div>

        <button type="submit" class="btn-bio-green" style="width: 100%; margin-top: 6px;">
          + Upload to Gallery
        </button>
      </form>
    </div>
  </div>

  <script>
    (() => {
      const sidebar = document.getElementById('adminSidebar');
      const backdrop = document.getElementById('sidebarBackdrop');
      const openBtn = document.getElementById('sidebarToggleBtn');
      const closeBtn = document.getElementById('sidebarCloseBtn');
      const toggle = (open) => {
        if (!sidebar || !backdrop) return;
        sidebar.classList.toggle('is-open', open);
        backdrop.classList.toggle('is-open', open);
      };
      if (openBtn) openBtn.addEventListener('click', () => toggle(true));
      if (closeBtn) closeBtn.addEventListener('click', () => toggle(false));
      if (backdrop) backdrop.addEventListener('click', () => toggle(false));

      const modal = document.getElementById('addPhotoModal');
      const openModalBtn = document.getElementById('openAddPhotoModalBtn');
      const closeModalBtn = document.getElementById('closeAddPhotoModalBtn');
      const modalBackdrop = document.getElementById('addPhotoModalBackdrop');
      const setModal = (open) => {
        if (!modal) return;
        modal.hidden = !open;
        document.body.style.overflow = open ? 'hidden' : '';
      };
      if (openModalBtn) openModalBtn.addEventListener('click', () => setModal(true));
      if (closeModalBtn) closeModalBtn.addEventListener('click', () => setModal(false));
      if (modalBackdrop) modalBackdrop.addEventListener('click', () => setModal(false));
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && !modal.hidden) setModal(false);
      });

      const imageInput = document.getElementById('modalImageInput');
      const preview = document.getElementById('modalUploadPreview');
      const placeholder = document.getElementById('modalUploadPlaceholder');
      if (imageInput && preview) {
        imageInput.addEventListener('change', () => {
          const file = imageInput.files && imageInput.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = (e) => {
            preview.src = e.target.result;
            preview.classList.add('is-shown');
            if (placeholder) placeholder.style.display = 'none';
          };
          reader.readAsDataURL(file);
        });
      }
    })();
  </script>
  @stack('scripts')
</body>
</html>
