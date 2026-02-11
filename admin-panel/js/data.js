/**
 * data.js - Dummy Data for Admin Panel
 * This file initializes dummy admin, user, vendor, and membership data
 */

// Initialize dummy admin data if not exists
function initializeDummyData() {
    // Check if admins exist in localStorage
    if (!localStorage.getItem('admins')) {
        const dummyAdmins = [
            {
                id: 'admin',
                password: 'admin123',
                name: 'System Admin',
                email: 'admin@eventmanagement.com'
            }
        ];
        localStorage.setItem('admins', JSON.stringify(dummyAdmins));
    }

    // Initialize users array if not exists
    if (!localStorage.getItem('users')) {
        const dummyUsers = [
            {
                id: 'U001',
                name: 'John Doe',
                email: 'john@example.com',
                phone: '1234567890',
                address: '123 Main St'
            },
            {
                id: 'U002',
                name: 'Jane Smith',
                email: 'jane@example.com',
                phone: '0987654321',
                address: '456 Oak Ave'
            }
        ];
        localStorage.setItem('users', JSON.stringify(dummyUsers));
    }

    // Initialize vendors array if not exists
    if (!localStorage.getItem('vendors')) {
        const dummyVendors = [
            {
                id: 'V001',
                name: 'Delicious Catering',
                email: 'catering@example.com',
                category: 'Catering'
            },
            {
                id: 'V002',
                name: 'Beautiful Flowers',
                email: 'flowers@example.com',
                category: 'Florist'
            }
        ];
        localStorage.setItem('vendors', JSON.stringify(dummyVendors));
    }

    // Initialize memberships array if not exists
    if (!localStorage.getItem('memberships')) {
        const dummyMemberships = [
            {
                membershipNumber: 'M001',
                userId: 'U001',
                name: 'John Doe',
                email: 'john@example.com',
                duration: 12,
                startDate: '2026-01-01',
                expiryDate: '2027-01-01',
                status: 'active'
            }
        ];
        localStorage.setItem('memberships', JSON.stringify(dummyMemberships));
    }
}

// Call initialization on page load
initializeDummyData();
