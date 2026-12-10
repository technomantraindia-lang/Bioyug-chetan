<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class GalleryItem extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'subtitle',
        'caption',
        'tag',
        'category',
        'image_path',
        'is_contain',
        'is_active',
        'sort_order',
    ];

    protected $casts = [
        'is_contain' => 'boolean',
        'is_active' => 'boolean',
        'sort_order' => 'integer',
    ];

    protected $appends = ['image_url'];

    public function getImageUrlAttribute(): string
    {
        if (str_starts_with($this->image_path, 'http://') || str_starts_with($this->image_path, 'https://')) {
            return $this->image_path;
        }

        return asset(Storage::url($this->image_path));
    }

    public function categoryLabel(): string
    {
        $parts = preg_split('/\s+/', trim((string) $this->category)) ?: [];
        $map = [
            'plant' => 'Manufacturing Plant',
            'qc' => 'Engineering & QC',
            'dispatch' => 'Films & Dispatch',
        ];

        $labels = array_map(fn ($key) => $map[$key] ?? ucfirst($key), $parts);

        return implode(' • ', $labels);
    }
}
