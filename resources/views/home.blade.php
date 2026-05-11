@extends('layouts.app')

@section('title', 'Movie Tracker - Discover & Track Movies')

@section('content')
    <!-- Main Container -->
    <div class="container">
        <header>
            <h1>Welcome to Movie Tracker</h1>
            <p>Discover movies, track your watchlist, and share your reviews</p>
        </header>

        <!-- Search Section -->
        <div class="search-section">
            <h2>Search Movies</h2>
            <form class="search-form" onsubmit="searchMoviesHandler(event)">
                <input type="text" id="search-input" placeholder="Enter movie title..." required>
                <button type="submit" class="search-btn">Search</button>
            </form>
        </div>

        <!-- Movies Grid -->
        <div id="movies-container"></div>

        <!-- Pagination -->
        <div id="pagination"></div>
    </div>
@endsection