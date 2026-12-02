@extends('layouts.app')

@section('title', 'Daftar Author — BookSales Laravel MVC')

@section('content')
    <div class="page-header">
        <div>
            <span class="page-badge">Laravel MVC &bull; Model Author</span>
            <h1 class="page-title">Daftar Author / Penulis</h1>
            <p class="page-subtitle">
                Menampilkan seluruh data penulis yang diambil dari <code>App\Models\Author</code> melalui <code>AuthorController</code>.
            </p>
        </div>
        <div class="count-pill">
            Total: {{ count($authors) }} Author
        </div>
    </div>

    <div class="glass-card">
        <div class="table-responsive">
            <table>
                <thead>
                    <tr>
                        <th style="width: 60px;">ID</th>
                        <th>Nama Author</th>
                        <th>Email</th>
                        <th>Bidang Keahlian</th>
                        <th>Negara</th>
                        <th>Karya Terbit</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach ($authors as $author)
                        <tr>
                            <td class="text-muted fw-bold">#{{ $author['id'] }}</td>
                            <td class="fw-bold">{{ $author['name'] }}</td>
                            <td class="text-cyan">{{ $author['email'] }}</td>
                            <td>{{ $author['specialty'] }}</td>
                            <td>
                                <span class="pill-badge">{{ $author['country'] }}</span>
                            </td>
                            <td>
                                <span class="pill-badge">{{ $author['published_books'] }} Buku</span>
                            </td>
                        </tr>
                    @endforeach
                </tbody>
            </table>
        </div>
    </div>
@endsection
