/**
 * data.js - Seeds dummy data into localStorage on first visit.
 * This file acts as our "database" since we have no backend.
 * Data is only seeded if it doesn't already exist (prevents overwriting).
 */

(function seedData() {
    if (!localStorage.getItem('users')) {
        var users = [
            { username: 'admin', password: 'admin123', role: 'admin' },
            { username: 'vendor1', password: 'vendor123', role: 'vendor' },
            { username: 'vendor2', password: 'vendor123', role: 'vendor' },
            { username: 'user1', password: 'user123', role: 'user' },
            { username: 'user2', password: 'user123', role: 'user' }
        ];
        localStorage.setItem('users', JSON.stringify(users));
    }

    if (!localStorage.getItem('memberships')) {
        var memberships = [
            {
                membershipNo: 'MEM-001',
                vendorName: 'vendor1',
                vendorEmail: 'vendor1@example.com',
                phone: '9876543210',
                duration: 6,
                status: 'active',
                startDate: '2025-01-01'
            },
            {
                membershipNo: 'MEM-002',
                vendorName: 'vendor2',
                vendorEmail: 'vendor2@example.com',
                phone: '9876543211',
                duration: 12,
                status: 'active',
                startDate: '2025-06-01'
            }
        ];
        localStorage.setItem('memberships', JSON.stringify(memberships));
    }

    if (!localStorage.getItem('vendorItems')) {
        var vendorItems = [
            { id: 1, vendor: 'vendor1', name: 'Sound System', price: 5000, category: 'Audio', available: true },
            { id: 2, vendor: 'vendor1', name: 'LED Lights', price: 3000, category: 'Lighting', available: true },
            { id: 3, vendor: 'vendor2', name: 'Projector', price: 8000, category: 'Equipment', available: true },
            { id: 4, vendor: 'vendor2', name: 'Stage Setup', price: 15000, category: 'Setup', available: false }
        ];
        localStorage.setItem('vendorItems', JSON.stringify(vendorItems));
    }

    if (!localStorage.getItem('vendorRequests')) {
        localStorage.setItem('vendorRequests', JSON.stringify([]));
    }

    if (!localStorage.getItem('userCart')) {
        localStorage.setItem('userCart', JSON.stringify([]));
    }

    if (!localStorage.getItem('guestList')) {
        var guestList = [
            { id: 1, user: 'user1', name: 'Rahul Sharma', email: 'rahul@example.com', vip: false },
            { id: 2, user: 'user1', name: 'Priya Singh', email: 'priya@example.com', vip: true }
        ];
        localStorage.setItem('guestList', JSON.stringify(guestList));
    }

    if (!localStorage.getItem('orders')) {
        var orders = [
            { id: 1, user: 'user1', items: ['Sound System'], total: 5000, status: 'Confirmed', date: '2025-10-15' },
            { id: 2, user: 'user1', items: ['LED Lights', 'Projector'], total: 11000, status: 'Pending', date: '2025-11-01' }
        ];
        localStorage.setItem('orders', JSON.stringify(orders));
    }

    if (!localStorage.getItem('transactions')) {
        var transactions = [
            { id: 1, vendor: 'vendor1', item: 'Sound System', buyer: 'user1', amount: 5000, date: '2025-10-15', status: 'Completed' },
            { id: 2, vendor: 'vendor1', item: 'LED Lights', buyer: 'user1', amount: 3000, date: '2025-11-01', status: 'Pending' }
        ];
        localStorage.setItem('transactions', JSON.stringify(transactions));
    }

    if (!localStorage.getItem('nextItemId')) {
        localStorage.setItem('nextItemId', '5');
    }
    if (!localStorage.getItem('nextMembershipNo')) {
        localStorage.setItem('nextMembershipNo', '3');
    }
    if (!localStorage.getItem('nextGuestId')) {
        localStorage.setItem('nextGuestId', '3');
    }
    if (!localStorage.getItem('nextOrderId')) {
        localStorage.setItem('nextOrderId', '3');
    }
})();
