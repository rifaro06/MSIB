<?php

namespace Tests\Feature;

use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ExampleTest extends TestCase
{
    use RefreshDatabase;

    public function test_auth_register_login_logout_and_token_revocation(): void
    {
        $this->seed(DatabaseSeeder::class);

        // Register creates customer role (ignores admin injection)
        $regRes = $this->postJson('/api/register', [
            'name' => 'Customer Baru',
            'email' => 'baru@booksales.test',
            'password' => 'secret123',
            'role' => 'admin',
        ]);
        $regRes->assertStatus(201)
            ->assertJsonPath('success', true)
            ->assertJsonPath('data.user.role', 'customer')
            ->assertJsonMissingPath('data.user.password');

        // Login with wrong password returns 401
        $this->postJson('/api/login', [
            'email' => 'baru@booksales.test',
            'password' => 'salah123',
        ])->assertStatus(401);

        // Login with valid customer credentials
        $loginRes = $this->postJson('/api/login', [
            'email' => 'baru@booksales.test',
            'password' => 'secret123',
        ]);
        $loginRes->assertStatus(200)
            ->assertJsonPath('data.token_type', 'Bearer');
        $token = $loginRes->json('data.access_token');
        $this->assertNotEmpty($token);

        // Logout revokes token
        $this->withToken($token)
            ->postJson('/api/logout')
            ->assertStatus(200)
            ->assertJsonPath('success', true);
    }

    public function test_public_genre_and_author_read_endpoints_accessible_without_token(): void
    {
        $this->seed(DatabaseSeeder::class);

        $this->getJson('/api/genres')->assertStatus(200)->assertJsonCount(5, 'data');
        $this->getJson('/api/genres/1')->assertStatus(200)->assertJsonPath('data.id', 1);
        $this->getJson('/api/genres/999')->assertStatus(404);

        $this->getJson('/api/authors')->assertStatus(200)->assertJsonCount(5, 'data');
        $this->getJson('/api/authors/1')->assertStatus(200)->assertJsonPath('data.id', 1);
        $this->getJson('/api/authors/999')->assertStatus(404);
    }

    public function test_unauthenticated_and_customer_role_are_blocked_from_admin_endpoints(): void
    {
        $this->seed(DatabaseSeeder::class);

        // Without token -> 401 on Genre & Author write routes (both with & without Accept header)
        $this->postJson('/api/genres', ['name' => 'A', 'description' => 'B'])->assertStatus(401);
        $this->putJson('/api/genres/1', ['name' => 'A', 'description' => 'B'])->assertStatus(401);
        $this->deleteJson('/api/genres/1')->assertStatus(401);
        $this->post('/api/authors', ['name' => 'A', 'description' => 'B'])->assertStatus(401);

        // Login as customer -> 403 Forbidden on all admin write endpoints
        $customerLogin = $this->postJson('/api/login', [
            'email' => 'customer@booksales.test',
            'password' => 'password123',
        ])->assertStatus(200);
        $customerToken = $customerLogin->json('data.access_token');

        $this->withToken($customerToken)
            ->postJson('/api/genres', ['name' => 'Test', 'description' => 'Desc'])
            ->assertStatus(403);

        $this->withToken($customerToken)
            ->putJson('/api/genres/1', ['name' => 'Test', 'description' => 'Desc'])
            ->assertStatus(403);

        $this->withToken($customerToken)
            ->deleteJson('/api/genres/1')
            ->assertStatus(403);

        $this->withToken($customerToken)
            ->postJson('/api/authors', ['name' => 'Test', 'description' => 'Desc'])
            ->assertStatus(403);

        $this->withToken($customerToken)
            ->putJson('/api/authors/1', ['name' => 'Test', 'description' => 'Desc'])
            ->assertStatus(403);

        $this->withToken($customerToken)
            ->deleteJson('/api/authors/1')
            ->assertStatus(403);
    }

    public function test_admin_can_create_update_and_delete_genres_and_authors(): void
    {
        $this->seed(DatabaseSeeder::class);

        $adminLogin = $this->postJson('/api/login', [
            'email' => 'admin@booksales.test',
            'password' => 'password123',
        ])->assertStatus(200);
        $this->assertEquals('admin', $adminLogin->json('data.user.role'));
        $adminToken = $adminLogin->json('data.access_token');

        // Admin validation 422 on Genre
        $this->withToken($adminToken)->postJson('/api/genres', [])->assertStatus(422);

        // Admin Create, Update, Delete Genre
        $gCreate = $this->withToken($adminToken)->postJson('/api/genres', [
            'name' => 'DevOps & Containers',
            'description' => 'Otomasi CI/CD dan orkestrasi kontainer.',
        ])->assertStatus(201);
        $gId = $gCreate->json('data.id');

        $this->withToken($adminToken)->putJson("/api/genres/{$gId}", [
            'name' => 'DevOps Modern',
            'description' => 'Diperbarui.',
        ])->assertStatus(200)->assertJsonPath('data.name', 'DevOps Modern');

        $this->withToken($adminToken)->deleteJson("/api/genres/{$gId}")->assertStatus(200);
        $this->assertDatabaseMissing('genres', ['id' => $gId]);

        // Admin Create, Update, Delete Author
        $aCreate = $this->withToken($adminToken)->postJson('/api/authors', [
            'name' => 'Fajar Ramadhan',
            'description' => 'Penulis arsitektur backend Laravel.',
        ])->assertStatus(201);
        $aId = $aCreate->json('data.id');

        $this->withToken($adminToken)->putJson("/api/authors/{$aId}", [
            'name' => 'Fajar Ramadhan M.Kom',
            'description' => 'Diperbarui.',
        ])->assertStatus(200)->assertJsonPath('data.name', 'Fajar Ramadhan M.Kom');

        $this->withToken($adminToken)->deleteJson("/api/authors/{$aId}")->assertStatus(200);
        $this->assertDatabaseMissing('authors', ['id' => $aId]);
    }
}
