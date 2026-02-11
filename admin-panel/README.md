# Event Management System - Admin Panel

## Project Overview
This is a **Campus Placement Assignment** for an Event Management System Admin Panel built using **HTML, CSS, and Vanilla JavaScript only**.

## Technology Stack
- **HTML5** - Structure
- **CSS3** - Styling
- **Vanilla JavaScript** - Logic and Interactivity
- **localStorage** - Data Persistence
- **sessionStorage** - Session Management

## Features Implemented

### 1. Admin Authentication
- **Admin Login** (`admin-login.html`)
  - User ID and Password validation
  - Session creation on successful login
  - Redirect to dashboard

- **Admin Signup** (`admin-signup.html`)
  - Registration for new admins/vendors
  - Category selection (Catering, Florist, Decoration, Lighting)
  - Data stored in localStorage

### 2. Admin Dashboard
- **Welcome Admin** (`admin-dashboard.html`)
  - Session validation
  - Navigation to User/Vendor management
  - Logout functionality

### 3. User Management
- **Maintain User** (`maintain-user.html`)
  - Add new users
  - Update existing users
  - Membership management (Add/Update)

### 4. Vendor Management
- **Maintain Vendor** (`maintain-vendor.html`)
  - Add new vendors
  - Update existing vendors
  - Membership management (Add/Update)

### 5. Membership Management
- **Membership** (`membership.html`)
  - Add membership with duration selection (6 months, 1 year, 2 years)
  - Update membership (extend or cancel)
  - Membership number-based search

## Folder Structure
```
/admin-panel
│
├── admin-login.html        # Admin login page
├── admin-signup.html       # Admin signup page
├── admin-dashboard.html    # Welcome Admin page
├── maintain-user.html      # User management page
├── maintain-vendor.html    # Vendor management page
├── membership.html         # Add/Update membership
│
├── css/
│   └── style.css          # Common admin styling
│
├── js/
│   ├── auth.js            # Admin login, signup, logout
│   ├── session.js         # Session handling
│   ├── users.js           # Add/Update users
│   ├── vendors.js         # Add/Update vendors
│   ├── membership.js      # Membership add/update logic
│   └── data.js            # Dummy admin, user, vendor data
│
└── README.md              # This file
```

## How to Run
1. Open `admin-login.html` in a web browser
2. Use default credentials:
   - **User ID**: admin
   - **Password**: admin123
3. Navigate through the admin panel

## Data Storage
- **localStorage**: Stores admin, user, vendor, and membership data
- **sessionStorage**: Manages admin login sessions

## Access Control
- Only authenticated admins can access dashboard and management pages
- Automatic redirect to login if session is not found

## Exam-Friendly Features
- Simple, clean code structure
- Well-commented JavaScript
- No external dependencies
- Easy to understand and modify
- Matches provided UI reference images

## Author
Campus Placement Assignment - Event Management System
