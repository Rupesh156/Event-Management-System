# Event Management System

## Project Overview

A role-based **Event Management System** built using only **HTML, CSS, and Vanilla JavaScript**. No frameworks or backend is used. Data is simulated using `localStorage` and sessions are managed via `sessionStorage`.

The application is organized into **three independent panel modules** — Admin, Vendor, and User — each with its own authentication, dashboard, and feature set.

---

## How to Run

1. Clone or download this repository.
2. Open the login page for the desired panel in any modern web browser (Chrome, Firefox, Edge):
   - **Admin** → `admin-panel/admin-login.html`
   - **Vendor** → `vendor-panel/vendor-login.html`
   - **User** → `user-panel/login.html`
3. Use the test credentials below to log in.

---

## Test Credentials

### Admin Panel

| User ID | Password  |
|---------|-----------|
| admin   | admin123  |

### Vendor Panel

| Username | Password |
|----------|----------|
| Vendor   | Vendor   |
| vendor2  | vendor2  |
| vendor3  | vendor3  |
| vendor4  | vendor4  |

### User Panel

| User ID | Password |
|---------|----------|
| user1   | pass123  |

> **Note**: New users can also be registered via the Signup pages in each panel.

---

## Roles & Features

### 🔧 Admin Panel (`/admin-panel`)
- **Authentication** — Login & Signup with session validation
- **Dashboard** — Welcome page with navigation to management modules
- **User Management** — Add and update users with membership control
- **Vendor Management** — Add and update vendors with membership control
- **Membership Management** — Add, update, and search memberships by number (durations: 6 months, 1 year, 2 years)

### 🏪 Vendor Panel (`/vendor-panel`)
- **Authentication** — Login with session management
- **Dashboard** — Welcome page with navigation (Your Items, Add New Item, Transactions, Logout)
- **Product Management** — Full CRUD (Add, Update, Delete products)
- **Vendor Listing** — Browse vendor categories and view vendor cards
- **Requested Items** — View items requested by users
- **Order Status Management** — Update order statuses (Received → Ready for Shipping → Out for Delivery)

### 👤 User Panel (`/user-panel`)
- **Authentication** — Login, Signup, and Logout
- **Dashboard** — Welcome page with vendor category dropdown (Catering, Florist, Decoration, Lighting)
- **Browse Vendors & Products** — View products by vendor category, request items
- **Shopping Cart** — Add/remove items, adjust quantity (1–10), dynamic total calculation, Delete All
- **Checkout** — Full form validation (Name, Email, Phone, Address, City, State, Pin Code, Payment Method)
- **Order Success** — Confirmation page with order summary
- **Order Status** — View and update order status with radio button selection

---

## Application Flow

```
ADMIN PANEL:
  Admin Login → Dashboard → User Management / Vendor Management / Membership Management

VENDOR PANEL:
  Vendor Login → Dashboard → Your Items / Add New Item / Requested Items / Order Status

USER PANEL:
  User Login / Signup → Dashboard → Browse Vendors → Cart → Checkout → Order Success → Order Status
```

---

## Folder Structure

```
/event-management-system
│
├── index.html                      # Landing page (legacy)
├── login.html                      # Legacy login page
├── admin.html                      # Legacy admin dashboard
├── vendor.html                     # Legacy vendor dashboard
├── user.html                       # Legacy user dashboard
├── membership.html                 # Legacy membership page
│
├── css/
│   └── style.css                   # Legacy common styling
│
├── js/
│   ├── data.js                     # Legacy seed data for localStorage
│   ├── session.js                  # Legacy session helpers
│   ├── auth.js                     # Legacy login validation
│   ├── access-control.js           # Legacy role-based page protection
│   ├── membership.js               # Legacy membership logic
│   ├── vendor.js                   # Legacy vendor features
│   └── user.js                     # Legacy user features
│
├── admin-panel/                    # ★ Admin Module
│   ├── admin-login.html            # Admin login page
│   ├── admin-signup.html           # Admin/Vendor signup
│   ├── admin-dashboard.html        # Admin dashboard
│   ├── maintain-user.html          # User management (Add/Update)
│   ├── maintain-vendor.html        # Vendor management (Add/Update)
│   ├── membership.html             # Membership management
│   ├── css/
│   │   └── style.css               # Admin panel styling
│   ├── js/
│   │   ├── auth.js                 # Login, signup, logout logic
│   │   ├── session.js              # Session handling
│   │   ├── users.js                # User CRUD functions
│   │   ├── vendors.js              # Vendor CRUD functions
│   │   ├── membership.js           # Membership add/update logic
│   │   └── data.js                 # Seed admin/user/vendor data
│   └── README.md
│
├── vendor-panel/                   # ★ Vendor Module
│   ├── vendor-login.html           # Vendor login page
│   ├── vendor-dashboard.html       # Vendor dashboard
│   ├── vendor-list.html            # Vendor category listing
│   ├── vendor-products.html        # Product listing per vendor
│   ├── add-product.html            # Add new product form
│   ├── request-item.html           # View requested items
│   ├── product-status.html         # Order status management
│   ├── css/
│   │   └── style.css               # Vendor panel styling
│   ├── js/
│   │   ├── auth.js                 # Login & logout
│   │   ├── session.js              # Session handling
│   │   ├── products.js             # Product CRUD
│   │   ├── requests.js             # Requested items display
│   │   ├── status.js               # Order status logic
│   │   └── data.js                 # Seed vendor & product data
│   └── README.md
│
├── user-panel/                     # ★ User Module
│   ├── login.html                  # User login page
│   ├── signup.html                 # User signup page
│   ├── dashboard.html              # User dashboard
│   ├── vendor.html                 # Browse vendors & products
│   ├── cart.html                   # Shopping cart
│   ├── checkout.html               # Checkout form
│   ├── success.html                # Order success page
│   ├── order-status.html           # View order status
│   ├── update-status.html          # Update order status
│   ├── css/
│   │   └── style.css               # User panel styling
│   ├── js/
│   │   ├── auth.js                 # Login, signup, logout
│   │   ├── session.js              # Session handling
│   │   ├── vendors.js              # Vendor/product display
│   │   ├── cart.js                 # Cart logic & totals
│   │   ├── checkout.js             # Form validation & order creation
│   │   ├── order.js                # Order status logic
│   │   └── data.js                 # Seed user & product data
│   └── README.md
│
└── README.md                       # This file
```

---

## Data Storage

### localStorage
| Key              | Description                              |
|------------------|------------------------------------------|
| `admins`         | Array of admin accounts                  |
| `users`          | Array of registered users                |
| `vendors`        | Array of vendor accounts                 |
| `memberships`    | User and vendor memberships              |
| `vendorProducts` | Product catalog per vendor               |
| `cart`           | Shopping cart items                      |
| `orders`         | User orders with status tracking         |
| `requestedItems` | Items requested by users for vendors     |
| `vendorOrders`   | Orders managed by vendors                |
| `products`       | Dummy product data for user panel        |

### sessionStorage
| Key               | Description                        |
|-------------------|------------------------------------|
| `currentAdmin`    | Currently logged-in admin object   |
| `currentVendor`   | Currently logged-in vendor object  |
| `currentUser`     | Currently logged-in user object    |
| `selectedVendorId`| Selected vendor for product view   |

---

## Key Features
- 🔐 Role-based authentication with session persistence
- 📝 Full CRUD operations across all panels
- 🛒 Shopping cart with quantity management and dynamic totals
- 📦 Order lifecycle tracking (Received → Ready for Shipping → Out for Delivery)
- 🎫 Membership management with duration options
- ✅ Form validation on all required fields
- 🔒 Unauthorized access blocked — auto-redirect to login
- 🚪 Logout clears session and redirects to login
- 📱 Responsive layout across devices

---

## Technologies Used
- **HTML5** — Structure & semantics
- **CSS3** — Styling & responsive design
- **Vanilla JavaScript (ES5)** — Application logic & DOM manipulation
- **localStorage** — Persistent data storage
- **sessionStorage** — Login session management

---

## Browser Compatibility
- ✅ Chrome (Recommended)
- ✅ Firefox
- ✅ Edge
- ✅ Safari

---

## Author
Campus Placement Assignment — Event Management System
