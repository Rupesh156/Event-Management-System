# Event Management System - User Panel

## Project Overview
This is a campus placement assignment for an Event Management System focusing on the **User Panel Only**. The system allows users to browse vendors (Catering, Florist, Decoration, Lighting), add products to cart, checkout, and track order status.

## Technology Stack
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Data Persistence**: localStorage (user data, cart, orders)
- **Session Management**: sessionStorage (login session)
- **No Backend**: Pure frontend implementation

## Folder Structure
```
/user-panel
│
├── login.html              # User login page
├── signup.html             # User signup page
├── dashboard.html          # Welcome user main page
├── vendor.html             # Vendor category + product listing
├── cart.html               # Shopping cart page
├── checkout.html           # Checkout page
├── success.html            # Order success page
├── order-status.html       # User order status view
├── update-status.html      # Order status update page
│
├── css/
│   └── style.css           # Common UI styling
│
├── js/
│   ├── auth.js             # Login, signup, logout
│   ├── session.js          # Session handling
│   ├── vendors.js          # Vendor dropdown + products
│   ├── cart.js             # Cart logic, quantity, totals
│   ├── checkout.js         # Form validation + order creation
│   ├── order.js            # Order status logic
│   └── data.js             # Dummy data initialization
│
└── README.md               # This file
```

## Features

### 1. User Authentication
- **Login**: User ID + Password validation
- **Signup**: Name, Email, Password registration
- **Logout**: Clear session and redirect to login

### 2. Dashboard
- Welcome message with user name
- Vendor category dropdown (Catering, Florist, Decoration, Lighting)
- Navigation buttons: Vendor, Cart, Guest List (UI only), Order Status
- Logout button

### 3. Vendor & Products
- Display products based on selected vendor category
- Product details: Image, Name, Price
- "Request Item" button to add to cart
- Prevents duplicate cart entries

### 4. Shopping Cart
- View all cart items
- Columns: Image, Product Name, Price, Quantity, Total Price, Action
- Quantity dropdown (1-10) with dynamic total calculation
- Remove individual items
- Delete All button
- Grand Total display
- Proceed to Checkout button

### 5. Checkout
- Mandatory fields: Name, Email, Phone, Address, City, State, Pin Code
- Payment Method dropdown (Cash / UPI)
- Form validation
- Order creation with status "Received"

### 6. Order Success
- Thank you message
- Display total amount, user details, payment method
- Continue Shopping button (redirects to dashboard)

### 7. Order Status
- View current order details
- Display: Name, Email, Address, Status
- Status values: Received, Ready for Shipping, Out for Delivery

### 8. Order Status Update
- Radio buttons for status selection
- Update button to save new status
- Reflects changes in order-status.html

## Data Storage

### localStorage
- **users**: Array of registered users
- **cart**: Array of cart items
- **orders**: Array of user orders
- **products**: Dummy product data

### sessionStorage
- **currentUser**: Currently logged-in user object

## How to Run
1. Open `login.html` in a web browser
2. Use default credentials or signup:
   - **User ID**: user1
   - **Password**: pass123
3. Navigate through the system using the UI buttons

## Default Test Data
- **Users**: Pre-loaded with sample users
- **Products**: 4 vendor categories with 3-4 products each
- **Vendors**: Catering, Florist, Decoration, Lighting

## Academic Project Notes
- This is a simple, clean, functional implementation
- No external frameworks or libraries
- Pure vanilla JavaScript for all logic
- localStorage simulates database functionality
- Session management via sessionStorage

## Browser Compatibility
- Chrome (Recommended)
- Firefox
- Edge
- Safari

## Author
Campus Placement Assignment - Frontend Development
