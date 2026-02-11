/**
 * Check if the current user has access to this page.
 * Call this at the top of every protected page.
 * @param {string} requiredRole - The role required to view this page
 */
function checkAccess(requiredRole) {
    if (!isLoggedIn()) {
        alert('Please login first.');
        window.location.href = 'login.html';
        return;
    }

    var currentRole = getRole();
    if (currentRole !== requiredRole) {
        switch (currentRole) {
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
                window.location.href = 'login.html';
        }
    }
}
