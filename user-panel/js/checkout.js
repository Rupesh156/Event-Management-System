/**
 * checkout.js - Checkout Form Validation and Order Creation
 * Handles checkout form submission and order processing
 */

// Validate checkout form
function validateCheckoutForm(formData) {
    const errors = [];

    if (!formData.name || formData.name.trim() === '') {
        errors.push('Name is required');
    }

    if (!formData.email || formData.email.trim() === '') {
        errors.push('Email is required');
    } else if (!isValidEmail(formData.email)) {
        errors.push('Please enter a valid email address');
    }

    if (!formData.phone || formData.phone.trim() === '') {
        errors.push('Phone number is required');
    } else if (!isValidPhone(formData.phone)) {
        errors.push('Please enter a valid 10-digit phone number');
    }

    if (!formData.address || formData.address.trim() === '') {
        errors.push('Address is required');
    }

    if (!formData.city || formData.city.trim() === '') {
        errors.push('City is required');
    }

    if (!formData.state || formData.state.trim() === '') {
        errors.push('State is required');
    }

    if (!formData.pincode || formData.pincode.trim() === '') {
        errors.push('Pin Code is required');
    } else if (!isValidPincode(formData.pincode)) {
        errors.push('Please enter a valid 6-digit pin code');
    }

    if (!formData.paymentMethod || formData.paymentMethod === '') {
        errors.push('Payment method is required');
    }

    return errors;
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Phone validation (10 digits)
function isValidPhone(phone) {
    const phoneRegex = /^\d{10}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

// Pincode validation (6 digits)
function isValidPincode(pincode) {
    const pincodeRegex = /^\d{6}$/;
    return pincodeRegex.test(pincode);
}

// Create order
function createOrder(formData) {
    const cart = getCart();
    const total = calculateCartTotal();
    const session = getSession();

    // Get next order ID
    let nextOrderId = parseInt(localStorage.getItem('nextOrderId') || '1');

    const order = {
        orderId: nextOrderId,
        username: session ? session.username : 'guest',
        customerName: formData.name,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        city: formData.city,
        state: formData.state,
        pincode: formData.pincode,
        paymentMethod: formData.paymentMethod,
        items: cart,
        totalAmount: total,
        status: 'Received',
        orderDate: new Date().toISOString()
    };

    // Save order to localStorage
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));

    // Increment order ID
    localStorage.setItem('nextOrderId', (nextOrderId + 1).toString());

    // Store current order for success page
    sessionStorage.setItem('currentOrder', JSON.stringify(order));

    return order;
}

// Get current order
function getCurrentOrder() {
    const orderData = sessionStorage.getItem('currentOrder');
    return orderData ? JSON.parse(orderData) : null;
}
