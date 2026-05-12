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

            if (typeof renderMovieDetails === 'function') {
                renderMovieDetails(movieId);
                return;
            }

            window.addEventListener('load', () => {
                if (typeof renderMovieDetails === 'function') {
                    renderMovieDetails(movieId);
                }
            });
        }

        initMovieDetails();
    </script>
@endsection