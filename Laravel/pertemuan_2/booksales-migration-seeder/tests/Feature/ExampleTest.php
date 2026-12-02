<?php

namespace Tests\Feature;

use App\Models\Author;
use App\Models\Book;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ExampleTest extends TestCase
{
    use RefreshDatabase;

    public function test_seeder_populates_five_authors_and_five_books_idempotently(): void
    {
        $this->seed(DatabaseSeeder::class);
        $this->seed(DatabaseSeeder::class);

        $this->assertDatabaseCount('authors', 5);
        $this->assertDatabaseCount('books', 5);
    }

    public function test_eloquent_relationships_between_author_and_book(): void
    {
        $this->seed(DatabaseSeeder::class);

        $author = Author::with('books')->first();
        $book = Book::with('author')->first();

        $this->assertNotNull($author);
        $this->assertNotNull($book);
        $this->assertGreaterThanOrEqual(1, $author->books->count());
        $this->assertEquals($book->author_id, $book->author->id);
    }

    public function test_authors_page_displays_all_seeded_authors(): void
    {
        $this->seed(DatabaseSeeder::class);

        $response = $this->get('/authors');
        $response->assertStatus(200);
        $response->assertSee('Ini adalah halaman Author dari buku');

        foreach (Author::all() as $author) {
            $response->assertSee($author->name);
            $response->assertSee($author->description);
        }
    }

    public function test_books_page_displays_all_seeded_books_with_author_name(): void
    {
        $this->seed(DatabaseSeeder::class);

        $response = $this->get('/books');
        $response->assertStatus(200);
        $response->assertSee('Ini adalah halaman Book dari buku');

        foreach (Book::with('author')->get() as $book) {
            $response->assertSee($book->title);
            $response->assertSee($book->description);
            $response->assertSee($book->author->name);
        }
    }
}
