<?php

namespace Database\Seeders;

use App\Models\Book;
use App\Models\Transaction;
use App\Models\User;
use Illuminate\Database\Seeder;

class TransactionSeeder extends Seeder
{
    /**
     * Mengisi 2 data transaksi awal untuk dua customer berbeda sebagai bahan uji kepemilikan.
     */
    public function run(): void
    {
        $customer1 = User::where('email', 'customer@booksales.test')->firstOrFail();
        $customer2 = User::where('email', 'customer2@booksales.test')->firstOrFail();
        $book1 = Book::firstOrFail();
        $book2 = Book::skip(1)->firstOrFail();

        Transaction::firstOrCreate(
            ['order_number' => 'ORD-2026120301'],
            [
                'customer_id' => $customer1->id,
                'book_id' => $book1->id,
                'quantity' => 2,
                'total_amount' => $book1->price * 2,
            ]
        );

        Transaction::firstOrCreate(
            ['order_number' => 'ORD-2026120302'],
            [
                'customer_id' => $customer2->id,
                'book_id' => $book2->id,
                'quantity' => 1,
                'total_amount' => $book2->price,
            ]
        );
    }
}
