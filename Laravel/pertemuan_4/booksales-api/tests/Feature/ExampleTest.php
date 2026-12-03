<?php

namespace Tests\Feature;

use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ExampleTest extends TestCase
{
    use RefreshDatabase;

    public function test_api_genres_index_returns_seeded_genres_json(): void
    {
        $this->seed(DatabaseSeeder::class);

        $response = $this->getJson('/api/genres');

        $response->assertStatus(200)
            ->assertJsonPath('success', true)
            ->assertJsonPath('message', 'Data genres berhasil ditampilkan')
            ->assertJsonCount(5, 'data');
    }

    public function test_api_genres_store_creates_genre_and_validates_input(): void
    {
        $this->seed(DatabaseSeeder::class);

        $this->postJson('/api/genres', [])
            ->assertStatus(422)
            ->assertJsonPath('success', false)
            ->assertJsonStructure(['success', 'message', 'errors' => ['name', 'description']]);

        $payload = [
            'name' => 'Keamanan Aplikasi Web',
            'description' => 'Pembahasan OWASP Top 10, autentikasi aman, validasi input, dan perlindungan API Laravel.',
        ];

        $this->postJson('/api/genres', $payload)
            ->assertStatus(201)
            ->assertJsonPath('success', true)
            ->assertJsonPath('message', 'Data genre berhasil ditambahkan')
            ->assertJsonPath('data.name', 'Keamanan Aplikasi Web');

        $this->assertDatabaseHas('genres', ['name' => 'Keamanan Aplikasi Web']);

        $this->getJson('/api/genres')
            ->assertStatus(200)
            ->assertJsonCount(6, 'data');
    }

    public function test_api_authors_index_returns_seeded_authors_json(): void
    {
        $this->seed(DatabaseSeeder::class);

        $response = $this->getJson('/api/authors');

        $response->assertStatus(200)
            ->assertJsonPath('success', true)
            ->assertJsonPath('message', 'Data authors berhasil ditampilkan')
            ->assertJsonCount(5, 'data');
    }

    public function test_api_authors_store_creates_author_and_validates_input(): void
    {
        $this->seed(DatabaseSeeder::class);

        $this->postJson('/api/authors', [])
            ->assertStatus(422)
            ->assertJsonPath('success', false)
            ->assertJsonStructure(['success', 'message', 'errors' => ['name', 'description']]);

        $payload = [
            'name' => 'Fajar Ramadhan',
            'description' => 'Penulis buku keamanan API, arsitektur microservices, dan pengujian aplikasi backend.',
        ];

        $this->postJson('/api/authors', $payload)
            ->assertStatus(201)
            ->assertJsonPath('success', true)
            ->assertJsonPath('message', 'Data author berhasil ditambahkan')
            ->assertJsonPath('data.name', 'Fajar Ramadhan');

        $this->assertDatabaseHas('authors', ['name' => 'Fajar Ramadhan']);

        $this->getJson('/api/authors')
            ->assertStatus(200)
            ->assertJsonCount(6, 'data');
    }
}
