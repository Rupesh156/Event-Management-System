/**
 * vendors.js - Vendor Management Logic
 * Handles adding and updating vendors
 */

/**
 * Add new vendor
 */
function addVendor() {
    const name = document.getElementById('vendorName').value.trim();
    const email = document.getElementById('vendorEmail').value.trim();
    const category = document.getElementById('vendorCategory').value;

    // Validation
    if (!name || !email || !category) {
        alert('All fields are mandatory!');
        return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address');
        return;
    }

    // Get existing vendors
    const vendors = JSON.parse(localStorage.getItem('vendors')) || [];

    // Check if email already exists
    if (vendors.some(v => v.email === email)) {
        alert('Email already registered!');
        return;
    }

    // Generate vendor ID
    const vendorId = 'V' + String(vendors.length + 1).padStart(3, '0');

    // Create new vendor object
    const newVendor = {
        id: vendorId,
        name: name,
        email: email,
        category: category,
        createdAt: new Date().toISOString()
    };

    // Add to vendors array
    vendors.push(newVendor);

    // Save to localStorage
    localStorage.setItem('vendors', JSON.stringify(vendors));

    alert('Vendor added successfully! Vendor ID: ' + vendorId);

    // Clear form
    document.getElementById('vendorName').value = '';
    document.getElementById('vendorEmail').value = '';
    document.getElementById('vendorCategory').value = '';
}

/**
 * Search vendor by ID
 */
function searchVendor() {
    const vendorId = document.getElementById('updateVendorId').value.trim();

    if (!vendorId) {
        alert('Please enter Vendor ID');
        return;
    }

    // Get vendors from localStorage
    const vendors = JSON.parse(localStorage.getItem('vendors')) || [];

    // Find vendor
    const vendor = vendors.find(v => v.id === vendorId);

    if (vendor) {
        // Populate form fields
        document.getElementById('updateVendorName').value = vendor.name;
        document.getElementById('updateVendorEmail').value = vendor.email;
        document.getElementById('updateVendorCategory').value = vendor.category;

        // Show update fields
        document.getElementById('vendorUpdateFields').style.display = 'block';
    } else {
        alert('Vendor not found!');
        document.getElementById('vendorUpdateFields').style.display = 'none';
    }
}

/**
 * Update vendor details
 */
function updateVendor() {
    const vendorId = document.getElementById('updateVendorId').value.trim();
    const name = document.getElementById('updateVendorName').value.trim();
    const email = document.getElementById('updateVendorEmail').value.trim();
    const category = document.getElementById('updateVendorCategory').value;

    // Validation
    if (!name || !email || !category) {
        alert('All fields are mandatory!');
        return;
    }

    // Get vendors from localStorage
    const vendors = JSON.parse(localStorage.getItem('vendors')) || [];

    // Find vendor index
    const vendorIndex = vendors.findIndex(v => v.id === vendorId);

    if (vendorIndex !== -1) {
        // Update vendor details
        vendors[vendorIndex].name = name;
        vendors[vendorIndex].email = email;
        vendors[vendorIndex].category = category;
        vendors[vendorIndex].updatedAt = new Date().toISOString();

        // Save to localStorage
        localStorage.setItem('vendors', JSON.stringify(vendors));

        alert('Vendor updated successfully!');

        // Clear form
        document.getElementById('updateVendorId').value = '';
        document.getElementById('vendorUpdateFields').style.display = 'none';
    } else {
        alert('Vendor not found!');
    }
}
