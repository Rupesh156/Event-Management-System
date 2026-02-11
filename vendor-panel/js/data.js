// ===================================
// DUMMY DATA FOR VENDOR PANEL
// ===================================

/**
 * Initialize dummy data in localStorage
 */
function initializeVendorData() {
    // Check if data already exists
    if (!localStorage.getItem('vendors')) {
        const vendors = [
            {
                id: 'v1',
                name: 'Rose Garden Florist',
                category: 'Florist',
                contact: '9876543210',
                email: 'rose@florist.com',
                username: 'Vendor',
                password: 'Vendor'
            },
            {
                id: 'v2',
                name: 'Lily Flowers',
                category: 'Florist',
                contact: '9876543211',
                email: 'lily@florist.com',
                username: 'vendor2',
                password: 'vendor2'
            },
            {
                id: 'v3',
                name: 'Tulip Decorations',
                category: 'Florist',
                contact: '9876543212',
                email: 'tulip@florist.com',
                username: 'vendor3',
                password: 'vendor3'
            },
            {
                id: 'v4',
                name: 'Orchid Events',
                category: 'Florist',
                contact: '9876543213',
                email: 'orchid@florist.com',
                username: 'vendor4',
                password: 'vendor4'
            }
        ];
        localStorage.setItem('vendors', JSON.stringify(vendors));
    }

    // Initialize products
    if (!localStorage.getItem('vendorProducts')) {
        const products = [
            {
                id: 'p1',
                vendorId: 'v1',
                name: 'Red Roses Bouquet',
                price: 500,
                image: 'roses.jpg'
            },
            {
                id: 'p2',
                vendorId: 'v1',
                name: 'White Lilies',
                price: 600,
                image: 'lilies.jpg'
            },
            {
                id: 'p3',
                vendorId: 'v1',
                name: 'Mixed Flowers',
                price: 800,
                image: 'mixed.jpg'
            },
            {
                id: 'p4',
                vendorId: 'v1',
                name: 'Orchid Arrangement',
                price: 1200,
                image: 'orchid.jpg'
            },
            {
                id: 'p5',
                vendorId: 'v2',
                name: 'Sunflower Bouquet',
                price: 450,
                image: 'sunflower.jpg'
            },
            {
                id: 'p6',
                vendorId: 'v2',
                name: 'Tulip Arrangement',
                price: 700,
                image: 'tulip.jpg'
            }
        ];
        localStorage.setItem('vendorProducts', JSON.stringify(products));
    }

    // Initialize requested items
    if (!localStorage.getItem('requestedItems')) {
        const requestedItems = [
            {
                id: 'r1',
                itemName: 'Item 1',
                description: 'Wedding decoration flowers',
                requestedBy: 'John Doe',
                date: '2026-02-15'
            },
            {
                id: 'r2',
                itemName: 'Item 2',
                description: 'Birthday party balloons',
                requestedBy: 'Jane Smith',
                date: '2026-02-18'
            },
            {
                id: 'r3',
                itemName: 'Item 3',
                description: 'Corporate event centerpieces',
                requestedBy: 'ABC Company',
                date: '2026-02-20'
            },
            {
                id: 'r4',
                itemName: 'Item 4',
                description: 'Anniversary roses',
                requestedBy: 'Mike Johnson',
                date: '2026-02-22'
            }
        ];
        localStorage.setItem('requestedItems', JSON.stringify(requestedItems));
    }

    // Initialize orders
    if (!localStorage.getItem('vendorOrders')) {
        const orders = [
            {
                id: 'o1',
                vendorId: 'v1',
                customerName: 'Rahul Kumar',
                email: 'rahul@email.com',
                address: '123 MG Road, Bangalore',
                status: 'Received',
                orderDate: '2026-02-10'
            },
            {
                id: 'o2',
                vendorId: 'v1',
                customerName: 'Priya Sharma',
                email: 'priya@email.com',
                address: '456 Park Street, Mumbai',
                status: 'Ready for Shipping',
                orderDate: '2026-02-11'
            },
            {
                id: 'o3',
                vendorId: 'v1',
                customerName: 'Amit Patel',
                email: 'amit@email.com',
                address: '789 Lake View, Delhi',
                status: 'Out for Delivery',
                orderDate: '2026-02-09'
            }
        ];
        localStorage.setItem('vendorOrders', JSON.stringify(orders));
    }
}

// Initialize data when script loads
initializeVendorData();

/**
 * Get all vendors
 * @returns {Array} - Array of vendor objects
 */
function getVendors() {
    const vendors = localStorage.getItem('vendors');
    return vendors ? JSON.parse(vendors) : [];
}

/**
 * Get vendor by ID
 * @param {string} vendorId - Vendor ID
 * @returns {Object|null} - Vendor object or null
 */
function getVendorById(vendorId) {
    const vendors = getVendors();
    return vendors.find(v => v.id === vendorId) || null;
}

/**
 * Get vendor by username
 * @param {string} username - Username
 * @returns {Object|null} - Vendor object or null
 */
function getVendorByUsername(username) {
    const vendors = getVendors();
    return vendors.find(v => v.username === username) || null;
}

/**
 * Get all products
 * @returns {Array} - Array of product objects
 */
function getAllProducts() {
    const products = localStorage.getItem('vendorProducts');
    return products ? JSON.parse(products) : [];
}

/**
 * Get products by vendor ID
 * @param {string} vendorId - Vendor ID
 * @returns {Array} - Array of product objects
 */
function getProductsByVendor(vendorId) {
    const products = getAllProducts();
    return products.filter(p => p.vendorId === vendorId);
}

/**
 * Get all requested items
 * @returns {Array} - Array of requested item objects
 */
function getRequestedItems() {
    const items = localStorage.getItem('requestedItems');
    return items ? JSON.parse(items) : [];
}

/**
 * Get all orders
 * @returns {Array} - Array of order objects
 */
function getAllOrders() {
    const orders = localStorage.getItem('vendorOrders');
    return orders ? JSON.parse(orders) : [];
}

/**
 * Get orders by vendor ID
 * @param {string} vendorId - Vendor ID
 * @returns {Array} - Array of order objects
 */
function getOrdersByVendor(vendorId) {
    const orders = getAllOrders();
    return orders.filter(o => o.vendorId === vendorId);
}
