<?php

use App\Http\Controllers\AuthorController;
use App\Http\Controllers\BookController;
use Illuminate\Support\Facades\Route;

Route::redirect('/', '/authors');

Route::get('/authors', [AuthorController::class, 'index'])
    ->name('authors.index');

Route::get('/books', [BookController::class, 'index'])
    ->name('books.index');
