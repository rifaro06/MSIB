<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Book extends Model
{
    protected $fillable = [
        'title',
        'description',
        'author_id',
    ];

    /**
     * Relasi many-to-one: setiap Book dimiliki oleh satu Author.
     */
    public function author(): BelongsTo
    {
        return $this->belongsTo(Author::class);
    }
}
