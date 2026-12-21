<?php

use App\Http\Controllers\Dashboard\DashboardController\ViewDashboardController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', [
        ViewDashboardController::class,
        'index',
    ])->name('dashboard');
});

require __DIR__.'/settings.php';

Route::prefix('dashboard')
    ->name('dashboard.')
    ->group(function () {
        require __DIR__.'/dashboard.php';
    });

require __DIR__.'/guest.php';
