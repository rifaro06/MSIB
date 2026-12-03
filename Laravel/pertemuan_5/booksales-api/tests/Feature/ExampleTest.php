<?php

namespace Tests\Feature;

use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ExampleTest extends TestCase
{
    use RefreshDatabase;

    public function test_api_genres_full_crud_and_validation_and_not_found(): void
    {
        $this->seed(DatabaseSeeder::class);

        // 1. GET All Genres (200)
        $this->getJson('/api/genres')
            ->assertStatus(200)
            ->assertJsonPath('success', true)
            ->assertJsonPath('message', 'Data genres berhasil ditampilkan')
            ->assertJsonCount(5, 'data');

        // 2. POST Validation Invalid (422)
        $this->postJson('/api/genres', ['name' => 123])
            ->assertStatus(422)
            ->assertJsonPath('success', false)
            ->assertJsonStructure(['success', 'message', 'errors' => ['name', 'description']]);

        // 3. POST Create Genre (201)
        $createRes = $this->postJson('/api/genres', [
            'name' => 'Keamanan Aplikasi Web',
            'description' => 'Pembahasan OWASP Top 10, autentikasi aman, dan validasi API.',
        ]);
        $createRes->assertStatus(201)
            ->assertJsonPath('success', true)
            ->assertJsonPath('message', 'Data genre berhasil ditambahkan')
            ->assertJsonPath('data.name', 'Keamanan Aplikasi Web');
        $createdId = $createRes->json('data.id');
        $this->assertDatabaseHas('genres', ['id' => $createdId, 'name' => 'Keamanan Aplikasi Web']);

        // 4. GET Show Genre (200) & Not Found (404)
        $this->getJson("/api/genres/{$createdId}")
            ->assertStatus(200)
            ->assertJsonPath('success', true)
            ->assertJsonPath('data.id', $createdId);

        $this->getJson('/api/genres/999')
            ->assertStatus(404)
            ->assertJsonPath('success', false)
            ->assertJsonPath('message', 'Data genre tidak ditemukan');

        $this->getJson('/api/genres/invalid-id')
            ->assertStatus(404)
            ->assertJsonPath('success', false);

        // 5. PUT Update Genre (200), Validation Invalid (422), Not Found (404)
        $this->putJson("/api/genres/{$createdId}", [
            'name' => 'Keamanan API & Cloud',
            'description' => 'Materi pembaruan keamanan REST API modern dan arsitektur cloud.',
        ])->assertStatus(200)
            ->assertJsonPath('success', true)
            ->assertJsonPath('message', 'Data genre berhasil diperbarui')
            ->assertJsonPath('data.name', 'Keamanan API & Cloud');

        $this->assertDatabaseHas('genres', ['id' => $createdId, 'name' => 'Keamanan API & Cloud']);

        $this->putJson("/api/genres/{$createdId}", [])
            ->assertStatus(422)
            ->assertJsonPath('success', false)
            ->assertJsonStructure(['errors' => ['name', 'description']]);

        $this->putJson('/api/genres/999', [
            'name' => 'Tidak Ada',
            'description' => 'Deskripsi',
        ])->assertStatus(404)
            ->assertJsonPath('success', false)
            ->assertJsonPath('message', 'Data genre tidak ditemukan');

        // 6. DELETE Destroy Genre (200) & Not Found (404)
        $this->deleteJson("/api/genres/{$createdId}")
            ->assertStatus(200)
            ->assertJsonPath('success', true)
            ->assertJsonPath('message', 'Data genre berhasil dihapus');

        $this->assertDatabaseMissing('genres', ['id' => $createdId]);

        $this->deleteJson('/api/genres/999')
            ->assertStatus(404)
            ->assertJsonPath('success', false)
            ->assertJsonPath('message', 'Data genre tidak ditemukan');
    }

    public function test_api_authors_full_crud_and_validation_and_not_found(): void
    {
        $this->seed(DatabaseSeeder::class);

        // 1. GET All Authors (200)
        $this->getJson('/api/authors')
            ->assertStatus(200)
            ->assertJsonPath('success', true)
            ->assertJsonPath('message', 'Data authors berhasil ditampilkan')
            ->assertJsonCount(5, 'data');

        // 2. POST Validation Invalid (422)
        $this->postJson('/api/authors', ['name' => ''])
            ->assertStatus(422)
            ->assertJsonPath('success', false)
            ->assertJsonStructure(['success', 'message', 'errors' => ['name', 'description']]);

        // 3. POST Create Author (201)
        $createRes = $this->postJson('/api/authors', [
            'name' => 'Fajar Ramadhan',
            'description' => 'Penulis buku keamanan API, microservices, dan pengujian backend.',
        ]);
        $createRes->assertStatus(201)
            ->assertJsonPath('success', true)
            ->assertJsonPath('message', 'Data author berhasil ditambahkan')
            ->assertJsonPath('data.name', 'Fajar Ramadhan');
        $createdId = $createRes->json('data.id');
        $this->assertDatabaseHas('authors', ['id' => $createdId, 'name' => 'Fajar Ramadhan']);

        // 4. GET Show Author (200) & Not Found (404)
        $this->getJson("/api/authors/{$createdId}")
            ->assertStatus(200)
            ->assertJsonPath('success', true)
            ->assertJsonPath('data.id', $createdId);

        $this->getJson('/api/authors/999')
            ->assertStatus(404)
            ->assertJsonPath('success', false)
            ->assertJsonPath('message', 'Data author tidak ditemukan');

        $this->getJson('/api/authors/invalid-id')
            ->assertStatus(404)
            ->assertJsonPath('success', false);

        // 5. PUT Update Author (200), Validation Invalid (422), Not Found (404)
        $this->putJson("/api/authors/{$createdId}", [
            'name' => 'Fajar Ramadhan S.Kom',
            'description' => 'Praktisi rekayasa backend dan keamanan layanan web Laravel.',
        ])->assertStatus(200)
            ->assertJsonPath('success', true)
            ->assertJsonPath('message', 'Data author berhasil diperbarui')
            ->assertJsonPath('data.name', 'Fajar Ramadhan S.Kom');

        $this->assertDatabaseHas('authors', ['id' => $createdId, 'name' => 'Fajar Ramadhan S.Kom']);

        $this->putJson("/api/authors/{$createdId}", ['description' => 999])
            ->assertStatus(422)
            ->assertJsonPath('success', false)
            ->assertJsonStructure(['errors' => ['name', 'description']]);

        $this->putJson('/api/authors/999', [
            'name' => 'Tidak Ada',
            'description' => 'Deskripsi',
        ])->assertStatus(404)
            ->assertJsonPath('success', false)
            ->assertJsonPath('message', 'Data author tidak ditemukan');

        // 6. DELETE Destroy Author (200) & Not Found (404)
        $this->deleteJson("/api/authors/{$createdId}")
            ->assertStatus(200)
            ->assertJsonPath('success', true)
            ->assertJsonPath('message', 'Data author berhasil dihapus');

        $this->assertDatabaseMissing('authors', ['id' => $createdId]);

        $this->deleteJson('/api/authors/999')
            ->assertStatus(404)
            ->assertJsonPath('success', false)
            ->assertJsonPath('message', 'Data author tidak ditemukan');
    }
}
