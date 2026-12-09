<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Article;
use App\Models\Category;
use App\Models\Seed;

class StatisticsController extends Controller
{
    /**
     * GET /api/admin/statistics
     */
    public function index()
    {
        $totalSeeds = Seed::count();
        $totalArticles = Article::count();
        $totalCategories = Category::count();
        $totalViews = Seed::sum('views_count');

        // 5 bibit terpopuler berdasarkan views_count
        $topSeeds = Seed::with('category')
            ->orderByDesc('views_count')
            ->limit(5)
            ->get()
            ->map(function ($seed) {
                return [
                    'id' => $seed->id,
                    'name' => $seed->name,
                    'views_count' => $seed->views_count,
                    'category' => $seed->category?->name,
                    'image_url' => $seed->image_path ? asset('storage/' . $seed->image_path) : null,
                ];
            });

        return response()->json([
            'data' => [
                'total_seeds' => $totalSeeds,
                'total_articles' => $totalArticles,
                'total_categories' => $totalCategories,
                'total_views' => (int) $totalViews,
                'top_seeds' => $topSeeds,
            ],
        ]);
    }
}