/**
 * session.js - Session management using sessionStorage.
 * Stores the currently logged-in user's info in sessionStorage.
 * Session persists across pages but clears when browser tab is closed.
 */

function setSession(username, role) {
    var sessionData = {
        username: username,
        role: role,
        loggedIn: true
    };
    sessionStorage.setItem('session', JSON.stringify(sessionData));
}

function getSession() {
    var data = sessionStorage.getItem('session');
    if (data) {
        return JSON.parse(data);
    }
    return null;
}

function isLoggedIn() {
    var session = getSession();
    return session !== null && session.loggedIn === true;
}

function getRole() {
    var session = getSession();
    if (session) {
        return session.role;
    }
    return null;
}

function logout() {
    sessionStorage.removeItem('session');
    window.location.href = 'login.html';
}
