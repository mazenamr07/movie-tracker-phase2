<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>@yield('title', 'Movie Tracker - Discover & Track Movies')</title>
    <link rel="stylesheet" href="{{ asset('css/app.css') }}">
</head>
<body>
    <!-- Navigation -->
    <nav>
        <a href="{{ url('/') }}" class="logo">🎬 Movie Tracker</a>
        <div id="auth-nav">
            <!-- Auth navigation will be populated by JavaScript -->
        </div>
    </nav>

    <!-- Main Content -->
    <main>
        @yield('content')
    </main>

    <!-- Scripts -->
    <script src="{{ asset('js/api.js') }}"></script>
    <script src="{{ asset('js/auth.js') }}"></script>
    @yield('scripts')
</body>
</html>