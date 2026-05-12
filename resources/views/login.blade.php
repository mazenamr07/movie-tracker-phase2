@extends('layouts.app')

@section('title', 'Login - Movie Tracker')

@section('content')
    <div class="container">
        <div class="form-container">
            <h2>Login</h2>
            <p class="form-note">Enter your username and password. Password must be at least 8 characters.</p>
            <form onsubmit="handleLogin(event)">
                <div class="form-group">
                    <label for="username">Username:</label>
                    <input type="text" id="username" name="username" required>
                </div>
                <div class="form-group">
                    <label for="password">Password:</label>
                    <input type="password" id="password" name="password" required>
                </div>
                <button type="submit" class="submit-btn">Login</button>
            </form>
            <p class="form-link">Don't have an account? <a href="{{ url('/signup') }}">Sign up here</a></p>
        </div>
    </div>
@endsection