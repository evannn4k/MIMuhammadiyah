<?php

use App\Http\Controllers\Guest\WelcomeController;
use Illuminate\Support\Facades\Route;

Route::get("/", [WelcomeController::class, "index"])->name("home");
    