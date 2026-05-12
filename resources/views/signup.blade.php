@extends('layouts.app')

@section('title', 'Sign Up - Movie Tracker')

@section('content')
    <div class="container">
        <div class="form-container">
            <h2>Create Account</h2>
            <p class="form-note">Username must be 3-20 characters. Password must be 8+ characters and include uppercase, lowercase, number, and special character.</p>
            <form onsubmit="handleSignup(event)">
                <div class="form-group">
                    <label for="username">Username:</label>
                    <input type="text" id="username" name="username" required>
                </div>
                <div class="form-group">
                    <label for="email">Email:</label>
                    <input type="email" id="email" name="email" required>
                </div>
                <div class="form-group">
                    <label for="password">Password:</label>
                    <input type="password" id="password" name="password" required>
                </div>
                <div class="form-group">
                    <label for="confirmPassword">Confirm Password:</label>
                    <input type="password" id="confirmPassword" name="confirmPassword" required>
                </div>
                <button type="submit" class="submit-btn">Sign Up</button>
            </form>
            <p class="form-link">Already have an account? <a href="{{ url('/login') }}">Login here</a></p>
        </div>
    </div>
@endsection