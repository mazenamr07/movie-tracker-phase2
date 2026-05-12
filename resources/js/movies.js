// movies.js - Movie rendering and interaction logic

let currentPage = 1;
let currentQuery = '';

// Render movie grid
function renderMovieGrid(movies, containerId = 'movies-container') {
    const container = document.getElementById(containerId);
    if (!container) return;

    if (!movies || movies.length === 0) {
        container.innerHTML = '<p class="no-results">No movies found</p>';
        return;
    }

    container.innerHTML = movies.map(movie => `
        <div class="movie-card">
            <a href="/movies/${movie.id}" class="movie-link">
                <img src="${getMoviePosterUrl(movie.poster_path)}" alt="${movie.title}" class="movie-poster">
                <div class="movie-info">
                    <h3>${movie.title}</h3>
                    <p class="release-date">${movie.release_date ? formatDate(movie.release_date) : 'N/A'}</p>
                    <p class="rating">⭐ ${movie.vote_average || 'N/A'}</p>
                </div>
            </a>
            <div class="movie-card-actions">
                <a href="/movies/${movie.id}" class="view-details-btn">View Details</a>
            </div>
        </div>
    `).join('');
}

// Search movies
async function searchMoviesHandler(event) {
    if (event) {
        event.preventDefault();
    }

    const searchInput = document.getElementById('search-input');
    if (!searchInput) return;

    currentQuery = searchInput.value.trim();
    if (!currentQuery) {
        showError('Please enter a search query');
        return;
    }

    currentPage = 1;
    loadMovies();
}

// Load movies from API
async function loadMovies() {
    try {
        const response = await searchMovies(currentQuery, currentPage);
        renderMovieGrid(response.results);
        updatePagination(response.page, response.total_pages);
    } catch (error) {
        showError(error.message);
    }
}

// Render movie details page
async function renderMovieDetails(movieId) {
    const container = document.getElementById('movie-details');
    if (!container) return;

    try {
        const movie = await getMovieDetails(movieId);

        const isInWatchlist = isLoggedIn() ? await checkWatchlistStatus(movieId) : false;
        const isFavorite = isLoggedIn() ? await checkFavoriteStatus(movieId) : false;
        const userReview = isLoggedIn() ? await getUserReview(movieId) : null;

        container.innerHTML = `
            <div class="movie-header">
                <img src="${getMoviePosterUrl(movie.poster_path)}" alt="${movie.title}" class="movie-poster-large">
                <div class="movie-meta">
                    <h1>${movie.title}</h1>
                    <p class="release-year">${movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}</p>
                    <p class="rating">⭐ Rating: ${movie.vote_average || 'N/A'}/10</p>
                    <p class="overview">${movie.overview || 'No overview available'}</p>
                    ${isLoggedIn() ? `
                        <div class="movie-actions">
                            <button onclick="toggleWatchlist(${movieId})" class="watchlist-btn">
                                ${isInWatchlist ? '✓ In Watchlist' : 'Add to Watchlist'}
                            </button>
                            <button onclick="toggleFavorite(${movieId})" class="favorite-btn">
                                ${isFavorite ? '★ Favorited' : 'Add to Favorites'}
                            </button>
                        </div>
                    ` : `
                        <p class="login-prompt"><a href="/login">Login</a> to add to watchlist, favorite, or write a review</p>
                    `}
                </div>
            </div>

            <div class="reviews-section">
                <h2>Reviews</h2>
                ${isLoggedIn() ? `
                    <form id="review-form" onsubmit="submitReview(event, ${movieId})">
                        <div class="form-group">
                            <label for="rating">Your Rating:</label>
                            <select id="rating" required>
                                <option value="">Select rating...</option>
                                ${Array.from({length: 10}, (_, i) => `<option value="${i + 1}">${i + 1}/10</option>`).join('')}
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="comment">Your Review:</label>
                            <textarea id="comment" placeholder="Share your thoughts about this movie..." rows="5"></textarea>
                        </div>
                        <button type="submit" class="submit-btn">Submit Review</button>
                    </form>
                    <div id="existing-review">
                        ${userReview ? `
                            <p><strong>Your Review:</strong></p>
                            <p>Rating: ${userReview.rating}/10</p>
                            <p>${userReview.comment}</p>
                        ` : ''}
                    </div>
                ` : ''}

                <div id="all-reviews">
                    ${movie.reviews && movie.reviews.length > 0 ? `
                        <h3>All Reviews (${movie.reviews.length})</h3>
                        ${movie.reviews.map(review => `
                            <div class="review">
                                <p><strong>${review.user?.username ?? 'Anonymous'}</strong> - ${review.rating}/10</p>
                                <p>${review.comment || 'No comment provided.'}</p>
                                <small>${formatDate(review.created_at)}</small>
                            </div>
                        `).join('')}
                    ` : '<p>No reviews yet. Be the first to review!</p>'}
                </div>
            </div>
        `;
    } catch (error) {
        container.innerHTML = `<p class="error">Failed to load movie details: ${error.message}</p>`;
    }
}

// Toggle watchlist
async function toggleWatchlist(movieId) {
    if (!isLoggedIn()) {
        window.location.href = '/login';
        return;
    }

    try {
        const isInWatchlist = await checkWatchlistStatus(movieId);

        if (isInWatchlist) {
            await removeFromWatchlist(movieId);
            showSuccess('Removed from watchlist');
        } else {
            await addToWatchlist(movieId);
            showSuccess('Added to watchlist');
        }

        // Reload page to update button
        location.reload();
    } catch (error) {
        showError(error.message);
    }
}

// Toggle favorite
async function toggleFavorite(movieId) {
    if (!isLoggedIn()) {
        window.location.href = '/login';
        return;
    }

    try {
        const isFavorite = await checkFavoriteStatus(movieId);

        if (isFavorite) {
            await removeFromFavorites(movieId);
            showSuccess('Removed from favorites');
        } else {
            await addToFavorites(movieId);
            showSuccess('Added to favorites');
        }

        location.reload();
    } catch (error) {
        showError(error.message);
    }
}

// Check if movie is in watchlist
async function checkWatchlistStatus(movieId) {
    try {
        const lists = await getUserLists();
        return lists.watchlist.some(item => item.tmdb_id === movieId);
    } catch (error) {
        return false;
    }
}

// Check if movie is in favorites
async function checkFavoriteStatus(movieId) {
    try {
        const lists = await getUserLists();
        return lists.favorites.some(item => item.tmdb_id === movieId);
    } catch (error) {
        return false;
    }
}

// Get user's review for a movie
async function getUserReview(movieId) {
    try {
        const lists = await getUserLists();
        return lists.reviews.find(review => review.tmdb_id === movieId) || null;
    } catch (error) {
        return null;
    }
}

// Submit review
async function submitReview(event, movieId) {
    event.preventDefault();

    const rating = parseInt(document.getElementById('rating').value);
    const comment = document.getElementById('comment').value;

    try {
        await addReview(movieId, rating, comment);
        showSuccess('Review submitted successfully!');
        location.reload();
    } catch (error) {
        showError(error.message);
    }
}

// Expose helper functions to global scope for inline event handlers
window.searchMoviesHandler = searchMoviesHandler;
window.nextPage = nextPage;
window.previousPage = previousPage;
window.toggleWatchlist = toggleWatchlist;
window.toggleFavorite = toggleFavorite;
window.submitReview = submitReview;
window.renderMovieDetails = renderMovieDetails;

// Update pagination controls
function updatePagination(currentPageNum, totalPages) {
    const paginationDiv = document.getElementById('pagination');
    if (!paginationDiv) return;

    let html = '';
    if (currentPageNum > 1) {
        html += `<button onclick="previousPage()">← Previous</button>`;
    }
    html += `<span>Page ${currentPageNum} of ${totalPages}</span>`;
    if (currentPageNum < totalPages) {
        html += `<button onclick="nextPage()">Next →</button>`;
    }
    paginationDiv.innerHTML = html;
}

function nextPage() {
    currentPage++;
    loadMovies();
    window.scrollTo(0, 0);
}

function previousPage() {
    if (currentPage > 1) {
        currentPage--;
        loadMovies();
        window.scrollTo(0, 0);
    }
}