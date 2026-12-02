<?php

namespace App\Models;

/**
 * Model Author berbasis array statis (tanpa database).
 */
class Author
{
    /**
     * Mengembalikan 5 data master Author dalam bentuk array asosiatif.
     *
     * @return array<int, array<string, int|string>>
     */
    public static function all(): array
    {
        return [
            [
                'id' => 1,
                'name' => 'Riez Rafa Roro',
                'email' => 'riezrafaroro@gmail.com',
                'specialty' => 'Web Architecture & UI/UX',
                'country' => 'Indonesia',
                'published_books' => 4,
            ],
            [
                'id' => 2,
                'name' => 'Andi Prasetyo',
                'email' => 'andi.prasetyo@booksales.id',
                'specialty' => 'Laravel & Backend PHP',
                'country' => 'Indonesia',
                'published_books' => 6,
            ],
            [
                'id' => 3,
                'name' => 'Dina Sari',
                'email' => 'dina.sari@booksales.id',
                'specialty' => 'React & Frontend Systems',
                'country' => 'Indonesia',
                'published_books' => 5,
            ],
            [
                'id' => 4,
                'name' => 'Budi Wicaksono',
                'email' => 'budi.wicaksono@booksales.id',
                'specialty' => 'Database & REST API',
                'country' => 'Indonesia',
                'published_books' => 4,
            ],
            [
                'id' => 5,
                'name' => 'Nabila Safira',
                'email' => 'nabila.safira@booksales.id',
                'specialty' => 'Cloud & DevOps Engineering',
                'country' => 'Singapura',
                'published_books' => 3,
            ],
        ];
    }
}
