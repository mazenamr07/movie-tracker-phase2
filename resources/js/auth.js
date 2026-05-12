// auth.js - Authentication logic

// Check if user is logged in
function isLoggedIn() {
    return localStorage.getItem('user_id') !== null;
}

// Get current user
function getCurrentUser() {
    return {
        id: localStorage.getItem('user_id'),
        username: localStorage.getItem('username')
    };
}

// Logout user
async function performLogout() {
    try {
        await logout();
        clearUserData();
        window.location.href = '/';
    } catch (error) {
        console.error('Logout failed:', error);
        clearUserData(); // Clear data even if API call fails
        window.location.href = '/';
    }
}

// Clear stored user data
function clearUserData() {
    localStorage.removeItem('user_id');
    localStorage.removeItem('username');
}

// Store user data
function storeUserData(userId, username) {
    localStorage.setItem('user_id', userId);
    localStorage.setItem('username', username);
}

// Handle signup form
async function handleSignup(event) {
    event.preventDefault();
    
    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (password !== confirmPassword) {
        showError('Passwords do not match');
        return;
    }

    try {
        const response = await signup(username, email, password, confirmPassword);
        showSuccess('Account created successfully! Redirecting to login...');
        setTimeout(() => {
            window.location.href = '/login';
        }, 2000);
    } catch (error) {
        showError(error.message);
    }
}

// Handle login form
async function handleLogin(event) {
    event.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    try {
        const response = await login(username, password);
        storeUserData(response.user_id, response.username);
        showSuccess('Login successful! Redirecting...');
        setTimeout(() => {
            window.location.href = '/';
        }, 2000);
    } catch (error) {
        showError(error.message);
    }
}

// Update UI based on login status
function updateNavigation() {
    const authDiv = document.getElementById('auth-nav');
    if (!authDiv) return;

    if (isLoggedIn()) {
        const user = getCurrentUser();
        authDiv.innerHTML = `
            <span>Welcome, <strong>${user.username}</strong></span>
            <a href="/profile">Profile</a>
            <button onclick="performLogout()" class="logout-btn">Logout</button>
        `;
    } else {
        authDiv.innerHTML = `
            <a href="/login">Login</a>
            <a href="/signup">Sign Up</a>
        `;
    }
}

window.handleLogin = handleLogin;
window.handleSignup = handleSignup;
window.performLogout = performLogout;
window.isLoggedIn = isLoggedIn;
window.getCurrentUser = getCurrentUser;

// Call this on page load
document.addEventListener('DOMContentLoaded', updateNavigation);