/**
 * order.js - Order Status Management
 * Handles order status display and updates
 */

// Get all orders
function getAllOrders() {
    const ordersData = localStorage.getItem('orders');
    return ordersData ? JSON.parse(ordersData) : [];
}

// Get user's latest order
function getUserLatestOrder() {
    const session = getSession();
    if (!session) return null;

    const orders = getAllOrders();
    const userOrders = orders.filter(function (order) {
        return order.username === session.username;
    });

    if (userOrders.length === 0) return null;

    // Return the most recent order
    return userOrders[userOrders.length - 1];
}

// Get order by ID
function getOrderById(orderId) {
    const orders = getAllOrders();
    return orders.find(function (order) {
        return order.orderId === orderId;
    });
}

// Update order status
function updateOrderStatus(orderId, newStatus) {
    const orders = getAllOrders();
    const orderIndex = orders.findIndex(function (order) {
        return order.orderId === orderId;
    });

    if (orderIndex !== -1) {
        orders[orderIndex].status = newStatus;
        orders[orderIndex].lastUpdated = new Date().toISOString();
        localStorage.setItem('orders', JSON.stringify(orders));
        return true;
    }

    return false;
}

// Get available status options
function getStatusOptions() {
    return [
        'Received',
        'Ready for Shipping',
        'Out for Delivery'
    ];
}
