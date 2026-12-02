<?php

namespace App\Http\Controllers;

use App\Models\Author;
use Illuminate\View\View;

class AuthorController extends Controller
{
    /**
     * Menampilkan daftar data Author dari database melalui Eloquent.
     */
    public function index(): View
    {
        $authors = Author::all();

        return view('authors', ['authors' => $authors]);
    }
}
