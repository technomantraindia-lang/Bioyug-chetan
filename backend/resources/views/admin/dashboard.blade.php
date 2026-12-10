@extends('admin.layouts.app')

@section('title', 'BIOYUG Admin Dashboard')
@section('page_title', 'Dashboard')

@section('content')
  <section class="dash-hero">
    <div>
      <span class="dash-hero-eyebrow">BIOYUG &bull; Shirke's Ashok Extrutech</span>
      <h1>Welcome Back, {{ auth()->user()->name ?? 'Admin' }}</h1>
      <p>Overview of your BIOYUG Machinery Products and Factory Gallery. Use the sidebar to add, edit, or delete items.</p>
    </div>

    <div style="display: flex; gap: 10px; flex-wrap: wrap;">
      <a href="{{ route('admin.products.create') }}" class="btn-bio-green">
        + Add New Product
      </a>
      <a href="/index.html" target="_blank" class="btn-bio-navy-outline" style="background: rgba(255,255,255,0.12); border-color: rgba(255,255,255,0.3); color: #fff;">
        Open Main Website &nearr;
      </a>
    </div>
  </section>

  <!-- KPI Stats -->
  <section class="kpi-grid" aria-label="Dashboard statistics">
    <div class="kpi-card">
      <span class="kpi-icon" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
      </span>
      <div>
        <strong class="kpi-val">{{ $stats['products'] ?? 0 }}</strong>
        <span class="kpi-label">Active Products</span>
      </div>
    </div>

    <div class="kpi-card">
      <span class="kpi-icon" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
      </span>
      <div>
        <strong class="kpi-val">{{ $stats['total'] }}</strong>
        <span class="kpi-label">Total Gallery Photos</span>
      </div>
    </div>

    <div class="kpi-card">
      <span class="kpi-icon" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M5 21V9l6 4V9l6 4V5h4v16"/></svg>
      </span>
      <div>
        <strong class="kpi-val">{{ $stats['plant'] }}</strong>
        <span class="kpi-label">Manufacturing Plant</span>
      </div>
    </div>

    <div class="kpi-card">
      <span class="kpi-icon" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
      </span>
      <div>
        <strong class="kpi-val">{{ $stats['qc'] }}</strong>
        <span class="kpi-label">Engineering &amp; QC</span>
      </div>
    </div>
  </section>

  <!-- Clean 2-Column Overview (No Duplicate Grids) -->
  <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 22px; align-items: start;">
    <!-- Products Summary -->
    <section class="panel-card">
      <div class="gallery-toolbar" style="margin-bottom: 14px;">
        <div>
          <h3 class="panel-card-title">Products Overview</h3>
          <p class="panel-card-sub" style="margin-bottom: 0;">{{ $products->count() }} machinery lines in database.</p>
        </div>
        <a href="{{ route('admin.products.index') }}" class="btn-bio-navy-outline">Manage Products &rarr;</a>
      </div>

      <div style="display: flex; flex-direction: column; gap: 10px;">
        @foreach ($products as $product)
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 10px 12px; border: 1px solid #e3efe0; border-radius: 12px; background: #fafef9;">
            <span style="font-size: 13.5px; font-weight: 600; color: #082652;">{{ $product->name }}</span>
            <a href="{{ route('admin.products.edit', $product) }}" class="btn-bio-navy-outline" style="padding: 4px 10px; font-size: 11.5px; flex-shrink: 0;">Edit</a>
          </div>
        @endforeach
      </div>
    </section>

    <!-- Gallery Breakdown -->
    <section class="panel-card">
      <div class="gallery-toolbar" style="margin-bottom: 14px;">
        <div>
          <h3 class="panel-card-title">Gallery Breakdown</h3>
          <p class="panel-card-sub" style="margin-bottom: 0;">Distribution of active photos in MySQL.</p>
        </div>
        <a href="{{ route('admin.gallery.index') }}" class="btn-bio-navy-outline">Manage Gallery &rarr;</a>
      </div>

      @php $total = max(1, $stats['total']); @endphp
      <div class="breakdown-list">
        <div>
          <div class="breakdown-row-head">
            <span>Manufacturing Plant</span>
            <span>{{ $stats['plant'] }} photos</span>
          </div>
          <div class="breakdown-track">
            <div class="breakdown-fill" style="width: {{ min(100, round(($stats['plant'] / $total) * 100)) }}%"></div>
          </div>
        </div>

        <div>
          <div class="breakdown-row-head">
            <span>Engineering &amp; QC</span>
            <span>{{ $stats['qc'] }} photos</span>
          </div>
          <div class="breakdown-track">
            <div class="breakdown-fill" style="width: {{ min(100, round(($stats['qc'] / $total) * 100)) }}%"></div>
          </div>
        </div>

        <div>
          <div class="breakdown-row-head">
            <span>Films &amp; Dispatch</span>
            <span>{{ $stats['dispatch'] }} photos</span>
          </div>
          <div class="breakdown-track">
            <div class="breakdown-fill" style="width: {{ min(100, round(($stats['dispatch'] / $total) * 100)) }}%"></div>
          </div>
        </div>
      </div>
    </section>
  </div>
@endsection
