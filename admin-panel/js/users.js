/**
 * users.js - User Management Logic
 * Handles adding and updating users
 */

/**
 * Add new user
 */
function addUser() {
    const name = document.getElementById('userName').value.trim();
    const email = document.getElementById('userEmail').value.trim();
    const phone = document.getElementById('userPhone').value.trim();
    const address = document.getElementById('userAddress').value.trim();

    // Validation
    if (!name || !email || !phone || !address) {
        alert('All fields are mandatory!');
        return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address');
        return;
    }

    // Phone validation (10 digits)
    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(phone)) {
        alert('Please enter a valid 10-digit phone number');
        return;
    }

    // Get existing users
    const users = JSON.parse(localStorage.getItem('users')) || [];

    // Check if email already exists
    if (users.some(u => u.email === email)) {
        alert('Email already registered!');
        return;
    }

    // Generate user ID
    const userId = 'U' + String(users.length + 1).padStart(3, '0');

    // Create new user object
    const newUser = {
        id: userId,
        name: name,
        email: email,
        phone: phone,
        address: address,
        createdAt: new Date().toISOString()
    };

    // Add to users array
    users.push(newUser);

    // Save to localStorage
    localStorage.setItem('users', JSON.stringify(users));

    alert('User added successfully! User ID: ' + userId);

    // Clear form
    document.getElementById('userName').value = '';
    document.getElementById('userEmail').value = '';
    document.getElementById('userPhone').value = '';
    document.getElementById('userAddress').value = '';
}

/**
 * Search user by ID
 */
function searchUser() {
    const userId = document.getElementById('updateUserId').value.trim();

    if (!userId) {
        alert('Please enter User ID');
        return;
    }

    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('users')) || [];

    // Find user
    const user = users.find(u => u.id === userId);

    if (user) {
        // Populate form fields
        document.getElementById('updateUserName').value = user.name;
        document.getElementById('updateUserEmail').value = user.email;
        document.getElementById('updateUserPhone').value = user.phone;
        document.getElementById('updateUserAddress').value = user.address;

        // Show update fields
        document.getElementById('userUpdateFields').style.display = 'block';
    } else {
        alert('User not found!');
        document.getElementById('userUpdateFields').style.display = 'none';
    }
}

/**
 * Update user details
 */
function updateUser() {
    const userId = document.getElementById('updateUserId').value.trim();
    const name = document.getElementById('updateUserName').value.trim();
    const email = document.getElementById('updateUserEmail').value.trim();
    const phone = document.getElementById('updateUserPhone').value.trim();
    const address = document.getElementById('updateUserAddress').value.trim();

    // Validation
    if (!name || !email || !phone || !address) {
        alert('All fields are mandatory!');
        return;
    }

    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('users')) || [];

    // Find user index
    const userIndex = users.findIndex(u => u.id === userId);

    if (userIndex !== -1) {
        // Update user details
        users[userIndex].name = name;
        users[userIndex].email = email;
        users[userIndex].phone = phone;
        users[userIndex].address = address;
        users[userIndex].updatedAt = new Date().toISOString();

        // Save to localStorage
        localStorage.setItem('users', JSON.stringify(users));

        alert('User updated successfully!');

        // Clear form
        document.getElementById('updateUserId').value = '';
        document.getElementById('userUpdateFields').style.display = 'none';
    } else {
        alert('User not found!');
    }
}
