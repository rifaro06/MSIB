<?php

namespace Tests\Feature;

use App\Models\Author;
use App\Models\Genre;
use Tests\TestCase;

class ExampleTest extends TestCase
{
    public function test_root_redirects_to_genres(): void
    {
        $response = $this->get('/');

        $response->assertRedirect('/genres');
    }

    public function test_genres_page_displays_five_genres_from_model(): void
    {
        $genres = Genre::all();
        $this->assertCount(5, $genres);

        $response = $this->get('/genres');
        $response->assertStatus(200);
        $response->assertSee('Ini adalah halaman Genre dari buku');

        foreach ($genres as $genre) {
            $response->assertSee($genre['name']);
        }
    }

    public function test_authors_page_displays_five_authors_from_model(): void
    {
        $authors = Author::all();
        $this->assertCount(5, $authors);

        $response = $this->get('/authors');
        $response->assertStatus(200);
        $response->assertSee('Ini adalah halaman Author dari buku');

        foreach ($authors as $author) {
            $response->assertSee($author['name']);
        }
    }
}
