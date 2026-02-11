/**
 * auth.js - Login logic and role-based redirection.
 * Validates credentials against dummy data in localStorage.
 * On success: saves session and redirects to the correct dashboard.
 * On failure: shows an error message.
 */

(function () {
    var loginForm = document.getElementById('loginForm');
    if (!loginForm) return;

    loginForm.addEventListener('submit', function (e) {
        e.preventDefault();

        var username = document.getElementById('username').value.trim();
        var password = document.getElementById('password').value;
        var roleInput = document.querySelector('input[name="role"]:checked');

        if (!roleInput) {
            showLoginError('Please select a role.');
            return;
        }
        var role = roleInput.value;

        if (!username || !password) {
            showLoginError('Please enter both username and password.');
            return;
        }

        var users = JSON.parse(localStorage.getItem('users')) || [];

        var matchedUser = null;
        for (var i = 0; i < users.length; i++) {
            if (
                users[i].username === username &&
                users[i].password === password &&
                users[i].role === role
            ) {
                matchedUser = users[i];
                break;
            }
        }

        if (matchedUser) {
            setSession(matchedUser.username, matchedUser.role);

            switch (matchedUser.role) {
                case 'admin':
                    window.location.href = 'admin.html';
                    break;
                case 'vendor':
                    window.location.href = 'vendor.html';
                    break;
                case 'user':
                    window.location.href = 'user.html';
                    break;
                default:
                    window.location.href = 'index.html';
            }
        } else {
            showLoginError('Invalid username, password, or role. Please try again.');
        }
    });

    function showLoginError(msg) {
        var errorEl = document.getElementById('loginError');
        errorEl.textContent = msg;
        errorEl.style.display = 'block';
    }
})();
