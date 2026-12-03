<?php

namespace App\Http\Controllers;

use App\Models\Book;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class BookController extends Controller
{
    /**
     * Menampilkan seluruh data Book beserta relasi Genre dan Author.
     */
    public function index(): JsonResponse
    {
        $books = Book::with(['genre', 'author'])->get();

        return response()->json([
            'success' => true,
            'message' => 'Data books berhasil ditampilkan',
            'data' => $books,
        ], 200);
    }

    /**
     * Menyimpan data Book baru (khusus Admin).
     */
    public function store(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'title' => ['required', 'string', 'max:255'],
            'description' => ['required', 'string'],
            'price' => ['required', 'integer', 'min:0'],
            'stock' => ['required', 'integer', 'min:0'],
            'genre_id' => ['required', 'integer', 'exists:genres,id'],
            'author_id' => ['required', 'integer', 'exists:authors,id'],
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validasi data book gagal',
                'errors' => $validator->errors(),
            ], 422);
        }

        $book = Book::create($validator->validated());

        return response()->json([
            'success' => true,
            'message' => 'Data book berhasil ditambahkan',
            'data' => $book->load(['genre', 'author']),
        ], 201);
    }

    /**
     * Menampilkan detail satu Book beserta relasi Genre dan Author.
     */
    public function show($id): JsonResponse
    {
        $book = Book::with(['genre', 'author'])->find($id);

        if (!$book) {
            return response()->json([
                'success' => false,
                'message' => 'Data book tidak ditemukan',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'message' => 'Detail data book berhasil ditampilkan',
            'data' => $book,
        ], 200);
    }

    /**
     * Memperbarui data Book berdasarkan ID (khusus Admin).
     */
    public function update(Request $request, $id): JsonResponse
    {
        $book = Book::find($id);

        if (!$book) {
            return response()->json([
                'success' => false,
                'message' => 'Data book tidak ditemukan',
            ], 404);
        }

        $validator = Validator::make($request->all(), [
            'title' => ['required', 'string', 'max:255'],
            'description' => ['required', 'string'],
            'price' => ['required', 'integer', 'min:0'],
            'stock' => ['required', 'integer', 'min:0'],
            'genre_id' => ['required', 'integer', 'exists:genres,id'],
            'author_id' => ['required', 'integer', 'exists:authors,id'],
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validasi pembaruan data book gagal',
                'errors' => $validator->errors(),
            ], 422);
        }

        $book->update($validator->validated());

        return response()->json([
            'success' => true,
            'message' => 'Data book berhasil diperbarui',
            'data' => $book->load(['genre', 'author']),
        ], 200);
    }

    /**
     * Menghapus data Book berdasarkan ID (khusus Admin).
     */
    public function destroy($id): JsonResponse
    {
        $book = Book::find($id);

        if (!$book) {
            return response()->json([
                'success' => false,
                'message' => 'Data book tidak ditemukan',
            ], 404);
        }

        $book->delete();

        return response()->json([
            'success' => true,
            'message' => 'Data book berhasil dihapus',
        ], 200);
    }
}
