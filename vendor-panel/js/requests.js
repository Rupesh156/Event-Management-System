// ===================================
// REQUESTED ITEMS MANAGEMENT
// ===================================

/**
 * Load requested items into the page
 */
function loadRequestedItems() {
    const items = getRequestedItems();
    const container = document.getElementById('requestItems');

    if (!container) {
        return;
    }

    container.innerHTML = '';

    if (items.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #666;">No requested items found</p>';
        return;
    }

    items.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'request-item';
        itemDiv.innerHTML = `
            <h3>${item.itemName}</h3>
            <p>${item.description}</p>
            <p><small>Requested by: ${item.requestedBy}</small></p>
        `;
        container.appendChild(itemDiv);
    });
}
