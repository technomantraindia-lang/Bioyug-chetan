<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();
            $table->string('category', 100)->default('Blown Film Machinery');
            $table->string('tag', 80)->nullable();
            $table->string('eyebrow', 120)->nullable();
            $table->text('short_description')->nullable();
            $table->text('overview')->nullable();
            $table->string('image_path');
            $table->json('stats')->nullable();
            $table->json('features')->nullable();
            $table->json('specs')->nullable();
            $table->boolean('is_active')->default(true);
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
