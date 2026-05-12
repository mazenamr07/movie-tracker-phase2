<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>@yield('title', 'Movie Tracker - Discover & Track Movies')</title>
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body>
    <!-- Navigation -->
    <nav>
        <a href="{{ url('/') }}" class="logo">🎬 Movie Tracker</a>
        <div id="auth-nav">
            <!-- Auth navigation will be populated by JavaScript -->
        </div>
    </nav>

    <div id="flash-message" class="flash-message" aria-live="polite" aria-atomic="true"></div>

    <!-- Main Content -->
    @yield('content')

    @yield('scripts')
</body>
</html>