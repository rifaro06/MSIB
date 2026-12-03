<?php

namespace App\Http\Controllers;

use App\Models\Author;
use Illuminate\Http\JsonResponse;

class AuthorController extends Controller
{
    /**
     * Menampilkan seluruh data Author dalam format JSON.
     */
    public function index(): JsonResponse
    {
        $authors = Author::all();

        return response()->json([
            'message' => 'Data authors berhasil ditampilkan',
            'data' => $authors,
        ], 200);
    }

    /**
     * Menampilkan detail satu Author berdasarkan ID dalam format JSON.
     */
    public function show($id): JsonResponse
    {
        $author = Author::find($id);

        if (!$author) {
            return response()->json([
                'message' => 'Author tidak ditemukan',
            ], 404);
        }

        return response()->json([
            'message' => 'Detail author berhasil ditampilkan',
            'data' => $author,
        ], 200);
    }
}
