<?php

namespace Database\Seeders;

use App\Models\Author;
use Illuminate\Database\Seeder;

class AuthorSeeder extends Seeder
{
    /**
     * Mengisi 5 data dummy Author ke tabel authors.
     */
    public function run(): void
    {
        $authors = [
            [
                'name' => 'Riez Rafa Roro',
                'description' => 'Penulis dan pengembang aplikasi web modern yang berfokus pada arsitektur PHP, Laravel, serta antarmuka React.',
            ],
            [
                'name' => 'Andi Prasetyo',
                'description' => 'Praktisi rekayasa perangkat lunak yang banyak menyusun buku panduan fundamental JavaScript dan Laravel backend.',
            ],
            [
                'name' => 'Dina Sari',
                'description' => 'Pengajar dan penulis buku teknologi frontend, desain komponen deklaratif, serta pengelolaan state aplikasi web.',
            ],
            [
                'name' => 'Budi Wicaksono',
                'description' => 'Arsitek basis data dan RESTful API yang aktif menulis materi optimasi SQL dan keamanan server.',
            ],
            [
                'name' => 'Nabila Safira',
                'description' => 'Penulis buku infrastruktur cloud native, otomatisasi deployment, dan pengujian aplikasi skala produksi.',
            ],
        ];

        foreach ($authors as $author) {
            Author::firstOrCreate(
                ['name' => $author['name']],
                ['description' => $author['description']]
            );
        }
    }
}
