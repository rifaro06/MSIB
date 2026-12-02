<?php

namespace App\Http\Controllers;

use App\Models\Book;
use Illuminate\View\View;

class BookController extends Controller
{
    /**
     * Menampilkan daftar data Book beserta relasi Author melalui Eloquent.
     */
    public function index(): View
    {
        $books = Book::with('author')->get();

        return view('books', ['books' => $books]);
    }
}
