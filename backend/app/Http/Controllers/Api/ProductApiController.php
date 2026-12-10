<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\JsonResponse;

class ProductApiController extends Controller
{
    public function index(): JsonResponse
    {
        $products = Product::query()
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->orderByDesc('id')
            ->get()
            ->map(fn (Product $p) => [
                'id' => $p->id,
                'name' => $p->name,
                'slug' => $p->slug,
                'category' => $p->category,
                'tag' => $p->tag,
                'short_description' => $p->short_description,
                'image_url' => $p->image_url,
                'gallery_urls' => $p->gallery_urls,
                'detail_url' => $p->detail_url,
                'stats' => $p->stats ?? [],
            ]);

        return response()
            ->json([
                'success' => true,
                'count' => $products->count(),
                'data' => $products,
            ])
            ->header('Access-Control-Allow-Origin', '*')
            ->header('Access-Control-Allow-Methods', 'GET, OPTIONS');
    }
}
