# Event Management System - Vendor Panel

## 📋 Project Overview
This is a **Campus Placement Assignment** for building a Vendor Panel for an Event Management System using **ONLY HTML, CSS, and Vanilla JavaScript**.

## 🎯 Key Features
- ✅ Vendor Login & Authentication
- ✅ Vendor Dashboard
- ✅ Product Management (Add, Update, Delete)
- ✅ View Vendor Categories & Products
- ✅ Requested Items Display
- ✅ Order Status Management
- ✅ Session Management
- ✅ Data Persistence using localStorage

## 📁 Folder Structure
```
/vendor-panel
│
├── vendor-login.html        (Vendor login page)
├── vendor-dashboard.html   (Welcome Vendor page)
├── vendor-list.html        (Vendor listing / category page)
├── vendor-products.html    (Vendor product list)
├── add-product.html        (Add new product page)
├── request-item.html       (Requested items page)
├── product-status.html     (Product / order status page)
│
├── css/
│   └── style.css           (Common vendor UI styling)
│
├── js/
│   ├── auth.js             (Vendor login & logout)
│   ├── session.js          (Session handling)
│   ├── products.js         (Add, update, delete products)
│   ├── requests.js         (User requested items)
│   ├── status.js           (Product / order status)
│   └── data.js             (Dummy vendor & product data)
│
└── README.md               (This file)
```

## 🚀 How to Run
1. Open `vendor-login.html` in your web browser
2. Use the following credentials to login:
   - **Username:** Vendor
   - **Password:** Vendor
3. Navigate through the vendor panel features

## 🔐 Default Credentials
| Username | Password |
|----------|----------|
| Vendor   | Vendor   |
| vendor2  | vendor2  |
| vendor3  | vendor3  |
| vendor4  | vendor4  |

## 📄 Page Descriptions

### 1. Vendor Login (`vendor-login.html`)
- Login form with User ID and Password
- Session creation on successful login
- Redirects to dashboard after login

### 2. Vendor Dashboard (`vendor-dashboard.html`)
- Welcome message with vendor name
- Navigation buttons:
  - Your Item
  - Add New Item
  - Transaction
  - Logout

### 3. Vendor List (`vendor-list.html`)
- Displays all vendors in a category (Florist)
- Shows vendor cards with contact details
- "Shop Item" button to view vendor products

### 4. Vendor Products (`vendor-products.html`)
- Displays all products for a selected vendor
- Product cards showing:
  - Product name
  - Product price
  - Add to Cart button (UI only)

### 5. Add Product (`add-product.html`)
- Form to add new products:
  - Product Name
  - Product Price
  - Product Image
- Product list table with:
  - Update functionality
  - Delete functionality

### 6. Request Item (`request-item.html`)
- Displays user requested items
- Shows 4 item cards (Item 1, Item 2, Item 3, Item 4)
- Read-only display

### 7. Product Status (`product-status.html`)
- Order management table with columns:
  - Name
  - Email
  - Address
  - Status (dropdown)
  - Update button
  - Delete button
- Status options:
  - Received
  - Ready for Shipping
  - Out for Delivery

## 💾 Data Storage

### localStorage
- `vendors` - Vendor information
- `vendorProducts` - Product catalog
- `requestedItems` - User requested items
- `vendorOrders` - Order records

### sessionStorage
- `currentVendor` - Currently logged-in vendor
- `selectedVendorId` - Selected vendor for viewing products

## 🎨 UI Design
- Clean and simple interface
- Matches provided reference images
- Responsive layout
- Color scheme:
  - Primary: `#4a7ba7` (Blue)
  - Background: `#c0c0c0` (Gray)
  - Accent: White buttons

## 🔧 Technologies Used
- **HTML5** - Structure
- **CSS3** - Styling
- **Vanilla JavaScript** - Functionality
- **localStorage** - Data persistence
- **sessionStorage** - Session management

## 📝 Important Notes
- **NO frameworks** used (React, Angular, Vue, etc.)
- **NO backend** required
- **NO database** required
- All data is stored in browser's localStorage
- Session management using sessionStorage
- Simple and exam-oriented implementation

## 🔒 Session Management
- All pages (except login) check for active session
- If no session found, user is redirected to login page
- Logout clears session and redirects to login

## ✨ Key Functions

### Authentication (`auth.js`)
- `login()` - Validates credentials and creates session
- `logout()` - Clears session and redirects
- `clearForm()` - Resets login form

### Session (`session.js`)
- `checkVendorSession()` - Validates active session
- `createVendorSession()` - Creates new session
- `clearVendorSession()` - Removes session
- `getCurrentVendor()` - Gets logged-in vendor

### Products (`products.js`)
- `addProduct()` - Adds new product
- `updateProduct()` - Updates existing product
- `deleteProduct()` - Removes product
- `loadVendorProductsTable()` - Displays products in table

### Status (`status.js`)
- `loadOrdersTable()` - Displays orders
- `saveOrderStatus()` - Updates order status
- `deleteOrder()` - Removes order

### Requests (`requests.js`)
- `loadRequestedItems()` - Displays requested items

### Data (`data.js`)
- `initializeVendorData()` - Initializes dummy data
- `getVendors()` - Retrieves all vendors
- `getProductsByVendor()` - Gets vendor-specific products
- `getOrdersByVendor()` - Gets vendor-specific orders

## 🎓 Exam-Friendly Features
- Well-commented code
- Simple and clean structure
- Easy to understand logic
- No complex dependencies
- Self-contained application

## 📱 Browser Compatibility
- Chrome (Recommended)
- Firefox
- Edge
- Safari

## 🐛 Known Limitations
- Data is stored in browser (cleared when cache is cleared)
- No real backend validation
- No image upload functionality (uses text placeholders)
- Single vendor session at a time

## 👨‍💻 Developer Notes
This project demonstrates:
- DOM manipulation
- Event handling
- Form validation
- CRUD operations
- Session management
- Data persistence
- Responsive design

---

**Created for Campus Placement Assignment**  
**Event Management System - Vendor Panel**  
**Technology Stack: HTML, CSS, Vanilla JavaScript**
