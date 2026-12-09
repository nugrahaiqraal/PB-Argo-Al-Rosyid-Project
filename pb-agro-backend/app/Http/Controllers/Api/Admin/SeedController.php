<?php

namespace App\Http\Controllers\Api\Admin;

use App\Helpers\SlugHelper;
use App\Http\Controllers\Controller;
use App\Http\Resources\SeedResource;
use App\Models\Seed;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class SeedController extends Controller
{
    public function index(Request $request)
    {
        $query = Seed::with('category');

        if ($request->filled('search')) {
            $query->where('name', 'like', "%{$request->search}%");
        }

        $seeds = $query->latest()->paginate($request->input('per_page', 10));

        return SeedResource::collection($seeds);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'category_id' => 'required|exists:categories,id',
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'price' => 'required|numeric|min:0',
            'stock_status' => 'required|in:Tersedia,Habis',
            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
        ]);

        $validated['slug'] = SlugHelper::generateUnique($validated['name'], Seed::class);

        // Upload gambar jika ada
        if ($request->hasFile('image')) {
            $validated['image_path'] = $request->file('image')->store('seeds', 'public');
        }
        unset($validated['image']);

        $seed = Seed::create($validated);

        return (new SeedResource($seed->load('category')))
            ->response()
            ->setStatusCode(201);
    }

    public function show(Seed $seed)
    {
        return new SeedResource($seed->load('category'));
    }

    public function update(Request $request, Seed $seed)
    {
        $validated = $request->validate([
            'category_id' => 'required|exists:categories,id',
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'price' => 'required|numeric|min:0',
            'stock_status' => 'required|in:Tersedia,Habis',
            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
        ]);

        // Update slug jika nama berubah
        if ($validated['name'] !== $seed->name) {
            $validated['slug'] = SlugHelper::generateUnique($validated['name'], Seed::class, $seed->id);
        }

        // Ganti gambar jika ada upload baru
        if ($request->hasFile('image')) {
            if ($seed->image_path) {
                Storage::disk('public')->delete($seed->image_path);
            }
            $validated['image_path'] = $request->file('image')->store('seeds', 'public');
        }
        unset($validated['image']);

        $seed->update($validated);

        return new SeedResource($seed->fresh()->load('category'));
    }

    public function destroy(Seed $seed)
    {
        if ($seed->image_path) {
            Storage::disk('public')->delete($seed->image_path);
        }
        $seed->delete();

        return response()->json(['message' => 'Bibit berhasil dihapus']);
    }
}