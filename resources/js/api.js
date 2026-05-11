// api.js - API request handler

const API_BASE_URL = 'http://localhost/api';
const TMDB_IMG_URL = 'https://image.tmdb.org/t/p/w500';

// Helper function to make API requests
async function apiCall(endpoint, method = 'GET', data = null) {
    const options = {
        method: method,
        headers: {
            'Content-Type': 'application/json'
        }
    };

    if (data) {
        options.body = JSON.stringify(data);
    }

    try {
        const response = await fetch(`${API_BASE_URL}/${endpoint}`, options);
        const responseData = await response.json();

        if (!response.ok) {
            throw new Error(responseData.error || 'API request failed');
        }

        return responseData;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

// Authentication API calls
async function signup(username, email, password) {
    return apiCall('signup.php', 'POST', { username, email, password });
}

async function login(username, password) {
    return apiCall('login.php', 'POST', { username, password });
}

async function logout() {
    return apiCall('logout.php', 'POST');
}

// Movie API calls
async function searchMovies(query, page = 1) {
    return apiCall(`movies.php?q=${encodeURIComponent(query)}&page=${page}`);
}

async function getMovieDetails(movieId) {
    return apiCall(`movie.php?id=${movieId}`);
}

// Review API calls
async function addReview(tmdbId, rating, comment = '') {
    return apiCall('add_review.php', 'POST', { tmdb_id: tmdbId, rating, comment });
}

async function getReviews(movieId) {
    return apiCall(`get_reviews.php?movie_id=${movieId}`);
}

// Watchlist API calls
async function addToWatchlist(tmdbId) {
    return apiCall('add_watchlist.php', 'POST', { tmdb_id: tmdbId });
}

async function removeFromWatchlist(tmdbId) {
    return apiCall('remove_watchlist.php', 'POST', { tmdb_id: tmdbId });
}

// User lists API call
async function getUserLists() {
    return apiCall('user_lists.php');
}

// Utility function to format movie poster URL
function getMoviePosterUrl(posterPath) {
    if (!posterPath) {
        return 'https://via.placeholder.com/500x750?text=No+Poster';
    }
    return TMDB_IMG_URL + posterPath;
}

// Utility function to format date
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Utility function to display error messages
function showError(message) {
    alert('Error: ' + message);
}

// Utility function to display success messages
function showSuccess(message) {
    alert('Success: ' + message);