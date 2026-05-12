// api.js - API request handler

const API_BASE_URL = '';
const TMDB_IMG_URL = 'https://image.tmdb.org/t/p/w500';
const CSRF_TOKEN = document.head.querySelector('meta[name="csrf-token"]')?.content;

// Helper function to make API requests
async function apiCall(endpoint, method = 'GET', data = null) {
    const headers = {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'X-Requested-With': 'XMLHttpRequest'
    };

    if (CSRF_TOKEN) {
        headers['X-CSRF-TOKEN'] = CSRF_TOKEN;
    }

    const options = {
        method: method,
        headers,
        credentials: 'same-origin'
    };

    if (data) {
        options.body = JSON.stringify(data);
    }

    try {
        const response = await fetch(`${API_BASE_URL}/${endpoint}`, options);
        const responseData = await response.json();

        if (!response.ok) {
            let message = responseData.error || responseData.message || 'API request failed';

            if (responseData.errors) {
                const errors = Object.values(responseData.errors).flat();
                if (errors.length) {
                    message = errors.join(' ');
                }
            }

            throw new Error(message);
        }

        return responseData;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

// Authentication API calls
async function signup(username, email, password, passwordConfirmation) {
    return apiCall('signup', 'POST', { username, email, password, password_confirmation: passwordConfirmation });
}

async function login(username, password) {
    return apiCall('login', 'POST', { username, password });
}

async function logout() {
    return apiCall('logout', 'POST');
}

// Movie API calls
async function searchMovies(query, page = 1) {
    return apiCall(`movies/search?q=${encodeURIComponent(query)}&page=${page}`);
}

async function getMovieDetails(movieId) {
    return apiCall(`api/movies/${movieId}`);
}

// Review API calls
async function addReview(tmdbId, rating, comment = '') {
    return apiCall('reviews', 'POST', { tmdb_id: tmdbId, rating, comment });
}

async function getReviews(movieId) {
    const data = await apiCall('profile');
    return data.reviews ? data.reviews.filter(review => review.tmdb_id === movieId) : [];
}

// Favorites API calls
async function addToFavorites(tmdbId) {
    return apiCall('favorites', 'POST', { tmdb_id: tmdbId });
}

async function removeFromFavorites(tmdbId) {
    return apiCall(`favorites/${tmdbId}`, 'DELETE');
}

// Watchlist API calls
async function addToWatchlist(tmdbId) {
    return apiCall('watchlist', 'POST', { tmdb_id: tmdbId });
}

async function removeFromWatchlist(tmdbId) {
    return apiCall(`watchlist/${tmdbId}`, 'DELETE');
}

// User lists API call
async function getUserLists() {
    return apiCall('profile');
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
    renderFlashMessage(message, 'error');
}

// Utility function to display success messages
function showSuccess(message) {
    renderFlashMessage(message, 'success');
}

function renderFlashMessage(message, variant = 'success') {
    const flash = document.getElementById('flash-message');
    if (!flash) {
        console[variant === 'error' ? 'error' : 'log'](message);
        return;
    }

    flash.textContent = message;
    flash.classList.remove('flash-success', 'flash-error', 'flash-hidden');
    flash.classList.add(variant === 'error' ? 'flash-error' : 'flash-success');

    window.clearTimeout(renderFlashMessage.timeoutId);
    renderFlashMessage.timeoutId = window.setTimeout(() => {
        flash.classList.add('flash-hidden');
    }, 4500);
}

// Expose API helpers globally for inline handlers and other modules
window.apiCall = apiCall;
window.signup = signup;
window.login = login;
window.logout = logout;
window.searchMovies = searchMovies;
window.getMovieDetails = getMovieDetails;
window.addReview = addReview;
window.getReviews = getReviews;
window.addToFavorites = addToFavorites;
window.removeFromFavorites = removeFromFavorites;
window.addToWatchlist = addToWatchlist;
window.removeFromWatchlist = removeFromWatchlist;
window.getUserLists = getUserLists;
window.getMoviePosterUrl = getMoviePosterUrl;
window.formatDate = formatDate;
window.showError = showError;
window.showSuccess = showSuccess;