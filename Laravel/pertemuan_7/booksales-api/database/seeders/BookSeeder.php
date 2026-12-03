<?php

namespace Database\Seeders;

use App\Models\Author;
use App\Models\Book;
use App\Models\Genre;
use Illuminate\Database\Seeder;

class BookSeeder extends Seeder
{
    /**
     * Mengisi 5 data Book awal lengkap dengan price, stock, genre_id, dan author_id.
     */
    public function run(): void
    {
        $books = [
            [
                'title' => 'Panduan Praktis Laravel MVC & Migration',
                'description' => 'Membahas penerapan pola Model-View-Controller, perancangan migration database, seeder, dan Eloquent ORM di Laravel.',
                'price' => 85000,
                'stock' => 15,
                'genre_name' => 'Pengembangan Web',
                'author_name' => 'Riez Rafa Roro',
            ],
            [
                'title' => 'Dasar Pemrograman Web dengan PHP Modern',
                'description' => 'Materi pengenalan sintaks PHP 8, pemrosesan form, routing, serta integrasi basis data relasional untuk pemula.',
                'price' => 75000,
                'stock' => 20,
                'genre_name' => 'Pengembangan Web',
                'author_name' => 'Andi Prasetyo',
            ],
            [
                'title' => 'Membangun Antarmuka Interaktif dengan React',
                'description' => 'Panduan membangun komponen modular, declarative routing, serta komunikasi data dengan REST API.',
                'price' => 90000,
                'stock' => 12,
                'genre_name' => 'Framework Frontend',
                'author_name' => 'Dina Sari',
            ],
            [
                'title' => 'Perancangan Basis Data Relasional & REST API',
                'description' => 'Membahas normalisasi tabel, relasi primary-foreign key, optimasi query, dan pembuatan endpoint API terstruktur.',
                'price' => 95000,
                'stock' => 10,
                'genre_name' => 'Basis Data & Cloud',
                'author_name' => 'Budi Wicaksono',
            ],
            [
                'title' => 'Pengujian & Deployment Aplikasi Laravel',
                'description' => 'Pembahasan penulisan feature test PHPUnit, manajemen environment, dan praktik deployment aplikasi web.',
                'price' => 88000,
                'stock' => 18,
                'genre_name' => 'Basis Data & Cloud',
                'author_name' => 'Nabila Safira',
            ],
        ];

        foreach ($books as $item) {
            $genre = Genre::where('name', $item['genre_name'])->firstOrFail();
            $author = Author::where('name', $item['author_name'])->firstOrFail();

            Book::firstOrCreate(
                ['title' => $item['title']],
                [
                    'description' => $item['description'],
                    'price' => $item['price'],
                    'stock' => $item['stock'],
                    'genre_id' => $genre->id,
                    'author_id' => $author->id,
                ]
            );
        }
    }
}
