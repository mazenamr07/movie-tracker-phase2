// profile.js - User profile logic

async function loadUserProfile() {
    if (!isLoggedIn()) {
        window.location.href = '/login';
        return;
    }

    const user = getCurrentUser();
    document.getElementById('username-display').textContent = user.username;

    await loadWatchlist();
    await loadUserReviews();
}

async function loadWatchlist() {
    try {
        const data = await getUserLists();
        const container = document.getElementById('watchlist-container');
        
        if (!data.watchlist || data.watchlist.length === 0) {
            container.innerHTML = '<p>Your watchlist is empty</p>';
            return;
        }

        // For each movie in watchlist, we'd need to fetch details from TMDb
        // For now, just display the TMDb IDs
        container.innerHTML = `
            <p>You have ${data.watchlist.length} movies in your watchlist</p>
            <div class="watchlist-items">
                ${data.watchlist.map(item => `
                    <div class="watchlist-item">
                        <p>Movie ID: ${item.tmdb_id}</p>
                        <small>Added: ${formatDate(item.created_at)}</small>
                        <button onclick="removeFromWatchlistProfile(${item.tmdb_id})" class="remove-btn">Remove</button>
                    </div>
                `).join('')}
            </div>
        `;
    } catch (error) {
        console.error('Failed to load watchlist:', error);
        document.getElementById('watchlist-container').innerHTML = `<p class="error">Failed to load watchlist</p>`;
    }
}

async function loadUserReviews() {
    try {
        const data = await getUserLists();
        const container = document.getElementById('reviews-container');
        
        if (!data.reviews || data.reviews.length === 0) {
            container.innerHTML = '<p>You haven\'t written any reviews yet</p>';
            return;
        }

        container.innerHTML = `
            <p>You have written ${data.reviews.length} reviews</p>
            <div class="reviews-list">
                ${data.reviews.map(review => `
                    <div class="user-review">
                        <p><strong>Movie ID: ${review.tmdb_id}</strong></p>
                        <p>Rating: ${review.rating}/10</p>
                        <p>${review.comment || 'No comment provided'}</p>
                        <small>${formatDate(review.created_at)}</small>
                    </div>
                `).join('')}
            </div>
        `;
    } catch (error) {
        console.error('Failed to load reviews:', error);
        document.getElementById('reviews-container').innerHTML = `<p class="error">Failed to load reviews</p>`;
    }
}

async function removeFromWatchlistProfile(movieId) {
    try {
        await removeFromWatchlist(movieId);
        showSuccess('Removed from watchlist');
        loadWatchlist();
    } catch (error) {
        showError(error.message);
    }
}

window.removeFromWatchlistProfile = removeFromWatchlistProfile;

// Load profile on page load
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('username-display')) {
        loadUserProfile();
    }
});
