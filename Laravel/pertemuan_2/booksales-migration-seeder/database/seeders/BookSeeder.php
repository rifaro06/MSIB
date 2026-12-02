<?php

namespace Database\Seeders;

use App\Models\Author;
use App\Models\Book;
use Illuminate\Database\Seeder;

class BookSeeder extends Seeder
{
    /**
     * Mengisi 5 data dummy Book ke tabel books dengan relasi author_id yang valid.
     */
    public function run(): void
    {
        $books = [
            [
                'title' => 'Panduan Praktis Laravel MVC & Migration',
                'description' => 'Membahas penerapan pola Model-View-Controller, perancangan migration database, seeder, dan Eloquent ORM di Laravel.',
                'author_name' => 'Riez Rafa Roro',
            ],
            [
                'title' => 'Dasar Pemrograman Web dengan PHP Modern',
                'description' => 'Materi pengenalan sintaks PHP 8, pemrosesan form, routing, serta integrasi basis data relasional untuk pemula.',
                'author_name' => 'Andi Prasetyo',
            ],
            [
                'title' => 'Membangun Antarmuka Interaktif dengan React',
                'description' => 'Panduan membangun komponen modular, declarative routing, serta komunikasi data dengan REST API.',
                'author_name' => 'Dina Sari',
            ],
            [
                'title' => 'Perancangan Basis Data Relasional & REST API',
                'description' => 'Membahas normalisasi tabel, relasi primary-foreign key, optimasi query, dan pembuatan endpoint API terstruktur.',
                'author_name' => 'Budi Wicaksono',
            ],
            [
                'title' => 'Pengujian & Deployment Aplikasi Laravel',
                'description' => 'Pembahasan penulisan feature test PHPUnit, manajemen environment, dan praktik deployment aplikasi web.',
                'author_name' => 'Nabila Safira',
            ],
        ];

        foreach ($books as $bookData) {
            $author = Author::where('name', $bookData['author_name'])->firstOrFail();

            Book::firstOrCreate(
                ['title' => $bookData['title']],
                [
                    'description' => $bookData['description'],
                    'author_id' => $author->id,
                ]
            );
        }
    }
}
