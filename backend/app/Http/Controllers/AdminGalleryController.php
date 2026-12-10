<?php

namespace App\Http\Controllers;

use App\Models\GalleryItem;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\View\View;

class AdminGalleryController extends Controller
{
    private function getStats(): array
    {
        $allItems = GalleryItem::all();

        return [
            'total' => $allItems->count(),
            'plant' => $allItems->filter(fn ($i) => str_contains($i->category, 'plant'))->count(),
            'qc' => $allItems->filter(fn ($i) => str_contains($i->category, 'qc'))->count(),
            'dispatch' => $allItems->filter(fn ($i) => str_contains($i->category, 'dispatch'))->count(),
            'products' => \App\Models\Product::count(),
        ];
    }

    public function dashboard(): View
    {
        $stats = $this->getStats();
        $recentItems = GalleryItem::query()->orderByDesc('id')->take(6)->get();
        $products = \App\Models\Product::query()->orderBy('sort_order')->orderByDesc('id')->get();

        return view('admin.dashboard', compact('stats', 'recentItems', 'products'));
    }

    public function index(Request $request): View
    {
        $category = trim((string) $request->query('category', 'all'));
        $search = trim((string) $request->query('search', ''));

        $query = GalleryItem::query()->orderBy('sort_order')->orderByDesc('id');

        if ($category !== '' && $category !== 'all') {
            $query->where('category', 'like', '%' . $category . '%');
        }

        if ($search !== '') {
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', '%' . $search . '%')
                    ->orWhere('subtitle', 'like', '%' . $search . '%')
                    ->orWhere('tag', 'like', '%' . $search . '%')
                    ->orWhere('caption', 'like', '%' . $search . '%');
            });
        }

        $items = $query->get();
        $stats = $this->getStats();

        return view('admin.gallery.index', compact('items', 'stats', 'category', 'search'));
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'category' => ['required', 'in:plant,qc,dispatch,plant dispatch'],
            'image' => ['required', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
            'title' => ['nullable', 'string', 'max:140'],
        ]);

        $file = $request->file('image');
        $path = $file->store('gallery', 'public');
        $nextOrder = ((int) GalleryItem::max('sort_order')) + 1;

        $categoryNames = [
            'plant' => 'Manufacturing Plant',
            'qc' => 'Engineering & QC',
            'dispatch' => 'Films & Dispatch',
            'plant dispatch' => 'Plant & Dispatch',
        ];
        $autoTitle = trim((string) ($validated['title'] ?? ''));
        if ($autoTitle === '') {
            $autoTitle = ($categoryNames[$validated['category']] ?? 'BIOYUG Gallery') . ' #' . $nextOrder;
        }

        GalleryItem::create([
            'title' => $autoTitle,
            'subtitle' => null,
            'caption' => null,
            'tag' => $categoryNames[$validated['category']] ?? 'BIOYUG Unit',
            'category' => $validated['category'],
            'image_path' => $path,
            'is_contain' => false,
            'is_active' => true,
            'sort_order' => $nextOrder,
        ]);

        return redirect()
            ->route('admin.gallery.index')
            ->with('success', 'Gallery photo uploaded successfully!');
    }

    public function destroy(GalleryItem $galleryItem): RedirectResponse
    {
        $title = $galleryItem->title;

        if ($galleryItem->image_path && Storage::disk('public')->exists($galleryItem->image_path)) {
            Storage::disk('public')->delete($galleryItem->image_path);
        }

        $galleryItem->delete();

        return redirect()
            ->route('admin.gallery.index')
            ->with('success', 'Gallery image "' . $title . '" deleted.');
    }
}
