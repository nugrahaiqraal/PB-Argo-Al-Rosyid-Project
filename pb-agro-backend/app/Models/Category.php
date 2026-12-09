<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Category extends Model
{
    use HasFactory;

    protected $fillable = ['name', 'slug'];

    /**
     * Relasi: Satu kategori memiliki banyak bibit (seeds).
     */
    public function seeds(): HasMany
    {
        return $this->hasMany(Seed::class);
    }
}