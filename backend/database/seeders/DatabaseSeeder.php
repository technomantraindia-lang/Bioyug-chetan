<?php

namespace Database\Seeders;

use App\Models\GalleryItem;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'admin@bioyug.com'],
            [
                'name' => 'BIOYUG Admin',
                'password' => Hash::make('Bioyug@2026'),
            ]
        );

        if (GalleryItem::count() === 0) {
            $items = [
                [
                    'title' => 'Vadodara Manufacturing Floor',
                    'subtitle' => 'Extrusion plants in operation',
                    'caption' => 'Blown film extrusion lines running inside our Gujarat industrial unit',
                    'tag' => 'Vadodara Unit',
                    'category' => 'plant',
                    'image_path' => 'gallery/g1.jpg',
                    'is_contain' => false,
                    'sort_order' => 1,
                ],
                [
                    'title' => 'Roll Winding Inspection',
                    'subtitle' => 'Engineers checking film tension',
                    'caption' => 'Indian engineers inspecting freshly wound biodegradable film jumbo rolls',
                    'tag' => 'Indian Engineers',
                    'category' => 'qc',
                    'image_path' => 'gallery/g2.jpg',
                    'is_contain' => false,
                    'sort_order' => 2,
                ],
                [
                    'title' => 'Machinery Dispatch Bay',
                    'subtitle' => 'Pre-delivery inspection',
                    'caption' => 'Completed blown film plant undergoing pre-delivery inspection in India',
                    'tag' => 'Pan-India Delivery',
                    'category' => 'plant dispatch',
                    'image_path' => 'gallery/g6.jpg',
                    'is_contain' => false,
                    'sort_order' => 3,
                ],
                [
                    'title' => 'Biodegradable Spiral Die Head',
                    'subtitle' => 'Uniform film thickness engineering',
                    'caption' => 'Custom-engineered stainless-steel spiral die head for uniform gauge distribution',
                    'tag' => 'In-House Machining',
                    'category' => 'qc',
                    'image_path' => 'gallery/att-bio-die-head.png',
                    'is_contain' => true,
                    'sort_order' => 4,
                ],
                [
                    'title' => 'Double Station Surface Winder',
                    'subtitle' => 'Continuous jumbo roll winding',
                    'caption' => 'Dual-shaft automatic surface winder for continuous biodegradable roll output',
                    'tag' => 'High-Speed Winding',
                    'category' => 'dispatch',
                    'image_path' => 'gallery/att-double-winder.png',
                    'is_contain' => true,
                    'sort_order' => 5,
                ],
                [
                    'title' => 'Turnkey Extrusion & Eco Bags',
                    'subtitle' => 'Plant-to-pouch output',
                    'caption' => 'Complete biodegradable blown film line producing corn-starch bags and rolls',
                    'tag' => 'Turnkey Solution',
                    'category' => 'plant dispatch',
                    'image_path' => 'gallery/left.png',
                    'is_contain' => true,
                    'sort_order' => 6,
                ],
            ];

            foreach ($items as $item) {
                GalleryItem::create($item);
            }
        }

        $this->call(ProductSeeder::class);
    }
}
