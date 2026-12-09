<?php

use App\Http\Controllers\Api\ArticleController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\SeedController;
use App\Http\Controllers\Api\Admin\ArticleController as AdminArticleController;
use App\Http\Controllers\Api\Admin\CategoryController as AdminCategoryController;
use App\Http\Controllers\Api\Admin\SeedController as AdminSeedController;
use App\Http\Controllers\Api\Admin\StatisticsController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Public Routes
|--------------------------------------------------------------------------
*/
Route::post('/login', [AuthController::class, 'login']);

Route::get('/seeds', [SeedController::class, 'index']);
Route::get('/seeds/{slug}', [SeedController::class, 'show']);
Route::get('/categories', [CategoryController::class, 'index']);
Route::get('/articles', [ArticleController::class, 'index']);
Route::get('/articles/{slug}', [ArticleController::class, 'show']);

/*
|--------------------------------------------------------------------------
| Protected Routes (Admin) - butuh Sanctum Token
|--------------------------------------------------------------------------
*/
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', fn (Request $request) => $request->user());

    Route::prefix('admin')->group(function () {
        Route::get('/statistics', [StatisticsController::class, 'index']);

        // CRUD Seeds (pakai route model binding)
        Route::apiResource('seeds', AdminSeedController::class);

        // CRUD Categories
        Route::apiResource('categories', AdminCategoryController::class);

        // CRUD Articles
        Route::apiResource('articles', AdminArticleController::class);
    });
});