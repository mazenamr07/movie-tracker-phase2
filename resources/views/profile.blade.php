@extends('layouts.app')

@section('title', 'Profile - Movie Tracker')

@section('content')
    <div class="container">
        <div class="profile-header">
            <h1>Your Profile</h1>
            <p>Welcome, <span id="username-display"></span></p>
        </div>

        <div id="profile-summary" class="profile-summary"></div>

        <!-- Watchlist Section -->
        <div class="profile-section">
            <h2>Your Watchlist</h2>
            <div id="watchlist-container">
                <p>Loading watchlist...</p>
            </div>
        </div>

        <!-- Favorites Section -->
        <div class="profile-section">
            <h2>Your Favorites</h2>
            <div id="favorites-container">
                <p>Loading favorites...</p>
            </div>
        </div>

        <!-- Reviews Section -->
        <div class="profile-section">
            <h2>Your Reviews</h2>
            <div id="reviews-container">
                <p>Loading reviews...</p>
            </div>
        </div>

        <div style="text-align: center; margin-top: 2rem;">
            <a href="{{ url('/') }}" class="submit-btn" style="display: inline-block; text-decoration: none;">Back to Home</a>
        </div>
    </div>

    @include('partials.footer')
@endsection