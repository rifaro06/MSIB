<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    /**
     * Mengisi akun awal admin dan customer untuk pengujian autentikasi dan role.
     */
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'admin@booksales.test'],
            [
                'name' => 'Admin BookSales',
                'password' => 'password123',
                'role' => 'admin',
            ]
        );

        User::updateOrCreate(
            ['email' => 'customer@booksales.test'],
            [
                'name' => 'Riez Rafa Roro',
                'password' => 'password123',
                'role' => 'customer',
            ]
        );

        User::updateOrCreate(
            ['email' => 'customer2@booksales.test'],
            [
                'name' => 'Siti Aminah',
                'password' => 'password123',
                'role' => 'customer',
            ]
        );
    }
}
