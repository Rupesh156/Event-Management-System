/**
 * auth.js - Authentication Logic
 * Handles admin login, signup, and logout functionality
 */

/**
 * Handle admin login
 */
function handleLogin() {
    const userId = document.getElementById('userId').value.trim();
    const password = document.getElementById('password').value.trim();

    // Validation
    if (!userId || !password) {
        alert('Please enter both User ID and Password');
        return;
    }

    // Get admins from localStorage
    const admins = JSON.parse(localStorage.getItem('admins')) || [];

    // Find matching admin
    const admin = admins.find(a => a.id === userId && a.password === password);

    if (admin) {
        // Create session
        createAdminSession(admin.id);

        // Redirect to dashboard
        alert('Login successful!');
        window.location.href = 'admin-dashboard.html';
    } else {
        alert('Invalid User ID or Password');
    }
}

/**
 * Handle cancel button on login page
 */
function handleCancel() {
    document.getElementById('userId').value = '';
    document.getElementById('password').value = '';
}

/**
 * Handle admin signup
 */
function handleSignup() {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const category = document.getElementById('category').value;

    // Validation - All fields mandatory
    if (!name || !email || !password || !category) {
        alert('All fields are mandatory!');
        return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address');
        return;
    }

    // Get existing admins
    const admins = JSON.parse(localStorage.getItem('admins')) || [];

    // Check if email already exists
    if (admins.some(a => a.email === email)) {
        alert('Email already registered!');
        return;
    }

    // Generate admin ID
    const adminId = 'A' + String(admins.length + 1).padStart(3, '0');

    // Create new admin/vendor object
    const newAdmin = {
        id: adminId,
        name: name,
        email: email,
        password: password,
        category: category,
        createdAt: new Date().toISOString()
    };

    // Add to admins array
    admins.push(newAdmin);

    // Save to localStorage
    localStorage.setItem('admins', JSON.stringify(admins));

    // Also add to vendors if category is selected
    if (category) {
        const vendors = JSON.parse(localStorage.getItem('vendors')) || [];
        const vendorId = 'V' + String(vendors.length + 1).padStart(3, '0');

        const newVendor = {
            id: vendorId,
            name: name,
            email: email,
            category: category,
            createdAt: new Date().toISOString()
        };

        vendors.push(newVendor);
        localStorage.setItem('vendors', JSON.stringify(vendors));
    }

    alert('Signup successful! Please login with your credentials.');
    window.location.href = 'admin-login.html';
}
