@extends('admin.layouts.app')

@section('title', ($product->exists ? 'Edit Product' : 'Add New Product') . ' | BIOYUG Admin')
@section('page_title', $product->exists ? 'Edit Product' : 'Add New Product')

@section('content')
  <section class="panel-card" style="max-width: 1120px;">
    <div class="gallery-toolbar">
      <div>
        <h2 class="panel-card-title">{{ $product->exists ? 'Edit Product Details' : 'Create New Product' }}</h2>
        <p class="panel-card-sub" style="margin-bottom: 0;">Complete detail form matching the BIOYUG Product Detail Page (Showcase, Highlights, Overview, Features &amp; Multi-Model Specification Matrix).</p>
      </div>
      <a href="{{ route('admin.products.index') }}" class="btn-bio-navy-outline">&larr; Back to Products</a>
    </div>

    <form method="POST" action="{{ $product->exists ? route('admin.products.update', $product) : route('admin.products.store') }}" enctype="multipart/form-data">
      @csrf
      @if ($product->exists)
        @method('PUT')
      @endif

      <!-- 1. Core Info -->
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px;">
        <div class="form-group">
          <label for="name">Product Name *</label>
          <input id="name" type="text" name="name" class="form-control" value="{{ old('name', $product->name) }}" placeholder="e.g. Biodegradable / Compostable Mono Layer Blown Film Plant" required />
        </div>

        <div class="form-group">
          <label for="eyebrow">Eyebrow Subtitle</label>
          <input id="eyebrow" type="text" name="eyebrow" class="form-control" value="{{ old('eyebrow', $product->eyebrow) }}" placeholder="e.g. MONO LAYER COMPOSTABLE EXTRUSION" />
        </div>
      </div>

      <!-- 2. Images -->
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px;">
        <div class="form-group">
          <label for="productImageInput">Main Product Image {{ $product->exists ? '(Optional on edit)' : '*' }}</label>
          <div class="upload-dropzone">
            <input id="productImageInput" type="file" name="image" accept="image/jpeg,image/png,image/webp" {{ $product->exists ? '' : 'required' }} />
            <div id="productUploadPlaceholder" style="{{ $product->exists ? 'display:none;' : '' }}">
              <strong style="color: #082652; display: block; margin-bottom: 4px;">Click or drag main product photo</strong>
              <span style="font-size: 12px; color: #586e82;">Transparent PNG or studio photo (max 5 MB)</span>
            </div>
            <img id="productUploadPreview" class="upload-preview {{ $product->exists ? 'is-shown' : '' }}" src="{{ $product->exists ? $product->image_url : '' }}" alt="Product preview" style="object-fit: contain; background: #fff;" />
          </div>
        </div>

        <div class="form-group">
          <label for="galleryImagesInput">Extra Thumbnail Images (Optional)</label>
          <div class="upload-dropzone">
            <input id="galleryImagesInput" type="file" name="gallery_images[]" accept="image/jpeg,image/png,image/webp" multiple />
            <div id="galleryUploadPlaceholder">
              <strong style="color: #082652; display: block; margin-bottom: 4px;">Add extra angle photos</strong>
              <span style="font-size: 12px; color: #586e82;">Select multiple images for thumbnail switcher</span>
            </div>
            <div id="galleryImagesPreviewGrid" style="display: none; grid-template-columns: repeat(auto-fill, minmax(74px, 1fr)); gap: 8px; margin-top: 10px;"></div>
          </div>

          @if ($product->exists && !empty($product->gallery_images))
            <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(96px, 1fr)); gap: 10px; margin-top: 10px;">
              @foreach ($product->gallery_images as $gPath)
                <label style="display: flex; flex-direction: column; align-items: center; gap: 5px; padding: 6px; border: 1px solid #d2ecc5; border-radius: 10px; background: #fff; cursor: pointer; font-size: 11px; color: #b42318;">
                  <img src="{{ asset(\Illuminate\Support\Facades\Storage::url($gPath)) }}" alt="Extra thumbnail" style="width: 100%; height: 58px; object-fit: contain; border-radius: 6px;" />
                  <span style="display: inline-flex; align-items: center; gap: 4px;">
                    <input type="checkbox" name="remove_gallery_images[]" value="{{ $gPath }}" /> Remove
                  </span>
                </label>
              @endforeach
            </div>
          @endif
        </div>
      </div>

      <!-- 3. Descriptions -->
      <div class="form-group">
        <label for="short_description">Short Lead Description (Showcase &amp; Hero)</label>
        <textarea id="short_description" name="short_description" rows="2" class="form-control" placeholder="Specially engineered for manufacturing high-quality films using compostable and biodegradable raw materials...">{{ old('short_description', $product->short_description) }}</textarea>
      </div>

      <div class="form-group">
        <label for="overview">Product Overview (First line = Highlighted Lead Box, next lines = Paragraphs)</label>
        <textarea id="overview" name="overview" rows="4" class="form-control" placeholder="Paragraph 1 (Lead highlight)...&#10;Paragraph 2...&#10;Paragraph 3...">{{ old('overview', $product->overview) }}</textarea>
      </div>

      <!-- 4. 4 Feature Highlight Boxes -->
      @php
        $highlights = $product->highlights ?? [];
        while (count($highlights) < 4) { $highlights[] = ['title' => '', 'subtitle' => '']; }
      @endphp
      <div class="form-group">
        <label>4 Showcase Highlight Boxes (Title + Subtitle)</label>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px;">
          @for ($i = 0; $i < 4; $i++)
            <div style="padding: 12px; border: 1.5px solid #e3efe0; border-radius: 12px; background: #fafef9;">
              <input type="text" name="highlight_title[]" class="form-control" style="margin-bottom: 8px;" value="{{ old('highlight_title.' . $i, $highlights[$i]['title'] ?? '') }}" placeholder="Title (e.g. High L/D Screw &amp; Barrel)" />
              <input type="text" name="highlight_sub[]" class="form-control" value="{{ old('highlight_sub.' . $i, $highlights[$i]['subtitle'] ?? '') }}" placeholder="Subtitle (e.g. Uniform melt quality)" />
            </div>
          @endfor
        </div>
      </div>

      <!-- 5. 3 Performance Stats -->
      @php
        $stats = $product->stats ?? [];
        while (count($stats) < 3) { $stats[] = ['value' => '', 'label' => '']; }
      @endphp
      <div class="form-group">
        <label>3 Key Stat Numbers (Value + Label)</label>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px;">
          @for ($i = 0; $i < 3; $i++)
            <div style="padding: 12px; border: 1.5px solid #e3efe0; border-radius: 12px; background: #fafef9;">
              <input type="text" name="stat_value[]" class="form-control" style="margin-bottom: 8px;" value="{{ old('stat_value.' . $i, $stats[$i]['value'] ?? '') }}" placeholder="Value (e.g. 10–100)" />
              <input type="text" name="stat_label[]" class="form-control" value="{{ old('stat_label.' . $i, $stats[$i]['label'] ?? '') }}" placeholder="Label (e.g. Micron Range)" />
            </div>
          @endfor
        </div>
      </div>

      <!-- 6. Overview Compatibility Chips & Key Features -->
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px;">
        <div class="form-group">
          <label for="compat_tags_text">Overview Bottom Chips (Comma separated)</label>
          <input id="compat_tags_text" type="text" name="compat_tags_text" class="form-control" value="{{ old('compat_tags_text', is_array($product->compat_tags) ? implode(', ', $product->compat_tags) : '') }}" placeholder="PBAT / PLA / Starch Blends, 10–150 Microns, Semi &amp; Fully Automatic" />
        </div>

        <div class="form-group">
          <label for="features_text">Key Features (One feature per line)</label>
          <textarea id="features_text" name="features_text" rows="4" class="form-control" placeholder="Specially designed screw and barrel for compostable materials&#10;Uniform melt quality and stable bubble formation">{{ old('features_text', is_array($product->features) ? implode("\n", $product->features) : '') }}</textarea>
        </div>
      </div>

      <!-- 7. Multi-Model Specification Matrix -->
      @php
        $specModels = $product->spec_models ?? [['name' => 'Model 1', 'subtitle' => 'Standard']];
        if (empty($specModels)) { $specModels = [['name' => 'Details', 'subtitle' => 'Standard']]; }
        $specs = $product->specs ?? [['label' => '', 'values' => ['']]];
        if (empty($specs)) { $specs = [['label' => '', 'values' => array_fill(0, count($specModels), '')]]; }
      @endphp
      <div class="form-group" style="margin-top: 8px; padding: 18px; border: 1.5px solid #d2ecc5; border-radius: 16px; background: #fafef9;">
        <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; margin-bottom: 12px;">
          <div>
            <label style="margin: 0; font-size: 14px;">Product Specification Table (Multi-Model Matrix)</label>
            <span style="font-size: 12px; color: #586e82;">First row is highlighted in bold; last row gets green output pills automatically.</span>
          </div>
          <div style="display: flex; gap: 8px;">
            <button type="button" id="addModelColBtn" class="btn-bio-navy-outline" style="padding: 6px 12px; font-size: 12px;">+ Add Model Column</button>
            <button type="button" id="addSpecRowBtn" class="btn-bio-green" style="padding: 6px 12px; font-size: 12px;">+ Add Spec Row</button>
          </div>
        </div>

        <div style="overflow-x: auto;">
          <table id="specMatrixTable" style="width: 100%; border-collapse: collapse; min-width: 620px;">
            <thead>
              <tr id="specModelHeaderRow">
                <th style="text-align: left; padding: 8px; width: 220px; font-size: 12px; color: #082652;">Specification Parameter</th>
                @foreach ($specModels as $mIdx => $model)
                  <th class="model-col-cell" style="padding: 8px; vertical-align: top;">
                    <div style="display: flex; align-items: center; justify-content: space-between; gap: 6px; margin-bottom: 6px;">
                      <span style="font-size: 11px; font-weight: 700; color: #586e82; text-transform: uppercase;">Model</span>
                      <button type="button" class="btn-bio-danger remove-model-col" title="Remove column" style="padding: 2px 8px; font-size: 11px; line-height: 1.4;">&times; Col</button>
                    </div>
                    <input type="text" name="spec_model_name[]" class="form-control" style="margin-bottom: 6px;" value="{{ $model['name'] ?? '' }}" placeholder="Model (e.g. AE-2035)" />
                    <input type="text" name="spec_model_sub[]" class="form-control" style="font-size: 12px;" value="{{ $model['subtitle'] ?? '' }}" placeholder="Badge (e.g. Compact Line)" />
                  </th>
                @endforeach
                <th style="width: 44px;"></th>
              </tr>
            </thead>
            <tbody id="specMatrixBody">
              @foreach ($specs as $rIdx => $spec)
                @php
                  $rowVals = $spec['values'] ?? (isset($spec['value']) ? [$spec['value']] : []);
                @endphp
                <tr class="spec-matrix-row">
                  <td style="padding: 6px 8px;">
                    <input type="text" name="spec_label[]" class="form-control" value="{{ $spec['label'] ?? '' }}" placeholder="e.g. Screw Dia." />
                  </td>
                  @foreach ($specModels as $mIdx => $model)
                    <td class="spec-val-cell" style="padding: 6px 8px;">
                      <input type="text" name="spec_values[{{ $rIdx }}][]" class="form-control" value="{{ $rowVals[$mIdx] ?? '' }}" placeholder="Value" />
                    </td>
                  @endforeach
                  <td style="padding: 6px 4px; text-align: center;">
                    <button type="button" class="btn-bio-danger remove-spec-row" style="padding: 7px 11px;">&times;</button>
                  </td>
                </tr>
              @endforeach
            </tbody>
          </table>
        </div>
      </div>

      <div style="margin-top: 22px; display: flex; gap: 12px; flex-wrap: wrap;">
        <button type="submit" class="btn-bio-green">{{ $product->exists ? 'Save Product Changes' : '+ Create Product' }}</button>
        <a href="{{ route('admin.products.index') }}" class="btn-bio-navy-outline">Cancel</a>
      </div>
    </form>
  </section>
@endsection

@push('scripts')
<script>
  const pInput = document.getElementById('productImageInput');
  const pPrev = document.getElementById('productUploadPreview');
  const pPlace = document.getElementById('productUploadPlaceholder');
  if (pInput && pPrev) {
    pInput.addEventListener('change', () => {
      const file = pInput.files && pInput.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        pPrev.src = e.target.result;
        pPrev.classList.add('is-shown');
        if (pPlace) pPlace.style.display = 'none';
      };
      reader.readAsDataURL(file);
    });
  }

  const gInput = document.getElementById('galleryImagesInput');
  const gGrid = document.getElementById('galleryImagesPreviewGrid');
  const gPlace = document.getElementById('galleryUploadPlaceholder');
  if (gInput && gGrid) {
    gInput.addEventListener('change', () => {
      gGrid.innerHTML = '';
      const files = Array.from(gInput.files || []);
      if (!files.length) {
        gGrid.style.display = 'none';
        if (gPlace) gPlace.style.display = 'block';
        return;
      }
      if (gPlace) gPlace.style.display = 'none';
      gGrid.style.display = 'grid';
      files.forEach((file) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          const img = document.createElement('img');
          img.src = e.target.result;
          img.alt = file.name;
          img.style.cssText = 'width: 100%; height: 68px; object-fit: contain; background: #fff; border: 1px solid #d2ecc5; border-radius: 8px; padding: 4px;';
          gGrid.appendChild(img);
        };
        reader.readAsDataURL(file);
      });
    });
  }

  const headerRow = document.getElementById('specModelHeaderRow');
  const matrixBody = document.getElementById('specMatrixBody');
  const addColBtn = document.getElementById('addModelColBtn');
  const addRowBtn = document.getElementById('addSpecRowBtn');

  const reindexRows = () => {
    Array.from(matrixBody.querySelectorAll('.spec-matrix-row')).forEach((tr, rIdx) => {
      tr.querySelectorAll('.spec-val-cell input').forEach((inp) => {
        inp.name = `spec_values[${rIdx}][]`;
      });
    });
  };

  if (addColBtn && headerRow && matrixBody) {
    addColBtn.addEventListener('click', () => {
      const currentCols = headerRow.querySelectorAll('.model-col-cell').length;
      if (currentCols >= 6) return;
      const th = document.createElement('th');
      th.className = 'model-col-cell';
      th.style.cssText = 'padding: 8px; vertical-align: top;';
      th.innerHTML = `
        <div style="display: flex; align-items: center; justify-content: space-between; gap: 6px; margin-bottom: 6px;">
          <span style="font-size: 11px; font-weight: 700; color: #586e82; text-transform: uppercase;">Model</span>
          <button type="button" class="btn-bio-danger remove-model-col" title="Remove column" style="padding: 2px 8px; font-size: 11px; line-height: 1.4;">&times; Col</button>
        </div>
        <input type="text" name="spec_model_name[]" class="form-control" style="margin-bottom: 6px;" placeholder="Model ${currentCols + 1}" />
        <input type="text" name="spec_model_sub[]" class="form-control" style="font-size: 12px;" placeholder="Badge (e.g. Heavy Duty)" />
      `;
      headerRow.insertBefore(th, headerRow.lastElementChild);

      Array.from(matrixBody.querySelectorAll('.spec-matrix-row')).forEach((tr, rIdx) => {
        const td = document.createElement('td');
        td.className = 'spec-val-cell';
        td.style.cssText = 'padding: 6px 8px;';
        td.innerHTML = `<input type="text" name="spec_values[${rIdx}][]" class="form-control" placeholder="Value" />`;
        tr.insertBefore(td, tr.lastElementChild);
      });
    });

    headerRow.addEventListener('click', (e) => {
      const btn = e.target.closest('.remove-model-col');
      if (!btn) return;
      const colCells = Array.from(headerRow.querySelectorAll('.model-col-cell'));
      if (colCells.length <= 1) return;
      const th = btn.closest('.model-col-cell');
      const colIdx = colCells.indexOf(th);
      if (colIdx === -1) return;
      th.remove();
      Array.from(matrixBody.querySelectorAll('.spec-matrix-row')).forEach((tr) => {
        const tds = tr.querySelectorAll('.spec-val-cell');
        if (tds[colIdx]) tds[colIdx].remove();
      });
      reindexRows();
    });
  }

  if (addRowBtn && headerRow && matrixBody) {
    addRowBtn.addEventListener('click', () => {
      const colCount = headerRow.querySelectorAll('.model-col-cell').length;
      const rIdx = matrixBody.querySelectorAll('.spec-matrix-row').length;
      const tr = document.createElement('tr');
      tr.className = 'spec-matrix-row';
      let cells = `<td style="padding: 6px 8px;"><input type="text" name="spec_label[]" class="form-control" placeholder="Parameter" /></td>`;
      for (let i = 0; i < colCount; i++) {
        cells += `<td class="spec-val-cell" style="padding: 6px 8px;"><input type="text" name="spec_values[${rIdx}][]" class="form-control" placeholder="Value" /></td>`;
      }
      cells += `<td style="padding: 6px 4px; text-align: center;"><button type="button" class="btn-bio-danger remove-spec-row" style="padding: 7px 11px;">&times;</button></td>`;
      tr.innerHTML = cells;
      matrixBody.appendChild(tr);
    });

    matrixBody.addEventListener('click', (e) => {
      if (e.target.classList.contains('remove-spec-row') && matrixBody.children.length > 1) {
        e.target.closest('.spec-matrix-row').remove();
        reindexRows();
      }
    });
  }
</script>
@endpush
