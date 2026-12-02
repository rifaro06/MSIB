<?php

namespace App\Http\Controllers;

use App\Models\Genre;
use Illuminate\View\View;

class GenreController extends Controller
{
    /**
     * Menampilkan daftar data Genre yang diambil dari Model Genre.
     */
    public function index(): View
    {
        $genres = Genre::all();

        return view('genres.index', [
            'genres' => $genres,
        ]);
    }
}
