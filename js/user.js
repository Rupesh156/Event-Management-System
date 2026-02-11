/**
 * user.js - User dashboard features.
 * Matches flowchart: User -> Vendor | Cart | Guest List | Order Status
 *
 * Vendor: Browse vendor items, add to cart
 * Cart: View cart, Payment -> Total Amount -> Cancel
 * Guest List: Add, Update, Delete guests
 * Order Status: Check order status
 */

(function () {
    // Check access: only user allowed
    checkAccess('user');

    // Display username in navbar
    var session = getSession();
    if (session) {
        document.getElementById('navUser').textContent = session.username;
    }

    var currentUser = session.username;

    // Load initial data
    renderVendorItems();
    renderCart();
    renderGuestList();
    renderOrderStatus();

    // ---- TAB SWITCHING (Vendor | Cart | Guest List | Order Status) ----
    window.showUserSection = function (sectionId, btn) {
        var sections = document.querySelectorAll('.section');
        for (var i = 0; i < sections.length; i++) {
            sections[i].style.display = 'none';
        }
        document.getElementById(sectionId).style.display = 'block';

        var tabs = document.querySelectorAll('.tab-btn');
        for (var j = 0; j < tabs.length; j++) {
            tabs[j].classList.remove('active');
        }
        btn.classList.add('active');
    };

    // ---- VENDOR: Browse items and add to cart ----
    function renderVendorItems() {
        var items = JSON.parse(localStorage.getItem('vendorItems')) || [];
        var availableItems = items.filter(function (item) { return item.available; });

        var container = document.getElementById('vendorItemsBrowse');
        if (availableItems.length === 0) {
            container.innerHTML = '<p>No items available from vendors.</p>';
            return;
        }

        var html = '<table>';
        html += '<tr><th>Name</th><th>Price</th><th>Category</th><th>Vendor</th><th>Action</th></tr>';
        for (var i = 0; i < availableItems.length; i++) {
            var item = availableItems[i];
            html += '<tr>';
            html += '<td>' + item.name + '</td>';
            html += '<td>' + item.price + '</td>';
            html += '<td>' + item.category + '</td>';
            html += '<td>' + item.vendor + '</td>';
            html += '<td><button class="btn btn-small" onclick="addToCart(' + item.id + ')">Add to Cart</button></td>';
            html += '</tr>';
        }
        html += '</table>';
        container.innerHTML = html;
    }

    // ---- ADD TO CART ----
    window.addToCart = function (itemId) {
        var items = JSON.parse(localStorage.getItem('vendorItems')) || [];
        var item = null;
        for (var i = 0; i < items.length; i++) {
            if (items[i].id === itemId) {
                item = items[i];
                break;
            }
        }

        if (!item) {
            alert('Item not found.');
            return;
        }

        // Get current cart
        var cart = JSON.parse(localStorage.getItem('userCart')) || [];

        // Check if already in cart
        var alreadyInCart = false;
        for (var j = 0; j < cart.length; j++) {
            if (cart[j].itemId === itemId && cart[j].user === currentUser) {
                alreadyInCart = true;
                break;
            }
        }

        if (alreadyInCart) {
            alert('This item is already in your cart.');
            return;
        }

        // Add to cart
        cart.push({
            user: currentUser,
            itemId: item.id,
            name: item.name,
            price: item.price,
            vendor: item.vendor
        });
        localStorage.setItem('userCart', JSON.stringify(cart));

        alert(item.name + ' added to cart!');
        renderCart();
    };

    // ---- CART: Display cart items, total, payment, cancel ----
    function renderCart() {
        var cart = JSON.parse(localStorage.getItem('userCart')) || [];
        var myCart = cart.filter(function (c) { return c.user === currentUser; });

        var container = document.getElementById('cartItems');
        var summary = document.getElementById('cartSummary');

        if (myCart.length === 0) {
            container.innerHTML = '<p>Your cart is empty. Browse vendor items to add products.</p>';
            summary.style.display = 'none';
            return;
        }

        var html = '<table>';
        html += '<tr><th>Item</th><th>Price</th><th>Vendor</th><th>Action</th></tr>';
        var total = 0;
        for (var i = 0; i < myCart.length; i++) {
            html += '<tr>';
            html += '<td>' + myCart[i].name + '</td>';
            html += '<td>' + myCart[i].price + '</td>';
            html += '<td>' + myCart[i].vendor + '</td>';
            html += '<td><button class="btn btn-small btn-danger" onclick="removeFromCart(' + myCart[i].itemId + ')">Remove</button></td>';
            html += '</tr>';
            total += myCart[i].price;
        }
        html += '</table>';
        container.innerHTML = html;

        // Show payment summary (Total Amount as per flowchart)
        document.getElementById('totalAmount').textContent = total;
        summary.style.display = 'block';

        hideMsg('cartMsg');
    }

    // ---- REMOVE FROM CART ----
    window.removeFromCart = function (itemId) {
        var cart = JSON.parse(localStorage.getItem('userCart')) || [];
        cart = cart.filter(function (c) {
            return !(c.itemId === itemId && c.user === currentUser);
        });
        localStorage.setItem('userCart', JSON.stringify(cart));
        renderCart();
    };

    // ---- PROCESS PAYMENT ----
    window.processPayment = function () {
        var cart = JSON.parse(localStorage.getItem('userCart')) || [];
        var myCart = cart.filter(function (c) { return c.user === currentUser; });

        if (myCart.length === 0) {
            alert('Your cart is empty.');
            return;
        }

        // Calculate total
        var total = 0;
        var itemNames = [];
        for (var i = 0; i < myCart.length; i++) {
            total += myCart[i].price;
            itemNames.push(myCart[i].name);
        }

        // Create an order
        var nextOrderId = parseInt(localStorage.getItem('nextOrderId')) || 3;
        var newOrder = {
            id: nextOrderId,
            user: currentUser,
            items: itemNames,
            total: total,
            status: 'Confirmed',
            date: new Date().toISOString().split('T')[0]
        };

        var orders = JSON.parse(localStorage.getItem('orders')) || [];
        orders.push(newOrder);
        localStorage.setItem('orders', JSON.stringify(orders));
        localStorage.setItem('nextOrderId', String(nextOrderId + 1));

        // Create transactions for vendors
        var transactions = JSON.parse(localStorage.getItem('transactions')) || [];
        for (var j = 0; j < myCart.length; j++) {
            transactions.push({
                id: transactions.length + 1,
                vendor: myCart[j].vendor,
                item: myCart[j].name,
                buyer: currentUser,
                amount: myCart[j].price,
                date: new Date().toISOString().split('T')[0],
                status: 'Completed'
            });
        }
        localStorage.setItem('transactions', JSON.stringify(transactions));

        // Clear user's cart
        var remainingCart = cart.filter(function (c) { return c.user !== currentUser; });
        localStorage.setItem('userCart', JSON.stringify(remainingCart));

        // Show success
        var msgEl = document.getElementById('cartMsg');
        msgEl.textContent = 'Payment successful! Order #' + nextOrderId + ' placed. Total: ' + total;
        msgEl.style.display = 'block';

        renderCart();
        renderOrderStatus();
    };

    // ---- CANCEL CART ----
    window.cancelCart = function () {
        if (!confirm('Are you sure you want to cancel and empty your cart?')) return;

        var cart = JSON.parse(localStorage.getItem('userCart')) || [];
        var remainingCart = cart.filter(function (c) { return c.user !== currentUser; });
        localStorage.setItem('userCart', JSON.stringify(remainingCart));

        var msgEl = document.getElementById('cartMsg');
        msgEl.textContent = 'Cart has been cancelled.';
        msgEl.style.display = 'block';

        renderCart();
    };

    // ---- GUEST LIST: Add, Update, Delete ----
    function renderGuestList() {
        var guests = JSON.parse(localStorage.getItem('guestList')) || [];
        var myGuests = guests.filter(function (g) { return g.user === currentUser; });

        var container = document.getElementById('guestListTable');
        if (myGuests.length === 0) {
            container.innerHTML = '<p>No guests added yet.</p>';
            return;
        }

        var html = '<table>';
        html += '<tr><th>Name</th><th>Email</th><th>VIP</th><th>Actions</th></tr>';
        for (var i = 0; i < myGuests.length; i++) {
            var g = myGuests[i];
            html += '<tr>';
            html += '<td>' + g.name + '</td>';
            html += '<td>' + g.email + '</td>';
            html += '<td>' + (g.vip ? 'Yes' : 'No') + '</td>';
            html += '<td>';
            html += '<button class="btn btn-small" onclick="editGuest(' + g.id + ')">Update</button> ';
            html += '<button class="btn btn-small btn-danger" onclick="deleteGuest(' + g.id + ')">Delete</button>';
            html += '</td>';
            html += '</tr>';
        }
        html += '</table>';
        container.innerHTML = html;
    }

    // ---- ADD GUEST ----
    window.addGuest = function () {
        var name = document.getElementById('guestName').value.trim();
        var email = document.getElementById('guestEmail').value.trim();
        var vip = document.getElementById('guestVip').checked;

        // Validate required fields
        if (!name || !email) {
            alert('Guest name and email are required.');
            return;
        }

        var nextGuestId = parseInt(localStorage.getItem('nextGuestId')) || 3;
        var newGuest = {
            id: nextGuestId,
            user: currentUser,
            name: name,
            email: email,
            vip: vip
        };

        var guests = JSON.parse(localStorage.getItem('guestList')) || [];
        guests.push(newGuest);
        localStorage.setItem('guestList', JSON.stringify(guests));
        localStorage.setItem('nextGuestId', String(nextGuestId + 1));

        // Reset form
        document.getElementById('guestName').value = '';
        document.getElementById('guestEmail').value = '';
        document.getElementById('guestVip').checked = false;

        alert('Guest added successfully!');
        renderGuestList();
    };

    // ---- UPDATE GUEST ----
    window.editGuest = function (guestId) {
        var guests = JSON.parse(localStorage.getItem('guestList')) || [];
        var guest = null;
        for (var i = 0; i < guests.length; i++) {
            if (guests[i].id === guestId) {
                guest = guests[i];
                break;
            }
        }

        if (!guest) return;

        // Populate form with existing values for editing
        var newName = prompt('Update guest name:', guest.name);
        if (newName === null) return; // Cancelled
        var newEmail = prompt('Update email:', guest.email);
        if (newEmail === null) return;
        var newVip = confirm('Is this guest a VIP?');

        // Validate
        if (!newName.trim() || !newEmail.trim()) {
            alert('Name and email are required.');
            return;
        }

        // Update in localStorage
        for (var j = 0; j < guests.length; j++) {
            if (guests[j].id === guestId) {
                guests[j].name = newName.trim();
                guests[j].email = newEmail.trim();
                guests[j].vip = newVip;
                break;
            }
        }
        localStorage.setItem('guestList', JSON.stringify(guests));

        alert('Guest updated successfully!');
        renderGuestList();
    };

    // ---- DELETE GUEST ----
    window.deleteGuest = function (guestId) {
        if (!confirm('Are you sure you want to delete this guest?')) return;

        var guests = JSON.parse(localStorage.getItem('guestList')) || [];
        guests = guests.filter(function (g) { return g.id !== guestId; });
        localStorage.setItem('guestList', JSON.stringify(guests));

        renderGuestList();
    };

    // ---- ORDER STATUS: Check Status ----
    function renderOrderStatus() {
        var orders = JSON.parse(localStorage.getItem('orders')) || [];
        var myOrders = orders.filter(function (o) { return o.user === currentUser; });

        var container = document.getElementById('orderStatusList');
        if (myOrders.length === 0) {
            container.innerHTML = '<p>No orders found.</p>';
            return;
        }

        var html = '<table>';
        html += '<tr><th>Order #</th><th>Items</th><th>Total</th><th>Status</th><th>Date</th></tr>';
        for (var i = 0; i < myOrders.length; i++) {
            var o = myOrders[i];
            var statusClass = o.status === 'Confirmed' ? 'status-active' : '';
            html += '<tr>';
            html += '<td>' + o.id + '</td>';
            html += '<td>' + o.items.join(', ') + '</td>';
            html += '<td>' + o.total + '</td>';
            html += '<td class="' + statusClass + '">' + o.status + '</td>';
            html += '<td>' + o.date + '</td>';
            html += '</tr>';
        }
        html += '</table>';
        container.innerHTML = html;
    }

    // ---- HELPER ----
    function hideMsg(id) {
        var el = document.getElementById(id);
        if (el) el.style.display = 'none';
    }
})();
