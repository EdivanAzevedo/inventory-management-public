<?php

use Illuminate\Support\Facades\Route;

// O frontend é servido pela SPA Vue em localhost:5173.
// Esta aplicação expõe apenas a API REST em /api/*.
Route::get('/', fn () => response()->json(['api' => 'inventory-management', 'docs' => '/api']));
