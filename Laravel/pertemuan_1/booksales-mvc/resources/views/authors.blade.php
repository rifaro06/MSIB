<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Halaman Author</title>
</head>
<body>
    <h1>Ini adalah halaman Author dari buku</h1>

    @foreach ($authors as $author)
        <ul>
            <li>{{ $author['name'] }}</li>
            <li>{{ $author['email'] }}</li>
            <li>{{ $author['specialty'] }}</li>
            <li>{{ $author['country'] }}</li>
        </ul>
    @endforeach
</body>
</html>
