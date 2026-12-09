<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\SeedResource;
use App\Models\Seed;
use Illuminate\Http\Request;

class SeedController extends Controller
{
    /**
     * GET /api/seeds
     * List bibit dengan filter kategori & search.
     */
    public function index(Request $request)
    {
        $query = Seed::with('category');

        // Filter berdasarkan slug kategori (contoh: ?category=mangga)
        if ($request->filled('category')) {
            $query->whereHas('category', function ($q) use ($request) {
                $q->where('slug', $request->category);
            });
        }

        // Search berdasarkan nama atau deskripsi
        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%");
            });
        }

        // Filter stok
        if ($request->filled('stock_status')) {
            $query->where('stock_status', $request->stock_status);
        }

        // Sorting (default: terbaru)
        $sortBy = $request->input('sort_by', 'created_at');
        $sortDir = $request->input('sort_dir', 'desc');
        $allowedSorts = ['created_at', 'price', 'views_count', 'name'];
        if (in_array($sortBy, $allowedSorts)) {
            $query->orderBy($sortBy, $sortDir === 'asc' ? 'asc' : 'desc');
        }

        $seeds = $query->paginate($request->input('per_page', 12));

        return SeedResource::collection($seeds);
    }

    /**
     * GET /api/seeds/{slug}
     * Detail bibit. Logic: views_count + 1 otomatis.
     */
    public function show(string $slug)
    {
        $seed = Seed::with('category')->where('slug', $slug)->firstOrFail();

        // Increment views_count secara atomik (aman dari race condition)
        $seed->increment('views_count');
        $seed->refresh();

        return new SeedResource($seed);
    }
}