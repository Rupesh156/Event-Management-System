/**
 * session.js - Session Management
 * Handles admin session creation, validation, and clearing
 */

/**
 * Create admin session
 * @param {string} adminId - Admin user ID
 */
function createAdminSession(adminId) {
    const sessionData = {
        adminId: adminId,
        loginTime: new Date().toISOString()
    };
    sessionStorage.setItem('adminSession', JSON.stringify(sessionData));
}

/**
 * Check if admin session exists
 * @returns {boolean} - True if session exists, false otherwise
 */
function isAdminLoggedIn() {
    const session = sessionStorage.getItem('adminSession');
    return session !== null;
}

/**
 * Get current admin session data
 * @returns {object|null} - Session data or null if not logged in
 */
function getAdminSession() {
    const session = sessionStorage.getItem('adminSession');
    return session ? JSON.parse(session) : null;
}

/**
 * Clear admin session (logout)
 */
function clearAdminSession() {
    sessionStorage.removeItem('adminSession');
}

/**
 * Check admin session and redirect to login if not authenticated
 * This function should be called on protected pages
 */
function checkAdminSession() {
    if (!isAdminLoggedIn()) {
        alert('Please login to access this page');
        window.location.href = 'admin-login.html';
    }
}
