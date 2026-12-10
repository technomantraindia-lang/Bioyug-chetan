<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('products', function (Blueprint $table) {
            $table->json('highlights')->nullable()->after('overview');
            $table->json('compat_tags')->nullable()->after('highlights');
            $table->json('spec_models')->nullable()->after('features');
            $table->json('gallery_images')->nullable()->after('image_path');
        });
    }

    public function down(): void
    {
        Schema::table('products', function (Blueprint $table) {
            $table->dropColumn(['highlights', 'compat_tags', 'spec_models', 'gallery_images']);
        });
    }
};
