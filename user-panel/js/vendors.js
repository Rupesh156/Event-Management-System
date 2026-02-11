/**
 * vendors.js - Vendor and Product Management
 * Handles product display and cart operations
 */

// Get all products from localStorage
function getAllProducts() {
  const productsData = localStorage.getItem('vendorItems');
  return productsData ? JSON.parse(productsData) : [];
}

// Get products by category
function getProductsByCategory(category) {
  const allProducts = getAllProducts();
  return allProducts.filter(function(product) {
    return product.category.toLowerCase() === category.toLowerCase();
  });
}

// Get cart from localStorage
function getCart() {
  const cartData = localStorage.getItem('userCart');
  return cartData ? JSON.parse(cartData) : [];
}

// Save cart to localStorage
function saveCart(cart) {
  localStorage.setItem('userCart', JSON.stringify(cart));
}

// Check if product is already in cart
function isInCart(productId) {
  const cart = getCart();
  return cart.some(function(item) {
    return item.id === productId;
  });
}

// Add product to cart
function addToCart(product) {
  // Check if already in cart
  if (isInCart(product.id)) {
    alert('This item is already in your cart!');
    return false;
  }

  const cart = getCart();
  const cartItem = {
    id: product.id,
    name: product.name,
    price: product.price,
    category: product.category,
    image: product.image,
    quantity: 1
  };
  
  cart.push(cartItem);
  saveCart(cart);
  alert('Item added to cart successfully!');
  return true;
}

// Remove product from cart
function removeFromCart(productId) {
  let cart = getCart();
  cart = cart.filter(function(item) {
    return item.id !== productId;
  });
  saveCart(cart);
}

// Update cart item quantity
function updateCartQuantity(productId, quantity) {
  const cart = getCart();
  const item = cart.find(function(item) {
    return item.id === productId;
  });
  
  if (item) {
    item.quantity = parseInt(quantity);
    saveCart(cart);
  }
}

// Clear entire cart
function clearCart() {
  localStorage.setItem('userCart', JSON.stringify([]));
}

// Calculate cart total
function calculateCartTotal() {
  const cart = getCart();
  let total = 0;
  
  cart.forEach(function(item) {
    total += item.price * item.quantity;
  });
  
  return total;
}

// Get cart item count
function getCartItemCount() {
  const cart = getCart();
  return cart.length;
}
