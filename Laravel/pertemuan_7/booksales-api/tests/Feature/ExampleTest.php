<?php

namespace Tests\Feature;

use App\Models\Book;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ExampleTest extends TestCase
{
    use RefreshDatabase;

    private function loginAs(string $email, string $password = 'password123'): string
    {
        $res = $this->postJson('/api/login', [
            'email' => $email,
            'password' => $password,
        ])->assertStatus(200);

        return $res->json('data.access_token');
    }

    private function asToken(string $token): self
    {
        $this->app['auth']->forgetGuards();

        return $this->withToken($token);
    }

    public function test_transaction_endpoints_require_authentication(): void
    {
        $this->seed(DatabaseSeeder::class);

        $this->getJson('/api/transactions')->assertStatus(401);
        $this->postJson('/api/transactions', ['book_id' => 1, 'quantity' => 1])->assertStatus(401);
        $this->getJson('/api/transactions/1')->assertStatus(401);
        $this->putJson('/api/transactions/1', ['quantity' => 2])->assertStatus(401);
        $this->deleteJson('/api/transactions/1')->assertStatus(401);
    }

    public function test_customer_can_create_show_update_own_transaction_with_relations_and_stock_adjustment(): void
    {
        $this->seed(DatabaseSeeder::class);
        $customer1Token = $this->loginAs('customer@booksales.test');

        $initialStock = Book::findOrFail(1)->stock; // 15

        // Create transaction by customer1
        $createRes = $this->withToken($customer1Token)
            ->postJson('/api/transactions', [
                'book_id' => 1,
                'quantity' => 2,
            ]);

        $createRes->assertStatus(201)
            ->assertJsonPath('success', true)
            ->assertJsonPath('data.quantity', 2)
            ->assertJsonPath('data.total_amount', 170000)
            ->assertJsonPath('data.customer.email', 'customer@booksales.test')
            ->assertJsonPath('data.book.id', 1)
            ->assertJsonMissingPath('data.customer.password');

        $txId = $createRes->json('data.id');
        $this->assertEquals($initialStock - 2, Book::findOrFail(1)->stock);

        // Customer1 can show own transaction
        $this->withToken($customer1Token)
            ->getJson("/api/transactions/{$txId}")
            ->assertStatus(200)
            ->assertJsonPath('data.id', $txId)
            ->assertJsonPath('data.book.author.id', 1)
            ->assertJsonMissingPath('data.customer.password');

        // Customer1 can update own transaction (quantity 2 -> 3)
        $this->withToken($customer1Token)
            ->putJson("/api/transactions/{$txId}", [
                'book_id' => 1,
                'quantity' => 3,
            ])
            ->assertStatus(200)
            ->assertJsonPath('data.quantity', 3)
            ->assertJsonPath('data.total_amount', 255000);

        $this->assertEquals($initialStock - 3, Book::findOrFail(1)->stock);
    }

    public function test_customer_cannot_access_other_customer_transaction_read_all_or_delete(): void
    {
        $this->seed(DatabaseSeeder::class);
        $customer1Token = $this->loginAs('customer@booksales.test');
        $customer2Token = $this->loginAs('customer2@booksales.test');

        // Transaction ID 1 belongs to customer1, ID 2 belongs to customer2
        // Customer1 cannot read all transactions (admin only -> 403)
        $this->asToken($customer1Token)->getJson('/api/transactions')->assertStatus(403);

        // Customer1 cannot delete transaction (admin only -> 403)
        $this->asToken($customer1Token)->deleteJson('/api/transactions/1')->assertStatus(403);

        // Customer2 cannot show or update Customer1's transaction (ownership -> 403)
        $this->asToken($customer2Token)->getJson('/api/transactions/1')->assertStatus(403);
        $this->asToken($customer2Token)->putJson('/api/transactions/1', ['quantity' => 5])->assertStatus(403);

        // Customer2 CAN show own transaction ID 2
        $this->asToken($customer2Token)->getJson('/api/transactions/2')->assertStatus(200);
    }

    public function test_admin_can_read_all_and_delete_transactions_but_cannot_create_update_or_show_as_customer(): void
    {
        $this->seed(DatabaseSeeder::class);
        $adminToken = $this->loginAs('admin@booksales.test');

        // Admin reads all transactions with customer and book relations, zero password leak
        $listRes = $this->withToken($adminToken)->getJson('/api/transactions');
        $listRes->assertStatus(200)
            ->assertJsonCount(2, 'data')
            ->assertJsonMissingPath('data.0.customer.password')
            ->assertJsonStructure([
                'success',
                'message',
                'data' => [
                    '*' => ['id', 'order_number', 'customer_id', 'book_id', 'quantity', 'total_amount', 'customer', 'book'],
                ],
            ]);

        // Admin blocked from customer-only create/show/update routes (403)
        $this->withToken($adminToken)->postJson('/api/transactions', ['book_id' => 1, 'quantity' => 1])->assertStatus(403);
        $this->withToken($adminToken)->getJson('/api/transactions/1')->assertStatus(403);
        $this->withToken($adminToken)->putJson('/api/transactions/1', ['quantity' => 1])->assertStatus(403);

        // Admin deletes transaction ID 2, and gets 404 when missing
        $this->withToken($adminToken)->deleteJson('/api/transactions/2')->assertStatus(200);
        $this->assertDatabaseMissing('transactions', ['id' => 2]);
        $this->withToken($adminToken)->deleteJson('/api/transactions/999')->assertStatus(404);
    }

    public function test_transaction_validation_and_not_found_handling(): void
    {
        $this->seed(DatabaseSeeder::class);
        $customer1Token = $this->loginAs('customer@booksales.test');

        // Empty body -> 422
        $this->withToken($customer1Token)->postJson('/api/transactions', [])->assertStatus(422);

        // Non-existent book_id -> 422
        $this->withToken($customer1Token)->postJson('/api/transactions', ['book_id' => 999, 'quantity' => 1])->assertStatus(422);

        // Excessive quantity > stock -> 422
        $this->withToken($customer1Token)->postJson('/api/transactions', ['book_id' => 1, 'quantity' => 500])->assertStatus(422);

        // Missing transaction ID -> 404
        $this->withToken($customer1Token)->getJson('/api/transactions/999')->assertStatus(404);
        $this->withToken($customer1Token)->putJson('/api/transactions/999', ['quantity' => 1])->assertStatus(404);
    }
}
