// profile.js - User profile logic

async function loadUserProfile() {
    if (!isLoggedIn()) {
        window.location.href = '/login';
        return;
    }

    const user = getCurrentUser();
    document.getElementById('username-display').textContent = user.username;

    try {
        const data = await getUserLists();
        renderProfileSummary(data);
        await renderWatchlist(data.watchlist || []);
        await renderFavorites(data.favorites || []);
        await renderUserReviews(data.reviews || []);
    } catch (error) {
        console.error('Failed to load profile data:', error);
        document.getElementById('watchlist-container').innerHTML = `<p class="error">Failed to load watchlist</p>`;
        document.getElementById('reviews-container').innerHTML = `<p class="error">Failed to load reviews</p>`;
    }
}

function renderProfileSummary(data) {
    const summary = document.getElementById('profile-summary');
    if (!summary) return;

    const watchlistCount = data.watchlist?.length || 0;
    const favoriteCount = data.favorites?.length || 0;
    const reviewCount = data.reviews?.length || 0;

    summary.innerHTML = `
        <p>
            You have <strong>${watchlistCount}</strong> movie${watchlistCount === 1 ? '' : 's'} in your watchlist, <strong>${favoriteCount}</strong> favorite${favoriteCount === 1 ? '' : 's'}, and <strong>${reviewCount}</strong> review${reviewCount === 1 ? '' : 's'}.
        </p>
    `;
}

async function fetchMovieData(tmdbId) {
    try {
        return await getMovieDetails(tmdbId);
    } catch (error) {
        return null;
    }
}

async function renderWatchlist(items) {
    const container = document.getElementById('watchlist-container');
    if (!container) return;

    if (items.length === 0) {
        container.innerHTML = '<p>Your watchlist is empty. Search for movies and add them from the movie detail pages.</p>';
        return;
    }

    const movies = await Promise.all(items.map(item => fetchMovieData(item.tmdb_id)));

    container.innerHTML = `
        <div class="watchlist-grid">
            ${items.map((item, index) => {
                const movie = movies[index];
                const title = movie?.title || `Movie ID: ${item.tmdb_id}`;
                const poster = movie?.poster_path ? getMoviePosterUrl(movie.poster_path) : 'https://via.placeholder.com/500x750?text=No+Poster';
                const releaseDate = movie?.release_date ? formatDate(movie.release_date) : 'Unknown';

                return `
                    <div class="watchlist-card">
                        <img src="${poster}" alt="${title}">
                        <div class="watchlist-card-body">
                            <h3>${title}</h3>
                            <p class="watchlist-meta">Added: ${formatDate(item.created_at)}</p>
                            <p class="watchlist-meta">Released: ${releaseDate}</p>
                            <button onclick="removeFromWatchlistProfile(${item.tmdb_id})" class="remove-btn">Remove</button>
                        </div>
                    </div>
                `;
            }).join('')}
        </div>
    `;
}

async function renderFavorites(items) {
    const container = document.getElementById('favorites-container');
    if (!container) return;

    if (items.length === 0) {
        container.innerHTML = '<p>You have no favorite movies yet. Mark a movie as favorite from the movie detail page.</p>';
        return;
    }

    const movies = await Promise.all(items.map(item => fetchMovieData(item.tmdb_id)));

    container.innerHTML = `
        <div class="watchlist-grid">
            ${items.map((item, index) => {
                const movie = movies[index];
                const title = movie?.title || `Movie ID: ${item.tmdb_id}`;
                const poster = movie?.poster_path ? getMoviePosterUrl(movie.poster_path) : 'https://via.placeholder.com/500x750?text=No+Poster';
                const releaseDate = movie?.release_date ? formatDate(movie.release_date) : 'Unknown';

                return `
                    <div class="watchlist-card">
                        <img src="${poster}" alt="${title}">
                        <div class="watchlist-card-body">
                            <h3>${title}</h3>
                            <p class="watchlist-meta">Added: ${formatDate(item.added_at)}</p>
                            <p class="watchlist-meta">Released: ${releaseDate}</p>
                            <button onclick="removeFromFavoritesProfile(${item.tmdb_id})" class="remove-btn">Remove</button>
                        </div>
                    </div>
                `;
            }).join('')}
        </div>
    `;
}

async function renderUserReviews(reviews) {
    const container = document.getElementById('reviews-container');
    if (!container) return;

    if (reviews.length === 0) {
        container.innerHTML = '<p>You have not written any reviews yet. Add one from a movie detail page.</p>';
        return;
    }

    const movies = await Promise.all(reviews.map(review => fetchMovieData(review.tmdb_id)));

    container.innerHTML = `
        <div class="reviews-grid">
            ${reviews.map((review, index) => {
                const movie = movies[index];
                const title = movie?.title || `Movie ID: ${review.tmdb_id}`;

                return `
                    <div class="review-card">
                        <h3>${title}</h3>
                        <p class="review-meta">Rating: ${review.rating}/10</p>
                        <p>${review.comment || 'No comment provided.'}</p>
                        <small>${formatDate(review.created_at)}</small>
                    </div>
                `;
            }).join('')}
        </div>
    `;
}

async function removeFromWatchlistProfile(movieId) {
    try {
        await removeFromWatchlist(movieId);
        showSuccess('Removed from watchlist');
        loadUserProfile();
    } catch (error) {
        showError(error.message);
    }
}

async function removeFromFavoritesProfile(movieId) {
    try {
        await removeFromFavorites(movieId);
        showSuccess('Removed from favorites');
        loadUserProfile();
    } catch (error) {
        showError(error.message);
    }
}

window.removeFromWatchlistProfile = removeFromWatchlistProfile;
window.removeFromFavoritesProfile = removeFromFavoritesProfile;

// Load profile on page load
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('username-display')) {
        loadUserProfile();
    }
});

