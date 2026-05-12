<?php

namespace Tests\Feature;

use App\Models\Review;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class MoviePageTest extends TestCase
{
    use RefreshDatabase;

    public function test_movie_page_renders_successfully(): void
    {
        Http::fake([
            'https://api.themoviedb.org/3/movie/123' => Http::response([
                'id' => 123,
                'title' => 'Test Movie',
                'overview' => 'This is a fake movie for testing.',
                'vote_average' => 8.1,
                'release_date' => '2024-01-01',
                'poster_path' => '/test.jpg',
                'reviews' => [],
            ], 200),
        ]);

        $response = $this->get('/movies/123');

        $response->assertStatus(200);
        $response->assertSee('Loading movie details');
        $response->assertSee('Movie Details - Movie Tracker');
    }

    public function test_api_movie_endpoint_returns_movie_details_and_reviews(): void
    {
        $user = User::create([
            'username' => 'critic',
            'email' => 'critic@example.com',
            'password' => Hash::make('Password1!'),
        ]);

        Review::create([
            'user_id' => $user->id,
            'tmdb_id' => 123,
            'rating' => 9,
            'comment' => 'Great movie!',
        ]);

        Http::fake([
            'https://api.themoviedb.org/3/movie/123*' => Http::response([
                'id' => 123,
                'title' => 'Test Movie',
                'overview' => 'This is a fake movie for testing.',
                'vote_average' => 8.1,
                'release_date' => '2024-01-01',
                'poster_path' => '/test.jpg',
            ], 200),
        ]);

        $response = $this->actingAs($user)->getJson('/api/movies/123');

        $response->assertStatus(200)
            ->assertJsonFragment(['id' => 123, 'title' => 'Test Movie'])
            ->assertJsonPath('reviews.0.tmdb_id', 123);
    }
}
