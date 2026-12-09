<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('seeds', function (Blueprint $table) {
            $table->id();
            // Foreign key ke tabel categories, dengan onDelete restrict agar kategori tidak bisa dihapus jika masih ada bibit
            $table->foreignId('category_id')->constrained('categories')->onDelete('restrict');
            $table->string('name');
            $table->string('slug')->unique();
            $table->text('description');
            $table->decimal('price', 12, 2); // Harga dengan 2 desimal
            $table->enum('stock_status', ['Tersedia', 'Habis'])->default('Tersedia');
            $table->string('image_path')->nullable(); // Path gambar disimpan di storage
            $table->unsignedBigInteger('views_count')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('seeds');
    }
};