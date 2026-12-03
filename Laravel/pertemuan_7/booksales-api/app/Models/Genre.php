<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Genre extends Model
{
    protected $fillable = [
        'name',
        'description',
    ];

    /**
     * Relasi one-to-many: satu Genre memiliki banyak Book.
     */
    public function books(): HasMany
    {
        return $this->hasMany(Book::class, 'genre_id');
    }
}
