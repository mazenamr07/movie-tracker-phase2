<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class AuthTest extends TestCase
{
    use RefreshDatabase;

    public function test_signup_creates_a_new_user(): void
    {
        $response = $this->postJson('/signup', [
            'username' => 'moviefan',
            'email' => 'moviefan@example.com',
            'password' => 'Password1!',
            'password_confirmation' => 'Password1!',
        ]);

        $response->assertStatus(201)
            ->assertJson(['message' => 'User registered successfully']);

        $this->assertDatabaseHas('users', [
            'username' => 'moviefan',
            'email' => 'moviefan@example.com',
        ]);
    }

    public function test_login_with_valid_credentials_authenticates_user(): void
    {
        $user = User::create([
            'username' => 'movielover',
            'email' => 'movielover@example.com',
            'password' => Hash::make('Password1!'),
        ]);

        $response = $this->postJson('/login', [
            'username' => 'movielover',
            'password' => 'Password1!',
        ]);

        $response->assertStatus(200)
            ->assertJson(['message' => 'Login successful'])
            ->assertJson(['username' => 'movielover']);

        $this->assertAuthenticatedAs($user);
    }
}
