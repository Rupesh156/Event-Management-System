/**
 * session.js - Session Management
 * Uses sessionStorage to track logged-in user.
 * Must be loaded before access-control checks.
 */

/* Save user session after successful login */
function setSession(user) {
  var sessionData = {
    username: user.username,
    name: user.name,
    email: user.email,
    role: user.role
  };
  sessionStorage.setItem("session", JSON.stringify(sessionData));
}

/* Get current session object, or null if not logged in */
function getSession() {
  var data = sessionStorage.getItem("session");
  if (data) {
    return JSON.parse(data);
  }
  return null;
}

/* Check if a user is logged in */
function isLoggedIn() {
  return getSession() !== null;
}

/* Get the logged-in user's username */
function getUsername() {
  var session = getSession();
  return session ? session.username : null;
}

/* Get the logged-in user's display name */
function getName() {
  var session = getSession();
  return session ? session.name : null;
}

/* Logout: clear session and redirect to login */
function logout() {
  sessionStorage.removeItem("session");
  window.location.href = "login.html";
}

/* Protect page: redirect to login if not logged in */
function requireLogin() {
  if (!isLoggedIn()) {
    window.location.href = "login.html";
  }
}
