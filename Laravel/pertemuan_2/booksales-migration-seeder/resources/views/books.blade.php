<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Halaman Book</title>
</head>
<body>
    <h1>Ini adalah halaman Book dari buku</h1>

    @foreach ($books as $book)
        <ul>
            <li>{{ $book->title }}</li>
            <li>{{ $book->description }}</li>
            <li>{{ $book->author->name }}</li>
        </ul>
    @endforeach
</body>
</html>
