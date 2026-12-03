<?php

namespace App\Http\Controllers;

use App\Models\Book;
use Illuminate\Http\JsonResponse;

class BookController extends Controller
{
    /**
     * Menampilkan seluruh data Book beserta relasi Author dalam format JSON.
     */
    public function index(): JsonResponse
    {
        $books = Book::with('author')->get();

        return response()->json([
            'message' => 'Data books berhasil ditampilkan',
            'data' => $books,
        ], 200);
    }

    /**
     * Menampilkan detail satu Book beserta relasi Author berdasarkan ID.
     */
    public function show($id): JsonResponse
    {
        $book = Book::with('author')->find($id);

        if (!$book) {
            return response()->json([
                'message' => 'Book tidak ditemukan',
            ], 404);
        }

        return response()->json([
            'message' => 'Detail book berhasil ditampilkan',
            'data' => $book,
        ], 200);
    }
}
