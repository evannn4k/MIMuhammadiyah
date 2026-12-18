<?php

use App\Http\Controllers\Guest\CreateContactMessageController;
use App\Http\Controllers\Guest\ViewGuestController;
use Illuminate\Support\Facades\Route;

Route::get('/', [ViewGuestController::class, 'welcome'])->name('welcome');
Route::get('/profil', [ViewGuestController::class, 'profile'])->name('profile');
Route::get('/kontak', [ViewGuestController::class, 'contact'])->name('contact');
Route::post('/kontak', CreateContactMessageController::class)->name('contact.store');
Route::get('/berita', [ViewGuestController::class, 'post'])->name('post');
Route::get('/berita/{slug}', [ViewGuestController::class, 'showPost'])->name('post.show');
Route::get('/galeri', [ViewGuestController::class, 'gallery'])->name('gallery');
Route::get('/prestasi', [ViewGuestController::class, 'achievement'])->name('achievement');
Route::get('/guru-staff', [ViewGuestController::class, 'staff'])->name('staff');
Route::get('/fasilitas', [ViewGuestController::class, 'facility'])->name('facility');