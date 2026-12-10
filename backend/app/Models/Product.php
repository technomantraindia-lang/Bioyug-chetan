<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class Product extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'slug',
        'category',
        'tag',
        'eyebrow',
        'short_description',
        'overview',
        'highlights',
        'compat_tags',
        'image_path',
        'gallery_images',
        'stats',
        'features',
        'spec_models',
        'specs',
        'is_active',
        'sort_order',
    ];

    protected $casts = [
        'highlights' => 'array',
        'compat_tags' => 'array',
        'gallery_images' => 'array',
        'stats' => 'array',
        'features' => 'array',
        'spec_models' => 'array',
        'specs' => 'array',
        'is_active' => 'boolean',
        'sort_order' => 'integer',
    ];

    protected $appends = ['image_url', 'detail_url'];

    public function getImageUrlAttribute(): string
    {
        if (str_starts_with($this->image_path, 'http://') || str_starts_with($this->image_path, 'https://')) {
            return $this->image_path;
        }

        return asset(Storage::url($this->image_path));
    }

    public function getGalleryUrlsAttribute(): array
    {
        $paths = $this->gallery_images ?? [];
        $urls = [$this->image_url];

        foreach ($paths as $p) {
            if ($p) {
                $urls[] = (str_starts_with($p, 'http://') || str_starts_with($p, 'https://'))
                    ? $p
                    : asset(Storage::url($p));
            }
        }

        return array_values(array_unique($urls));
    }

    public function getDetailUrlAttribute(): string
    {
        return route('products.show', $this->slug);
    }
}
