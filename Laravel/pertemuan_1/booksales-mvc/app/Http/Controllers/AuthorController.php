<?php

namespace App\Http\Controllers;

use App\Models\Author;
use Illuminate\View\View;

class AuthorController extends Controller
{
    /**
     * Menampilkan daftar data Author yang diambil dari Model Author.
     */
    public function index(): View
    {
        $authors = Author::all();

        return view('authors.index', [
            'authors' => $authors,
        ]);
    }
}
