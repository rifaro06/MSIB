<?php

namespace Database\Seeders;

use App\Models\Genre;
use Illuminate\Database\Seeder;

class GenreSeeder extends Seeder
{
    /**
     * Mengisi 5 data awal Genre ke tabel genres.
     */
    public function run(): void
    {
        $genres = [
            [
                'name' => 'Pengembangan Web',
                'description' => 'Buku dan panduan perancangan aplikasi web modern menggunakan PHP, Laravel, serta JavaScript.',
            ],
            [
                'name' => 'Framework Frontend',
                'description' => 'Pembahasan antarmuka web interaktif berbasis komponen seperti React, Vue, dan manajemen state.',
            ],
            [
                'name' => 'Desain UI/UX',
                'description' => 'Prinsip tata letak, tipografi digital, sistem desain responsif, dan pengalaman pengguna.',
            ],
            [
                'name' => 'Basis Data & Cloud',
                'description' => 'Perancangan relasional SQL, optimasi indeks query, kontainerisasi Docker, serta arsitektur cloud.',
            ],
            [
                'name' => 'Kecerdasan Buatan',
                'description' => 'Dasar-dasar analisis data, machine learning praktis, dan pemanfaatan Python untuk AI.',
            ],
        ];

        foreach ($genres as $genre) {
            Genre::firstOrCreate(
                ['name' => $genre['name']],
                ['description' => $genre['description']]
            );
        }
    }
}
