<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\GalleryItem;
use Illuminate\Http\JsonResponse;

class GalleryApiController extends Controller
{
    public function index(): JsonResponse
    {
        $items = GalleryItem::query()
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->orderByDesc('id')
            ->get()
            ->map(function (GalleryItem $item) {
                return [
                    'id' => $item->id,
                    'title' => $item->title,
                    'subtitle' => $item->subtitle,
                    'caption' => $item->caption ?: $item->subtitle ?: $item->title,
                    'tag' => $item->tag ?: 'BIOYUG Unit',
                    'category' => $item->category,
                    'is_contain' => $item->is_contain,
                    'image_url' => $item->image_url,
                ];
            });

        return response()
            ->json([
                'success' => true,
                'count' => $items->count(),
                'data' => $items,
            ])
            ->header('Access-Control-Allow-Origin', '*')
            ->header('Access-Control-Allow-Methods', 'GET, OPTIONS');
    }
}
