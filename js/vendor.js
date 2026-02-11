/**
 * vendor.js - Vendor dashboard features.
 * Matches flowchart: Vendor -> Main Page -> Your Items | Add New Item | Transactions
 *
 * Your Items: Insert, Delete items
 * Add New Item: Product Status, User Request, Request Item, View Product
 * Transactions: View vendor transactions
 */

(function () {
    // Check access: only vendor allowed
    checkAccess('vendor');

    // Display username in navbar
    var session = getSession();
    if (session) {
        document.getElementById('navUser').textContent = session.username;
    }

    var currentVendor = session.username;

    // Load initial data
    renderVendorItems();
    renderProductStatus();
    renderUserRequests();
    renderViewProduct();
    renderTransactions();

    // ---- TAB SWITCHING (Your Items | Add New Item | Transactions) ----
    window.showSection = function (sectionId, btn) {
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

    // ---- SUB-SECTION SWITCHING (under Add New Item) ----
    window.showSubSection = function (subId) {
        var subs = document.querySelectorAll('.sub-section');
        for (var i = 0; i < subs.length; i++) {
            subs[i].style.display = 'none';
        }
        document.getElementById(subId).style.display = 'block';
    };

    // ---- YOUR ITEMS: Render vendor's own items ----
    function renderVendorItems() {
        var items = JSON.parse(localStorage.getItem('vendorItems')) || [];
        var myItems = items.filter(function (item) { return item.vendor === currentVendor; });

        var container = document.getElementById('vendorItemsList');
        if (myItems.length === 0) {
            container.innerHTML = '<p>No items found. Click "Insert New Item" to add one.</p>';
            return;
        }

        var html = '<table>';
        html += '<tr><th>ID</th><th>Name</th><th>Price</th><th>Category</th><th>Available</th><th>Action</th></tr>';
        for (var i = 0; i < myItems.length; i++) {
            var item = myItems[i];
            html += '<tr>';
            html += '<td>' + item.id + '</td>';
            html += '<td>' + item.name + '</td>';
            html += '<td>' + item.price + '</td>';
            html += '<td>' + item.category + '</td>';
            html += '<td>' + (item.available ? 'Yes' : 'No') + '</td>';
            html += '<td><button class="btn btn-small btn-danger" onclick="deleteItem(' + item.id + ')">Delete</button></td>';
            html += '</tr>';
        }
        html += '</table>';
        container.innerHTML = html;
    }

    // ---- INSERT ITEM ----
    window.showInsertForm = function () {
        document.getElementById('insertForm').style.display = 'block';
    };

    window.hideInsertForm = function () {
        document.getElementById('insertForm').style.display = 'none';
    };

    window.insertItem = function () {
        var name = document.getElementById('itemName').value.trim();
        var price = document.getElementById('itemPrice').value;
        var category = document.getElementById('itemCategory').value.trim();
        var available = document.getElementById('itemAvailable').checked;

        // Validate required fields
        if (!name || !price || !category) {
            alert('All fields are required.');
            return;
        }

        // Generate new ID
        var nextId = parseInt(localStorage.getItem('nextItemId')) || 5;

        var newItem = {
            id: nextId,
            vendor: currentVendor,
            name: name,
            price: parseFloat(price),
            category: category,
            available: available
        };

        // Save to localStorage
        var items = JSON.parse(localStorage.getItem('vendorItems')) || [];
        items.push(newItem);
        localStorage.setItem('vendorItems', JSON.stringify(items));
        localStorage.setItem('nextItemId', String(nextId + 1));

        // Reset form and refresh
        document.getElementById('itemName').value = '';
        document.getElementById('itemPrice').value = '';
        document.getElementById('itemCategory').value = '';
        document.getElementById('itemAvailable').checked = true;
        hideInsertForm();
        renderVendorItems();
        renderProductStatus();
        renderViewProduct();

        alert('Item added successfully!');
    };

    // ---- DELETE ITEM ----
    window.deleteItem = function (itemId) {
        if (!confirm('Are you sure you want to delete this item?')) return;

        var items = JSON.parse(localStorage.getItem('vendorItems')) || [];
        items = items.filter(function (item) { return item.id !== itemId; });
        localStorage.setItem('vendorItems', JSON.stringify(items));

        renderVendorItems();
        renderProductStatus();
        renderViewProduct();
    };

    // ---- PRODUCT STATUS ----
    function renderProductStatus() {
        var items = JSON.parse(localStorage.getItem('vendorItems')) || [];
        var myItems = items.filter(function (item) { return item.vendor === currentVendor; });

        var container = document.getElementById('productStatusList');
        if (myItems.length === 0) {
            container.innerHTML = '<p>No products found.</p>';
            return;
        }

        var html = '<table>';
        html += '<tr><th>Name</th><th>Price</th><th>Status</th></tr>';
        for (var i = 0; i < myItems.length; i++) {
            html += '<tr>';
            html += '<td>' + myItems[i].name + '</td>';
            html += '<td>' + myItems[i].price + '</td>';
            html += '<td>' + (myItems[i].available ? 'Available' : 'Unavailable') + '</td>';
            html += '</tr>';
        }
        html += '</table>';
        container.innerHTML = html;
    }

    // ---- USER REQUESTS ----
    function renderUserRequests() {
        var requests = JSON.parse(localStorage.getItem('vendorRequests')) || [];
        var myRequests = requests.filter(function (r) { return r.vendor === currentVendor; });

        var container = document.getElementById('userRequestList');
        if (myRequests.length === 0) {
            container.innerHTML = '<p>No user requests at this time.</p>';
            return;
        }

        var html = '<table>';
        html += '<tr><th>Item</th><th>Quantity</th><th>Requested By</th><th>Date</th></tr>';
        for (var i = 0; i < myRequests.length; i++) {
            html += '<tr>';
            html += '<td>' + myRequests[i].item + '</td>';
            html += '<td>' + myRequests[i].quantity + '</td>';
            html += '<td>' + myRequests[i].requestedBy + '</td>';
            html += '<td>' + myRequests[i].date + '</td>';
            html += '</tr>';
        }
        html += '</table>';
        container.innerHTML = html;
    }

    // ---- REQUEST ITEM (vendor requesting stock) ----
    window.submitRequest = function () {
        var itemName = document.getElementById('requestItemName').value.trim();
        var qty = document.getElementById('requestItemQty').value;

        if (!itemName || !qty) {
            alert('Please fill in all fields.');
            return;
        }

        var requests = JSON.parse(localStorage.getItem('vendorRequests')) || [];
        requests.push({
            vendor: currentVendor,
            item: itemName,
            quantity: parseInt(qty),
            requestedBy: currentVendor,
            date: new Date().toISOString().split('T')[0]
        });
        localStorage.setItem('vendorRequests', JSON.stringify(requests));

        document.getElementById('requestItemName').value = '';
        document.getElementById('requestItemQty').value = '1';

        var msgEl = document.getElementById('requestMsg');
        msgEl.textContent = 'Request submitted successfully!';
        msgEl.style.display = 'block';

        renderUserRequests();
    };

    // ---- VIEW PRODUCT (all vendor's products) ----
    function renderViewProduct() {
        var items = JSON.parse(localStorage.getItem('vendorItems')) || [];
        var myItems = items.filter(function (item) { return item.vendor === currentVendor; });

        var container = document.getElementById('viewProductList');
        if (myItems.length === 0) {
            container.innerHTML = '<p>No products to display.</p>';
            return;
        }

        var html = '<table>';
        html += '<tr><th>ID</th><th>Name</th><th>Price</th><th>Category</th><th>Available</th></tr>';
        for (var i = 0; i < myItems.length; i++) {
            var item = myItems[i];
            html += '<tr>';
            html += '<td>' + item.id + '</td>';
            html += '<td>' + item.name + '</td>';
            html += '<td>' + item.price + '</td>';
            html += '<td>' + item.category + '</td>';
            html += '<td>' + (item.available ? 'Yes' : 'No') + '</td>';
            html += '</tr>';
        }
        html += '</table>';
        container.innerHTML = html;
    }

    // ---- TRANSACTIONS ----
    function renderTransactions() {
        var transactions = JSON.parse(localStorage.getItem('transactions')) || [];
        var myTransactions = transactions.filter(function (t) { return t.vendor === currentVendor; });

        var container = document.getElementById('transactionList');
        if (myTransactions.length === 0) {
            container.innerHTML = '<p>No transactions found.</p>';
            return;
        }

        var html = '<table>';
        html += '<tr><th>ID</th><th>Item</th><th>Buyer</th><th>Amount</th><th>Date</th><th>Status</th></tr>';
        for (var i = 0; i < myTransactions.length; i++) {
            var t = myTransactions[i];
            html += '<tr>';
            html += '<td>' + t.id + '</td>';
            html += '<td>' + t.item + '</td>';
            html += '<td>' + t.buyer + '</td>';
            html += '<td>' + t.amount + '</td>';
            html += '<td>' + t.date + '</td>';
            html += '<td>' + t.status + '</td>';
            html += '</tr>';
        }
        html += '</table>';
        container.innerHTML = html;
    }
})();
