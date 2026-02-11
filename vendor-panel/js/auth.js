// ===================================
// AUTHENTICATION (LOGIN & LOGOUT)
// ===================================

/**
 * Handle vendor login form submission
 */
if (document.getElementById('vendorLoginForm')) {
    document.getElementById('vendorLoginForm').addEventListener('submit', function (e) {
        e.preventDefault();

        const userId = document.getElementById('userId').value;
        const password = document.getElementById('password').value;

        // Validate credentials
        const vendor = getVendorByUsername(userId);

        if (vendor && vendor.password === password) {
            // Login successful
            createVendorSession(vendor);
            window.location.href = 'vendor-dashboard.html';
        } else {
            // Login failed
            const errorMsg = document.getElementById('errorMessage');
            errorMsg.textContent = 'Invalid credentials. Please try again.';

            // Clear error message after 3 seconds
            setTimeout(() => {
                errorMsg.textContent = '';
            }, 3000);
        }
    });
}

/**
 * Clear login form
 */
function clearForm() {
    document.getElementById('password').value = '';
    document.getElementById('errorMessage').textContent = '';
}

/**
 * Logout function
 * Clears session and redirects to login page
 */
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        clearVendorSession();
        window.location.href = 'vendor-login.html';
    }
}
