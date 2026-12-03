<?php

namespace App\Http\Controllers;

use App\Models\Book;
use App\Models\Transaction;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;

class TransactionController extends Controller
{
    /**
     * Menampilkan seluruh transaksi beserta relasi customer dan book (khusus Admin).
     */
    public function index(): JsonResponse
    {
        $transactions = Transaction::with(['customer', 'book.genre', 'book.author'])->get();

        return response()->json([
            'success' => true,
            'message' => 'Seluruh data transaksi berhasil ditampilkan',
            'data' => $transactions,
        ], 200);
    }

    /**
     * Membuat transaksi baru oleh customer terautentikasi dan menghitung total_amount otomatis.
     */
    public function store(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'book_id' => ['required', 'integer', 'exists:books,id'],
            'quantity' => ['required', 'integer', 'min:1'],
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validasi data transaksi gagal',
                'errors' => $validator->errors(),
            ], 422);
        }

        $data = $validator->validated();
        $book = Book::find($data['book_id']);

        if (!$book || $book->stock < $data['quantity']) {
            return response()->json([
                'success' => false,
                'message' => 'Stok buku tidak mencukupi untuk jumlah transaksi yang diminta',
            ], 422);
        }

        $transaction = DB::transaction(function () use ($request, $book, $data) {
            $book->decrement('stock', $data['quantity']);

            return Transaction::create([
                'order_number' => 'ORD-' . strtoupper(Str::random(8)),
                'customer_id' => $request->user()->id,
                'book_id' => $book->id,
                'quantity' => $data['quantity'],
                'total_amount' => $book->price * $data['quantity'],
            ]);
        });

        return response()->json([
            'success' => true,
            'message' => 'Transaksi berhasil dibuat',
            'data' => $transaction->load(['customer', 'book.genre', 'book.author']),
        ], 201);
    }

    /**
     * Menampilkan detail transaksi milik customer yang sedang login.
     */
    public function show(Request $request, $id): JsonResponse
    {
        $transaction = Transaction::with(['customer', 'book.genre', 'book.author'])->find($id);

        if (!$transaction) {
            return response()->json([
                'success' => false,
                'message' => 'Data transaksi tidak ditemukan',
            ], 404);
        }

        if ((int) $transaction->customer_id !== (int) $request->user()->id) {
            return response()->json([
                'success' => false,
                'message' => 'Forbidden. Anda tidak dapat mengakses transaksi milik customer lain.',
            ], 403);
        }

        return response()->json([
            'success' => true,
            'message' => 'Detail transaksi berhasil ditampilkan',
            'data' => $transaction,
        ], 200);
    }

    /**
     * Memperbarui transaksi milik customer yang sedang login dengan menyesuaikan stok buku.
     */
    public function update(Request $request, $id): JsonResponse
    {
        $transaction = Transaction::find($id);

        if (!$transaction) {
            return response()->json([
                'success' => false,
                'message' => 'Data transaksi tidak ditemukan',
            ], 404);
        }

        if ((int) $transaction->customer_id !== (int) $request->user()->id) {
            return response()->json([
                'success' => false,
                'message' => 'Forbidden. Anda tidak dapat mengubah transaksi milik customer lain.',
            ], 403);
        }

        $validator = Validator::make($request->all(), [
            'book_id' => ['sometimes', 'required', 'integer', 'exists:books,id'],
            'quantity' => ['required', 'integer', 'min:1'],
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validasi pembaruan transaksi gagal',
                'errors' => $validator->errors(),
            ], 422);
        }

        $data = $validator->validated();
        $targetBookId = (int) ($data['book_id'] ?? $transaction->book_id);
        $newQuantity = (int) $data['quantity'];
        $targetBook = Book::find($targetBookId);

        if (!$targetBook) {
            return response()->json([
                'success' => false,
                'message' => 'Data buku tidak ditemukan',
            ], 404);
        }

        $availableStock = $targetBookId === (int) $transaction->book_id
            ? $targetBook->stock + $transaction->quantity
            : $targetBook->stock;

        if ($availableStock < $newQuantity) {
            return response()->json([
                'success' => false,
                'message' => 'Stok buku tidak mencukupi untuk pembaruan transaksi',
            ], 422);
        }

        DB::transaction(function () use ($transaction, $targetBookId, $targetBook, $newQuantity) {
            $oldBook = Book::find($transaction->book_id);
            if ($oldBook) {
                $oldBook->increment('stock', $transaction->quantity);
            }

            $freshTargetBook = Book::findOrFail($targetBookId);
            $freshTargetBook->decrement('stock', $newQuantity);

            $transaction->update([
                'book_id' => $targetBookId,
                'quantity' => $newQuantity,
                'total_amount' => $freshTargetBook->price * $newQuantity,
            ]);
        });

        return response()->json([
            'success' => true,
            'message' => 'Transaksi berhasil diperbarui',
            'data' => $transaction->fresh(['customer', 'book.genre', 'book.author']),
        ], 200);
    }

    /**
     * Menghapus data transaksi berdasarkan ID (khusus Admin).
     */
    public function destroy($id): JsonResponse
    {
        $transaction = Transaction::find($id);

        if (!$transaction) {
            return response()->json([
                'success' => false,
                'message' => 'Data transaksi tidak ditemukan',
            ], 404);
        }

        $transaction->delete();

        return response()->json([
            'success' => true,
            'message' => 'Data transaksi berhasil dihapus',
        ], 200);
    }
}
