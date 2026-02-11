# Event Management System

## Project Overview
A role-based Event Management System built using only HTML, CSS, and Vanilla JavaScript. No frameworks or backend is used. Data is simulated using `localStorage` and sessions are managed via `sessionStorage`.

## How to Run
1. Open `index.html` in any modern web browser (Chrome, Firefox, Edge).
2. Click "Go to Login" to navigate to the login page.
3. Use the test credentials below to log in.

## Test Credentials

| Role   | Username | Password   |
|--------|----------|------------|
| Admin  | admin    | admin123   |
| Vendor | vendor1  | vendor123  |
| Vendor | vendor2  | vendor123  |
| User   | user1    | user123    |
| User   | user2    | user123    |

## Roles & Access

- **Admin**: Can access the Maintenance Menu (Add/Update Memberships, User Management, Vendor Management).
- **Vendor**: Can access Vendor Dashboard (Your Items, Add New Item, Transactions).
- **User**: Can browse Vendor items, manage Cart, Guest List, and check Order Status. Cannot access Maintenance.

## Application Flow (matches flowchart)

```
START -> INDEX -> LOGIN
  |-> Admin  -> Maintenance Menu -> Membership Management
  |-> Vendor -> Main Page -> Your Items | Add New Item | Transactions
  |-> User   -> Vendor | Cart | Guest List | Order Status
```

## Folder Structure

```
/event-management-system
├── index.html              - Landing page (Start)
├── login.html              - Login with role selection
├── admin.html              - Admin dashboard (Maintenance Menu)
├── vendor.html             - Vendor dashboard
├── user.html               - User dashboard
├── membership.html         - Add/Update Membership (Admin only)
├── css/
│   └── style.css           - Common styling
├── js/
│   ├── data.js             - Seeds dummy data into localStorage
│   ├── session.js          - Session helpers (get/set/clear)
│   ├── auth.js             - Login validation and redirection
│   ├── access-control.js   - Role-based page protection
│   ├── membership.js       - Add/Update membership logic
│   ├── vendor.js           - Vendor features
│   └── user.js             - User features
└── README.md               - This file
```

## Key Features
- Password field is hidden (type="password")
- Radio buttons for single-select options
- Checkboxes for yes/no values
- Form validation on all required fields
- Session persists across pages using sessionStorage
- Logout clears session and redirects to login
- Unauthorized access is blocked via JavaScript
- Membership default duration: 6 months
- Update membership auto-populates fields from Membership Number

## Technologies Used
- HTML5
- CSS3
- Vanilla JavaScript (ES5 compatible)
- localStorage (data persistence)
- sessionStorage (login sessions)
