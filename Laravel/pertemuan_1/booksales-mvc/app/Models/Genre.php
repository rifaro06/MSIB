<?php

namespace App\Models;

/**
 * Model Genre berbasis array statis (tanpa database).
 */
class Genre
{
    /**
     * Mengembalikan 5 data master Genre dalam bentuk array asosiatif.
     *
     * @return array<int, array<string, int|string>>
     */
    public static function all(): array
    {
        return [
            [
                'id' => 1,
                'name' => 'Pengembangan Web',
                'slug' => 'pengembangan-web',
                'description' => 'Buku dan panduan perancangan aplikasi web modern menggunakan PHP, Laravel, serta JavaScript.',
                'book_count' => 14,
            ],
            [
                'id' => 2,
                'name' => 'Framework Frontend',
                'slug' => 'framework-frontend',
                'description' => 'Pembahasan antarmuka web interaktif berbasis komponen seperti React, Vue, dan manajemen state.',
                'book_count' => 11,
            ],
            [
                'id' => 3,
                'name' => 'Desain UI/UX',
                'slug' => 'desain-ui-ux',
                'description' => 'Prinsip tata letak, tipografi digital, sistem desain responsif, dan pengalaman pengguna.',
                'book_count' => 9,
            ],
            [
                'id' => 4,
                'name' => 'Basis Data & Cloud',
                'slug' => 'basis-data-cloud',
                'description' => 'Perancangan relasional SQL, optimasi indeks query, kontainerisasi Docker, serta arsitektur cloud.',
                'book_count' => 8,
            ],
            [
                'id' => 5,
                'name' => 'Kecerdasan Buatan',
                'slug' => 'kecerdasan-buatan',
                'description' => 'Dasar-dasar analisis data, machine learning praktis, dan pemanfaatan Python untuk AI.',
                'book_count' => 7,
            ],
        ];
    }
}
