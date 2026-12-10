@extends('admin.layouts.app')

@section('title', 'Gallery Manager | BIOYUG Admin')
@section('page_title', 'Gallery Manager')

@section('content')
  <section class="panel-card" aria-labelledby="managePhotosTitle">
    <div class="gallery-toolbar">
      <div class="filter-pills">
        <a href="{{ route('admin.gallery.index', ['category' => 'all']) }}" class="filter-pill {{ $category === 'all' ? 'is-active' : '' }}">All ({{ $stats['total'] }})</a>
        <a href="{{ route('admin.gallery.index', ['category' => 'plant']) }}" class="filter-pill {{ $category === 'plant' ? 'is-active' : '' }}">Plant ({{ $stats['plant'] }})</a>
        <a href="{{ route('admin.gallery.index', ['category' => 'qc']) }}" class="filter-pill {{ $category === 'qc' ? 'is-active' : '' }}">Engineering &amp; QC ({{ $stats['qc'] }})</a>
        <a href="{{ route('admin.gallery.index', ['category' => 'dispatch']) }}" class="filter-pill {{ $category === 'dispatch' ? 'is-active' : '' }}">Films &amp; Dispatch ({{ $stats['dispatch'] }})</a>
      </div>
    </div>

    @if ($items->isEmpty())
      <div class="empty-state">
        <strong style="color: #082652; display: block; margin-bottom: 6px;">No gallery photos found</strong>
        <span>Click <strong>+ Add Gallery Photo</strong> in the top bar to upload a photo.</span>
      </div>
    @else
      <div class="admin-gallery-grid">
        @foreach ($items as $item)
          <article class="admin-photo-card">
            <div class="admin-photo-thumb {{ $item->is_contain ? 'is-contain' : '' }}">
              <img src="{{ $item->image_url }}" alt="Gallery photo #{{ $item->id }}" loading="lazy" />
            </div>

            <div class="admin-photo-body" style="padding: 12px 14px;">
              <div class="admin-photo-footer" style="padding-top: 0; border-top: none;">
                <span class="admin-photo-cat" style="margin-bottom: 0;">{{ $item->categoryLabel() }}</span>
                <form method="POST" action="{{ route('admin.gallery.destroy', $item) }}" onsubmit="return confirm('Delete this photo from Gallery?');" style="margin: 0;">
                  @csrf
                  @method('DELETE')
                  <button type="submit" class="btn-bio-danger">Delete</button>
                </form>
              </div>
            </div>
          </article>
        @endforeach
      </div>
    @endif
  </section>
@endsection
