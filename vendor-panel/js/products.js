// ===================================
// PRODUCT MANAGEMENT
// ===================================

/**
 * Add a new product
 * @param {string} name - Product name
 * @param {number} price - Product price
 * @param {string} image - Product image
 * @returns {Object} - Result object with success status and message
 */
function addProduct(name, price, image) {
    const vendor = getCurrentVendor();

    if (!vendor) {
        return { success: false, message: 'Please login first' };
    }

    const products = getAllProducts();

    // Generate new product ID
    const newId = 'p' + (products.length + 1);

    const newProduct = {
        id: newId,
        vendorId: vendor.id,
        name: name,
        price: parseFloat(price),
        image: image
    };

    products.push(newProduct);
    localStorage.setItem('vendorProducts', JSON.stringify(products));

    return { success: true, message: 'Product added successfully!' };
}

/**
 * Update an existing product
 * @param {string} productId - Product ID
 * @param {string} name - Product name
 * @param {number} price - Product price
 * @param {string} image - Product image
 * @returns {Object} - Result object with success status and message
 */
function updateProduct(productId, name, price, image) {
    const products = getAllProducts();
    const index = products.findIndex(p => p.id === productId);

    if (index === -1) {
        return { success: false, message: 'Product not found' };
    }

    products[index].name = name;
    products[index].price = parseFloat(price);
    products[index].image = image;

    localStorage.setItem('vendorProducts', JSON.stringify(products));

    return { success: true, message: 'Product updated successfully!' };
}

/**
 * Delete a product
 * @param {string} productId - Product ID
 * @returns {Object} - Result object with success status and message
 */
function deleteProduct(productId) {
    if (!confirm('Are you sure you want to delete this product?')) {
        return { success: false, message: 'Delete cancelled' };
    }

    const products = getAllProducts();
    const filteredProducts = products.filter(p => p.id !== productId);

    localStorage.setItem('vendorProducts', JSON.stringify(filteredProducts));

    return { success: true, message: 'Product deleted successfully!' };
}

/**
 * Load vendor products into table
 */
function loadVendorProductsTable() {
    const vendor = getCurrentVendor();

    if (!vendor) {
        return;
    }

    const products = getProductsByVendor(vendor.id);
    const tbody = document.getElementById('productTableBody');

    if (!tbody) {
        return;
    }

    tbody.innerHTML = '';

    if (products.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" style="text-align: center;">No products found</td></tr>';
        return;
    }

    products.forEach(product => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${product.image}</td>
            <td>${product.name}</td>
            <td>₹${product.price}</td>
            <td>
                <button class="btn-update" onclick="editProduct('${product.id}')">Update</button>
                <button class="btn-delete" onclick="removeProduct('${product.id}')">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

/**
 * Edit product (populate form with product data)
 * @param {string} productId - Product ID
 */
function editProduct(productId) {
    const products = getAllProducts();
    const product = products.find(p => p.id === productId);

    if (!product) {
        alert('Product not found');
        return;
    }

    // Populate form
    document.getElementById('productName').value = product.name;
    document.getElementById('productPrice').value = product.price;
    document.getElementById('productImage').value = product.image;

    // Change form button to update mode
    const form = document.getElementById('addProductForm');
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.textContent = 'Update Product';
    submitBtn.className = 'btn-update-product';

    // Store product ID for update
    form.dataset.editingId = productId;

    // Modify form submission handler
    form.onsubmit = function (e) {
        e.preventDefault();

        const name = document.getElementById('productName').value;
        const price = document.getElementById('productPrice').value;
        const image = document.getElementById('productImage').value || 'placeholder.jpg';

        const result = updateProduct(productId, name, price, image);

        const messageEl = document.getElementById('formMessage');
        messageEl.textContent = result.message;
        messageEl.className = result.success ? 'form-message success' : 'form-message error';

        if (result.success) {
            // Reset form to add mode
            form.reset();
            submitBtn.textContent = 'Add The Product';
            submitBtn.className = 'btn-add-product';
            delete form.dataset.editingId;

            // Restore original submit handler
            form.onsubmit = null;

            loadVendorProductsTable();
        }
    };

    // Scroll to form
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * Remove product
 * @param {string} productId - Product ID
 */
function removeProduct(productId) {
    const result = deleteProduct(productId);

    if (result.success) {
        loadVendorProductsTable();
    }
}
