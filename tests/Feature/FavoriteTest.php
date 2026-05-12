<?php

namespace Tests\Feature;

use App\Models\Favorite;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class FavoriteTest extends TestCase
{
    use RefreshDatabase;

    public function test_authenticated_user_can_add_and_remove_favorites(): void
    {
        $user = User::create([
            'username' => 'favuser',
            'email' => 'favuser@example.com',
            'password' => Hash::make('Password1!'),
        ]);

        $response = $this->actingAs($user)->postJson('/favorites', [
            'tmdb_id' => 321,
        ]);

        $response->assertStatus(200)
            ->assertJson(['success' => true])
            ->assertJsonPath('favorite.tmdb_id', 321);

        $this->assertDatabaseHas('favorites', [
            'user_id' => $user->id,
            'tmdb_id' => 321,
        ]);

        $response = $this->actingAs($user)->deleteJson('/favorites/321');

        $response->assertStatus(200)
            ->assertJson(['success' => true]);

        $this->assertDatabaseMissing('favorites', [
            'user_id' => $user->id,
            'tmdb_id' => 321,
        ]);
    }

    public function test_profile_endpoint_returns_favorite_list(): void
    {
        $user = User::create([
            'username' => 'favuser2',
            'email' => 'favuser2@example.com',
            'password' => Hash::make('Password1!'),
        ]);

        Favorite::create([
            'user_id' => $user->id,
            'tmdb_id' => 555,
            'added_at' => now(),
        ]);

        $response = $this->actingAs($user)->getJson('/profile');

        $response->assertStatus(200)
            ->assertJsonPath('favorites.0.tmdb_id', 555)
            ->assertJsonCount(1, 'favorites');
    }
}
