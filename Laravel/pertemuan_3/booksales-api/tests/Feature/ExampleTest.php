<?php

namespace Tests\Feature;

use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ExampleTest extends TestCase
{
    use RefreshDatabase;

    public function test_api_authors_returns_five_authors_json(): void
    {
        $this->seed(DatabaseSeeder::class);

        $response = $this->getJson('/api/authors');

        $response->assertStatus(200)
            ->assertJsonPath('message', 'Data authors berhasil ditampilkan')
            ->assertJsonCount(5, 'data');
    }

    public function test_api_author_detail_returns_200_and_404_when_missing(): void
    {
        $this->seed(DatabaseSeeder::class);

        $this->getJson('/api/authors/1')
            ->assertStatus(200)
            ->assertJsonPath('message', 'Detail author berhasil ditampilkan')
            ->assertJsonPath('data.id', 1);

        $this->getJson('/api/authors/999')
            ->assertStatus(404)
            ->assertJsonPath('message', 'Author tidak ditemukan');
    }

    public function test_api_books_returns_five_books_with_author_relation_json(): void
    {
        $this->seed(DatabaseSeeder::class);

        $response = $this->getJson('/api/books');

        $response->assertStatus(200)
            ->assertJsonPath('message', 'Data books berhasil ditampilkan')
            ->assertJsonCount(5, 'data')
            ->assertJsonStructure([
                'message',
                'data' => [
                    '*' => ['id', 'title', 'description', 'author_id', 'author' => ['id', 'name', 'description']],
                ],
            ]);
    }

    public function test_api_book_detail_returns_200_with_author_and_404_when_missing(): void
    {
        $this->seed(DatabaseSeeder::class);

        $this->getJson('/api/books/1')
            ->assertStatus(200)
            ->assertJsonPath('message', 'Detail book berhasil ditampilkan')
            ->assertJsonPath('data.id', 1)
            ->assertJsonStructure([
                'message',
                'data' => ['id', 'title', 'description', 'author_id', 'author' => ['id', 'name']],
            ]);

        $this->getJson('/api/books/999')
            ->assertStatus(404)
            ->assertJsonPath('message', 'Book tidak ditemukan');
    }
}
