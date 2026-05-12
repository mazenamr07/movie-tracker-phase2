<?php

namespace App\Http\Controllers;

use App\Models\Review;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class MovieController extends Controller
{
    private $tmdbApiKey;
    private $tmdbBaseUrl = 'https://api.themoviedb.org/3';

    public function __construct()
    {
        $this->tmdbApiKey = config('services.tmdb.api_key', env('TMDB_API_KEY'));
    }

    private function ensureTmdbApiKey()
    {
        if (empty($this->tmdbApiKey)) {
            abort(500, 'TMDb API key is not configured. Please set TMDB_API_KEY in your .env file.');
        }
    }

    public function index()
    {
        return view('home');
    }

    public function search(Request $request)
    {
        $this->ensureTmdbApiKey();

        $query = $request->get('q');
        $page = $request->get('page', 1);

        if (!$query) {
            return response()->json(['error' => 'Search query required'], 400);
        }

        $response = Http::get("{$this->tmdbBaseUrl}/search/movie", [
            'api_key' => $this->tmdbApiKey,
            'query' => $query,
            'page' => $page,
        ]);

        if ($response->successful()) {
            return response()->json($response->json());
        }

        return response()->json(['error' => 'Failed to fetch movies from TMDb'], 500);
    }

    public function show($id)
    {
        $this->ensureTmdbApiKey();

        // Get movie details from TMDb
        $response = Http::get("{$this->tmdbBaseUrl}/movie/{$id}", [
            'api_key' => $this->tmdbApiKey,
        ]);

        if (!$response->successful()) {
            abort(404, 'Movie not found');
        }

        $movie = $response->json();

        // Get reviews from database
        $reviews = [];
        if (auth()->check()) {
            $reviews = Review::with('user:id,username')
                ->where('tmdb_id', $id)
                ->orderBy('created_at', 'desc')
                ->get()
                ->toArray();
        }

        $movie['reviews'] = $reviews;

        return view('movie', compact('movie'));
    }

    public function apiShow($id)
    {
        $this->ensureTmdbApiKey();

        // Get movie details from TMDb
        $response = Http::get("{$this->tmdbBaseUrl}/movie/{$id}", [
            'api_key' => $this->tmdbApiKey,
        ]);

        if (!$response->successful()) {
            return response()->json(['error' => 'Movie not found'], 404);
        }

        $movie = $response->json();

        // Get reviews from database
        $reviews = [];
        if (auth()->check()) {
            $reviews = Review::with('user:id,username')
                ->where('tmdb_id', $id)
                ->orderBy('created_at', 'desc')
                ->get()
                ->toArray();
        }

        $movie['reviews'] = $reviews;

        return response()->json($movie);
    }
}
