<?php

namespace App\Http\Controllers\Api\Admin;

use App\Helpers\SlugHelper;
use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    public function index()
    {
        return response()->json([
            'data' => Category::withCount('seeds')->orderBy('name')->get(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
        ]);

        $validated['slug'] = SlugHelper::generateUnique($validated['name'], Category::class);

        $category = Category::create($validated);

        return response()->json(['data' => $category, 'message' => 'Kategori berhasil dibuat'], 201);
    }

    public function update(Request $request, Category $category)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
        ]);

        if ($validated['name'] !== $category->name) {
            $validated['slug'] = SlugHelper::generateUnique($validated['name'], Category::class, $category->id);
        }

        $category->update($validated);

        return response()->json(['data' => $category->fresh(), 'message' => 'Kategori berhasil diperbarui']);
    }

    public function destroy(Category $category)
    {
        // Cegah hapus jika masih ada bibit terkait (sesuai FK restrict)
        if ($category->seeds()->exists()) {
            return response()->json([
                'message' => 'Kategori tidak bisa dihapus karena masih memiliki bibit terkait.',
            ], 409);
        }

        $category->delete();

        return response()->json(['message' => 'Kategori berhasil dihapus']);
    }
}