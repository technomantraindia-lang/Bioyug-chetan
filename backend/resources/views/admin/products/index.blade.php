@extends('admin.layouts.app')

@section('title', 'Products Manager | BIOYUG Admin')
@section('page_title', 'Products Manager')

@section('content')
  <section class="panel-card">
    <div class="gallery-toolbar" style="margin-bottom: 20px;">
      <div>
        <h2 class="panel-card-title">BIOYUG Machinery &amp; Products (<span id="productCountBadge">{{ $products->count() }}</span>)</h2>
        <p class="panel-card-sub" style="margin-bottom: 0;">Manage your machines. Each product syncs directly with its BIOYUG Detail Page.</p>
      </div>

      <form method="GET" action="{{ route('admin.products.index') }}" class="search-form">
        <input type="text" id="productSearchInput" name="search" class="form-control" value="{{ $search ?? '' }}" placeholder="Search products..." />
        <button type="submit" class="btn-bio-navy-outline">Search</button>
        @if (!empty($search))
          <a href="{{ route('admin.products.index') }}" class="btn-bio-navy-outline">Clear</a>
        @endif
      </form>
    </div>

    @if ($products->isEmpty())
      <div class="empty-state">
        <strong style="color: #082652; display: block; margin-bottom: 6px;">No products found</strong>
        <span>Click <strong>+ Add Product</strong> in the top bar to create your first machine listing.</span>
      </div>
    @else
      <div class="admin-gallery-grid" id="adminProductsGrid" style="grid-template-columns: repeat(auto-fill, minmax(310px, 1fr)); gap: 22px;">
        @foreach ($products as $product)
          <article class="admin-photo-card" data-product-name="{{ strtolower($product->name) }}" style="border-radius: 18px;">
            <div class="admin-photo-thumb is-contain" style="height: 220px; padding: 16px; background: radial-gradient(circle at 50% 55%, rgba(124, 214, 52, 0.14) 0%, #f8fcf7 76%); border-bottom: 1px solid #eef5ec;">
              <img src="{{ $product->image_url }}" alt="{{ $product->name }}" loading="lazy" />
            </div>

            <div class="admin-photo-body" style="padding: 18px;">
              <h3 class="admin-photo-title" style="font-size: 16px; line-height: 1.4; margin-bottom: 14px; flex: 1;">{{ $product->name }}</h3>

              <div class="admin-photo-footer" style="padding-top: 12px; gap: 8px; flex-wrap: wrap;">
                <a href="{{ route('products.show', $product->slug) }}" target="_blank" class="btn-bio-navy-outline" style="padding: 7px 14px; font-size: 12.5px;">View Page</a>
                <div style="display: flex; gap: 8px;">
                  <a href="{{ route('admin.products.edit', $product) }}" class="btn-bio-navy-outline" style="padding: 7px 14px; font-size: 12.5px;">Edit</a>
                  <form method="POST" action="{{ route('admin.products.destroy', $product) }}" onsubmit="return confirm('Delete &quot;{{ addslashes($product->name) }}&quot;?');" style="margin: 0;">
                    @csrf
                    @method('DELETE')
                    <button type="submit" class="btn-bio-danger" style="padding: 7px 14px; font-size: 12.5px;">Delete</button>
                  </form>
                </div>
              </div>
            </div>
          </article>
        @endforeach
      </div>
    @endif
  </section>
@endsection

@push('scripts')
<script>
  const searchInput = document.getElementById('productSearchInput');
  const grid = document.getElementById('adminProductsGrid');
  const countBadge = document.getElementById('productCountBadge');
  if (searchInput && grid) {
    searchInput.addEventListener('input', () => {
      const q = searchInput.value.trim().toLowerCase();
      let visible = 0;
      grid.querySelectorAll('.admin-photo-card').forEach((card) => {
        const name = card.dataset.productName || '';
        const match = q === '' || name.includes(q);
        card.style.display = match ? '' : 'none';
        if (match) visible++;
      });
      if (countBadge) countBadge.textContent = visible;
    });
  }
</script>
@endpush
