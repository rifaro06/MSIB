@extends('layouts.app')

@section('title', 'Daftar Genre — BookSales Laravel MVC')

@section('content')
    <div class="page-header">
        <div>
            <span class="page-badge">Laravel MVC &bull; Model Genre</span>
            <h1 class="page-title">Daftar Genre Buku</h1>
            <p class="page-subtitle">
                Menampilkan seluruh data genre yang diambil dari <code>App\Models\Genre</code> melalui <code>GenreController</code>.
            </p>
        </div>
        <div class="count-pill">
            Total: {{ count($genres) }} Genre
        </div>
    </div>

    <div class="glass-card">
        <div class="table-responsive">
            <table>
                <thead>
                    <tr>
                        <th style="width: 60px;">ID</th>
                        <th>Nama Genre</th>
                        <th>Kode Slug</th>
                        <th>Deskripsi</th>
                        <th>Jumlah Buku</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach ($genres as $genre)
                        <tr>
                            <td class="text-muted fw-bold">#{{ $genre['id'] }}</td>
                            <td class="fw-bold">{{ $genre['name'] }}</td>
                            <td>
                                <span class="slug-badge">{{ $genre['slug'] }}</span>
                            </td>
                            <td class="text-muted">{{ $genre['description'] }}</td>
                            <td>
                                <span class="pill-badge">{{ $genre['book_count'] }} Buku</span>
                            </td>
                        </tr>
                    @endforeach
                </tbody>
            </table>
        </div>
    </div>
@endsection
