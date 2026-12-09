<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\ArticleResource;
use App\Models\Article;
use Illuminate\Http\Request;

class ArticleController extends Controller
{
    /**
     * GET /api/articles
     */
    public function index(Request $request)
    {
        $query = Article::query();

        if ($request->filled('search')) {
            $query->where('title', 'like', "%{$request->search}%");
        }

        $articles = $query->latest()->paginate($request->input('per_page', 9));

        return ArticleResource::collection($articles);
    }

    /**
     * GET /api/articles/{slug}
     */
    public function show(string $slug)
    {
        $article = Article::where('slug', $slug)->firstOrFail();

        return new ArticleResource($article);
    }
}