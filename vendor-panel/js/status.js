// ===================================
// ORDER STATUS MANAGEMENT
// ===================================

/**
 * Load orders into status table
 */
function loadOrdersTable() {
    const vendor = getCurrentVendor();

    if (!vendor) {
        return;
    }

    const orders = getOrdersByVendor(vendor.id);
    const tbody = document.getElementById('statusTableBody');

    if (!tbody) {
        return;
    }

    tbody.innerHTML = '';

    if (orders.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center;">No orders found</td></tr>';
        return;
    }

    orders.forEach(order => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${order.customerName}</td>
            <td>${order.email}</td>
            <td>${order.address}</td>
            <td>
                <select class="status-select" id="status-${order.id}" onchange="updateOrderStatus('${order.id}')">
                    <option value="Received" ${order.status === 'Received' ? 'selected' : ''}>Received</option>
                    <option value="Ready for Shipping" ${order.status === 'Ready for Shipping' ? 'selected' : ''}>Ready for Shipping</option>
                    <option value="Out for Delivery" ${order.status === 'Out for Delivery' ? 'selected' : ''}>Out for Delivery</option>
                </select>
            </td>
            <td>
                <button class="btn-update" onclick="saveOrderStatus('${order.id}')">Update</button>
            </td>
            <td>
                <button class="btn-delete" onclick="deleteOrder('${order.id}')">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

/**
 * Update order status
 * @param {string} orderId - Order ID
 */
function updateOrderStatus(orderId) {
    // Status is automatically updated when select changes
    // This function can be used for additional logic if needed
}

/**
 * Save order status
 * @param {string} orderId - Order ID
 */
function saveOrderStatus(orderId) {
    const selectElement = document.getElementById(`status-${orderId}`);
    const newStatus = selectElement.value;

    const orders = getAllOrders();
    const orderIndex = orders.findIndex(o => o.id === orderId);

    if (orderIndex === -1) {
        alert('Order not found');
        return;
    }

    orders[orderIndex].status = newStatus;
    localStorage.setItem('vendorOrders', JSON.stringify(orders));

    alert('Order status updated successfully!');
}

/**
 * Delete an order
 * @param {string} orderId - Order ID
 */
function deleteOrder(orderId) {
    if (!confirm('Are you sure you want to delete this order?')) {
        return;
    }

    const orders = getAllOrders();
    const filteredOrders = orders.filter(o => o.id !== orderId);

    localStorage.setItem('vendorOrders', JSON.stringify(filteredOrders));

    alert('Order deleted successfully!');
    loadOrdersTable();
}
