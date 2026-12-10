<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\View\View;

class AdminProductController extends Controller
{
    public function index(Request $request): View
    {
        $search = trim((string) $request->query('search', ''));

        $products = Product::query()
            ->when($search !== '', function ($q) use ($search) {
                $q->where('name', 'like', '%' . $search . '%')
                    ->orWhere('short_description', 'like', '%' . $search . '%')
                    ->orWhere('eyebrow', 'like', '%' . $search . '%');
            })
            ->orderBy('sort_order')
            ->orderByDesc('id')
            ->get();

        return view('admin.products.index', compact('products', 'search'));
    }

    public function create(): View
    {
        return view('admin.products.form', ['product' => new Product()]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $this->validateProduct($request, true);
        $path = $request->file('image')->store('products', 'public');
        $extraImages = $this->storeGalleryImages($request);
        $slug = $this->uniqueSlug($validated['name']);
        $nextOrder = ((int) Product::max('sort_order')) + 1;

        Product::create([
            'name' => $validated['name'],
            'slug' => $slug,
            'category' => $validated['category'] ?? 'Biodegradable & Compostable Machinery',
            'tag' => $validated['tag'] ?? null,
            'eyebrow' => $validated['eyebrow'] ?? null,
            'short_description' => $validated['short_description'] ?? null,
            'overview' => $validated['overview'] ?? null,
            'highlights' => $this->parsePairs($request->input('highlight_title', []), $request->input('highlight_sub', []), 'title', 'subtitle'),
            'compat_tags' => $this->parseTags($request->input('compat_tags_text', '')),
            'image_path' => $path,
            'gallery_images' => $extraImages,
            'stats' => $this->parsePairs($request->input('stat_value', []), $request->input('stat_label', []), 'value', 'label'),
            'features' => $this->parseFeatures($request->input('features_text', '')),
            'spec_models' => $this->parsePairs($request->input('spec_model_name', []), $request->input('spec_model_sub', []), 'name', 'subtitle'),
            'specs' => $this->parseSpecMatrix($request),
            'is_active' => true,
            'sort_order' => $nextOrder,
        ]);

        return redirect()
            ->route('admin.products.index')
            ->with('success', 'Product "' . $validated['name'] . '" added successfully!');
    }

    public function edit(Product $product): View
    {
        return view('admin.products.form', compact('product'));
    }

    public function update(Request $request, Product $product): RedirectResponse
    {
        $validated = $this->validateProduct($request, false);
        $path = $product->image_path;

        if ($request->hasFile('image')) {
            if ($path && Storage::disk('public')->exists($path)) {
                Storage::disk('public')->delete($path);
            }
            $path = $request->file('image')->store('products', 'public');
        }

        $extraImages = $product->gallery_images ?? [];
        $toRemove = $request->input('remove_gallery_images', []);
        if (!empty($toRemove)) {
            $extraImages = array_values(array_filter($extraImages, function ($img) use ($toRemove) {
                if (in_array($img, $toRemove, true)) {
                    if ($img && Storage::disk('public')->exists($img)) {
                        Storage::disk('public')->delete($img);
                    }
                    return false;
                }
                return true;
            }));
        }
        if ($request->hasFile('gallery_images')) {
            foreach ($this->storeGalleryImages($request) as $storedPath) {
                $extraImages[] = $storedPath;
            }
        }

        $product->update([
            'name' => $validated['name'],
            'slug' => $product->name !== $validated['name'] ? $this->uniqueSlug($validated['name'], $product->id) : $product->slug,
            'category' => $validated['category'] ?? $product->category ?? 'Biodegradable & Compostable Machinery',
            'tag' => $validated['tag'] ?? null,
            'eyebrow' => $validated['eyebrow'] ?? null,
            'short_description' => $validated['short_description'] ?? null,
            'overview' => $validated['overview'] ?? null,
            'highlights' => $this->parsePairs($request->input('highlight_title', []), $request->input('highlight_sub', []), 'title', 'subtitle'),
            'compat_tags' => $this->parseTags($request->input('compat_tags_text', '')),
            'image_path' => $path,
            'gallery_images' => $extraImages,
            'stats' => $this->parsePairs($request->input('stat_value', []), $request->input('stat_label', []), 'value', 'label'),
            'features' => $this->parseFeatures($request->input('features_text', '')),
            'spec_models' => $this->parsePairs($request->input('spec_model_name', []), $request->input('spec_model_sub', []), 'name', 'subtitle'),
            'specs' => $this->parseSpecMatrix($request),
        ]);

        return redirect()
            ->route('admin.products.index')
            ->with('success', 'Product "' . $validated['name'] . '" updated successfully!');
    }

    public function destroy(Product $product): RedirectResponse
    {
        $name = $product->name;

        if ($product->image_path && Storage::disk('public')->exists($product->image_path)) {
            Storage::disk('public')->delete($product->image_path);
        }

        foreach ($product->gallery_images ?? [] as $extra) {
            if ($extra && Storage::disk('public')->exists($extra)) {
                Storage::disk('public')->delete($extra);
            }
        }

        $product->delete();

        return redirect()
            ->route('admin.products.index')
            ->with('success', 'Product "' . $name . '" deleted.');
    }

    private function validateProduct(Request $request, bool $requireImage): array
    {
        return $request->validate([
            'name' => ['required', 'string', 'max:180'],
            'category' => ['nullable', 'string', 'max:100'],
            'tag' => ['nullable', 'string', 'max:80'],
            'eyebrow' => ['nullable', 'string', 'max:120'],
            'short_description' => ['nullable', 'string', 'max:1200'],
            'overview' => ['nullable', 'string', 'max:5000'],
            'image' => [$requireImage ? 'required' : 'nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
            'gallery_images' => ['nullable', 'array'],
            'gallery_images.*' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
        ]);
    }

    private function storeGalleryImages(Request $request): array
    {
        $paths = [];
        if ($request->hasFile('gallery_images')) {
            foreach ($request->file('gallery_images') as $file) {
                if ($file && $file->isValid()) {
                    $paths[] = $file->store('products', 'public');
                }
            }
        }

        return $paths;
    }

    private function uniqueSlug(string $name, ?int $ignoreId = null): string
    {
        $base = Str::slug($name) ?: 'product';
        $slug = $base;
        $i = 2;

        while (
            Product::query()
                ->where('slug', $slug)
                ->when($ignoreId, fn ($q) => $q->where('id', '!=', $ignoreId))
                ->exists()
        ) {
            $slug = $base . '-' . $i++;
        }

        return $slug;
    }

    private function parsePairs(array $first, array $second, string $keyA, string $keyB): array
    {
        $out = [];
        foreach ($first as $idx => $a) {
            $valA = trim((string) $a);
            $valB = trim((string) ($second[$idx] ?? ''));
            if ($valA !== '' || $valB !== '') {
                $out[] = [$keyA => $valA, $keyB => $valB];
            }
        }

        return $out;
    }

    private function parseTags(string $raw): array
    {
        $parts = array_map('trim', explode(',', $raw));

        return array_values(array_filter($parts, fn ($t) => $t !== ''));
    }

    private function parseFeatures(string $raw): array
    {
        $lines = preg_split('/\r\n|\r|\n/', $raw) ?: [];

        return array_values(array_filter(array_map('trim', $lines), fn ($line) => $line !== ''));
    }

    private function parseSpecMatrix(Request $request): array
    {
        $labels = $request->input('spec_label', []);
        $matrix = $request->input('spec_values', []);
        $modelNames = $request->input('spec_model_name', []);
        $colCount = max(1, count(array_filter($modelNames, fn ($n) => trim((string) $n) !== '')));
        $specs = [];

        foreach ($labels as $rowIdx => $label) {
            $l = trim((string) $label);
            if ($l === '') {
                continue;
            }
            $rowVals = [];
            for ($c = 0; $c < $colCount; $c++) {
                $rowVals[] = trim((string) ($matrix[$rowIdx][$c] ?? ''));
            }
            if (count(array_filter($rowVals, fn ($v) => $v !== '')) > 0) {
                $specs[] = [
                    'label' => $l,
                    'values' => $rowVals,
                ];
            }
        }

        return $specs;
    }
}
