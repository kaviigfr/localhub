<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\Auth\GoogleController;
use App\Http\Controllers\ListingController;
use App\Http\Controllers\GigController;
use App\Http\Controllers\MessageController;
use App\Http\Controllers\AdminController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\ReviewController;
use App\Http\Controllers\CurrencyController;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard', [
        'myListings' => \App\Models\Listing::where('user_id', auth()->id())->latest()->get(),
        'myGigs'     => \App\Models\Gig::where('user_id', auth()->id())->latest()->get(),
    ]);
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware(['auth'])->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    Route::resource('listings', ListingController::class);
    Route::resource('gigs', GigController::class);

    Route::get('/messages', [MessageController::class, 'index'])->name('messages.index');
    Route::get('/messages/{user}', [MessageController::class, 'show'])->name('messages.show');
    Route::post('/messages', [MessageController::class, 'store'])->name('messages.store');

    Route::post('/reviews', [ReviewController::class, 'store'])->name('reviews.store');
    Route::get('/reviews/{user}', [ReviewController::class, 'userReviews'])->name('reviews.user');

    Route::get('/currency/convert', [CurrencyController::class, 'convert'])->name('currency.convert');

    Route::prefix('admin')->group(function () {
        Route::get('/', [AdminController::class, 'index'])->name('admin.index');
        Route::delete('/users/{user}', [AdminController::class, 'deleteUser'])->name('admin.deleteUser');
        Route::delete('/listings/{listing}', [AdminController::class, 'deleteListing'])->name('admin.deleteListing');
        Route::delete('/gigs/{gig}', [AdminController::class, 'deleteGig'])->name('admin.deleteGig');
        Route::post('/users/{user}/role/{role}', [AdminController::class, 'assignRole'])->name('admin.assignRole');
    });
});

require __DIR__.'/auth.php';

Route::get('auth/google', [GoogleController::class, 'redirect'])->name('google.redirect');
Route::get('auth/google/callback', [GoogleController::class, 'callback'])->name('google.callback');