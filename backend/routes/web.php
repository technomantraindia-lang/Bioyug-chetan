<?php

use App\Http\Controllers\AdminAuthController;
use App\Http\Controllers\AdminGalleryController;
use App\Http\Controllers\AdminProductController;
use App\Http\Controllers\Api\GalleryApiController;
use App\Http\Controllers\Api\ProductApiController;
use App\Http\Controllers\ProductController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return auth()->check()
        ? redirect()->route('admin.dashboard')
        : redirect()->route('login');
});

Route::get('/products/{slug}', [ProductController::class, 'show'])->name('products.show');

// Serve main website static pages & assets when navigating from dynamic product pages
$serveStatic = function (string $relativePath) {
    $root = realpath(base_path('..'));
    $full = realpath($root . DIRECTORY_SEPARATOR . str_replace('/', DIRECTORY_SEPARATOR, $relativePath));
    if (!$full || !str_starts_with($full, $root) || !is_file($full)) {
        abort(404);
    }
    $ext = strtolower(pathinfo($full, PATHINFO_EXTENSION));
    $mimes = [
        'html' => 'text/html; charset=UTF-8',
        'css' => 'text/css; charset=UTF-8',
        'js' => 'application/javascript; charset=UTF-8',
        'png' => 'image/png',
        'jpg' => 'image/jpeg',
        'jpeg' => 'image/jpeg',
        'webp' => 'image/webp',
        'svg' => 'image/svg+xml',
        'json' => 'application/json',
    ];
    return response()->file($full, isset($mimes[$ext]) ? ['Content-Type' => $mimes[$ext]] : []);
};

Route::get('/index.html', fn () => $serveStatic('index.html'));
Route::get('/style.css', fn () => $serveStatic('style.css'));
Route::get('/script.js', fn () => $serveStatic('script.js'));
Route::get('/pages/{path}', fn (string $path) => $serveStatic('pages/' . $path))->where('path', '.*');
Route::get('/assect/{path}', fn (string $path) => $serveStatic('assect/' . $path))->where('path', '.*');

Route::get('/api/gallery', [GalleryApiController::class, 'index'])->name('api.gallery.index');
Route::get('/api/products', [ProductApiController::class, 'index'])->name('api.products.index');

Route::prefix('admin')->group(function () {
    Route::get('/login', [AdminAuthController::class, 'showLogin'])->name('login');
    Route::post('/login', [AdminAuthController::class, 'login'])->name('login.submit');
    Route::post('/logout', [AdminAuthController::class, 'logout'])->name('admin.logout');

    Route::middleware('auth')->group(function () {
        Route::get('/', fn () => redirect()->route('admin.dashboard'));
        Route::get('/dashboard', [AdminGalleryController::class, 'dashboard'])->name('admin.dashboard');

        Route::get('/gallery', [AdminGalleryController::class, 'index'])->name('admin.gallery.index');
        Route::post('/gallery', [AdminGalleryController::class, 'store'])->name('admin.gallery.store');
        Route::delete('/gallery/{galleryItem}', [AdminGalleryController::class, 'destroy'])->name('admin.gallery.destroy');

        Route::get('/products', [AdminProductController::class, 'index'])->name('admin.products.index');
        Route::get('/products/create', [AdminProductController::class, 'create'])->name('admin.products.create');
        Route::post('/products', [AdminProductController::class, 'store'])->name('admin.products.store');
        Route::get('/products/{product}/edit', [AdminProductController::class, 'edit'])->name('admin.products.edit');
        Route::put('/products/{product}', [AdminProductController::class, 'update'])->name('admin.products.update');
        Route::delete('/products/{product}', [AdminProductController::class, 'destroy'])->name('admin.products.destroy');
    });
});
