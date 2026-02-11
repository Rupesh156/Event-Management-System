/**
 * cart.js - Shopping Cart Management
 * Handles cart display, quantity updates, and totals
 */

// Render cart items in table
function renderCart() {
    const cart = getCart();
    const cartTableBody = document.getElementById('cartTableBody');
    const cartFooter = document.getElementById('cartFooter');
    const emptyCartMsg = document.getElementById('emptyCartMsg');
    const cartActions = document.getElementById('cartActions');

    if (cart.length === 0) {
        // Show empty cart message
        if (cartTableBody) cartTableBody.innerHTML = '';
        if (emptyCartMsg) emptyCartMsg.style.display = 'block';
        if (cartFooter) cartFooter.style.display = 'none';
        if (cartActions) cartActions.style.display = 'none';
        return;
    }

    // Hide empty message
    if (emptyCartMsg) emptyCartMsg.style.display = 'none';
    if (cartFooter) cartFooter.style.display = 'flex';
    if (cartActions) cartActions.style.display = 'block';

    // Render cart items
    cartTableBody.innerHTML = '';

    cart.forEach(function (item) {
        const totalPrice = item.price * item.quantity;

        const row = document.createElement('tr');
        row.innerHTML = `
      <td>
        <div class="cart-item-image">Image</div>
      </td>
      <td>${item.name}</td>
      <td>${item.price}/-</td>
      <td>
        <select class="quantity-dropdown" data-id="${item.id}">
          ${generateQuantityOptions(item.quantity)}
        </select>
      </td>
      <td>${totalPrice}/-</td>
      <td>
        <button class="btn-remove" data-id="${item.id}">Remove</button>
      </td>
    `;

        cartTableBody.appendChild(row);
    });

    // Update grand total
    updateGrandTotal();

    // Add event listeners for quantity dropdowns
    const quantityDropdowns = document.querySelectorAll('.quantity-dropdown');
    quantityDropdowns.forEach(function (dropdown) {
        dropdown.addEventListener('change', function () {
            const productId = parseInt(this.getAttribute('data-id'));
            const newQuantity = parseInt(this.value);
            updateCartQuantity(productId, newQuantity);
            renderCart(); // Re-render to update totals
        });
    });

    // Add event listeners for remove buttons
    const removeButtons = document.querySelectorAll('.btn-remove');
    removeButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
            const productId = parseInt(this.getAttribute('data-id'));
            if (confirm('Are you sure you want to remove this item from cart?')) {
                removeFromCart(productId);
                renderCart();
            }
        });
    });
}

// Generate quantity dropdown options (1-10)
function generateQuantityOptions(selectedQty) {
    let options = '';
    for (let i = 1; i <= 10; i++) {
        const selected = i === selectedQty ? 'selected' : '';
        options += `<option value="${i}" ${selected}>${i}</option>`;
    }
    return options;
}

// Update grand total display
function updateGrandTotal() {
    const total = calculateCartTotal();
    const grandTotalEl = document.getElementById('grandTotalAmount');
    if (grandTotalEl) {
        grandTotalEl.textContent = total + '/-';
    }
}

// Delete all items from cart
function deleteAllItems() {
    if (confirm('Are you sure you want to remove all items from cart?')) {
        clearCart();
        renderCart();
    }
}

// Proceed to checkout
function proceedToCheckout() {
    const cart = getCart();
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    window.location.href = 'checkout.html';
}
