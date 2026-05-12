@extends('layouts.app')

@section('title', 'Movie Details - Movie Tracker')

@section('content')
    <div class="container">
        <a href="{{ url('/') }}" style="color: var(--secondary-color); text-decoration: none; margin-bottom: 1rem; display: inline-block;">← Back to Search</a>

        <div id="movie-details">
            <p>Loading movie details...</p>
        </div>
    </div>

    @include('partials.footer')
@endsection

@section('scripts')
    <script>
        const movieId = {{ $movie['id'] }};

        function initMovieDetails() {
            if (!movieId) {
                document.getElementById('movie-details').innerHTML = '<p class="error">Movie ID not found</p>';
                return;
            }

            // Wait for all scripts to load before rendering
            if (typeof renderMovieDetails === 'function') {
                renderMovieDetails(movieId);
            } else {
                // If function not available yet, wait for window load
                window.addEventListener('load', () => {
                    if (typeof renderMovieDetails === 'function') {
                        renderMovieDetails(movieId);
                    } else {
                        document.getElementById('movie-details').innerHTML = '<p class="error">Failed to load movie details script</p>';
                    }
                });
            }
        }

        // Initialize immediately or wait for DOM
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initMovieDetails);
        } else {
            initMovieDetails();
        }
    </script>
@endsection