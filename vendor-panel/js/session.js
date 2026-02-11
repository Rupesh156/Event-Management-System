// ===================================
// SESSION MANAGEMENT
// ===================================

/**
 * Check if vendor is logged in
 * Redirects to login page if no session found
 */
function checkVendorSession() {
    const currentVendor = sessionStorage.getItem('currentVendor');

    if (!currentVendor) {
        // No session found, redirect to login
        window.location.href = 'vendor-login.html';
        return false;
    }

    return true;
}

/**
 * Create vendor session
 * @param {Object} vendor - Vendor object
 */
function createVendorSession(vendor) {
    sessionStorage.setItem('currentVendor', JSON.stringify(vendor));
}

/**
 * Clear vendor session
 */
function clearVendorSession() {
    sessionStorage.removeItem('currentVendor');
    sessionStorage.removeItem('selectedVendorId');
}

/**
 * Get current logged-in vendor
 * @returns {Object|null} - Vendor object or null
 */
function getCurrentVendor() {
    const vendorData = sessionStorage.getItem('currentVendor');
    return vendorData ? JSON.parse(vendorData) : null;
}
