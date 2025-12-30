# KeyTurn Car Rental Management System

A comprehensive car rental management application built with React, Vite, and Tailwind CSS. Features user authentication, role-based access control, fleet management, reservations, and more.

## 🔐 Authentication & Role-Based Access Control

This application implements a complete authentication system with role-based access control (RBAC) supporting three user roles: **Admin**, **Agent**, and **Customer**.

### Features Implemented

#### 1. **User Authentication**
- ✅ User registration with email and password
- ✅ User login with email and password validation
- ✅ Session management using localStorage
- ✅ Automatic redirect for authenticated users
- ✅ Logout functionality
- ✅ Password confirmation on registration
- ✅ Error handling and user feedback

#### 2. **Role-Based Access Control**
- ✅ Three user roles: **Admin**, **Agent**, **Customer**
- ✅ Protected routes requiring authentication
- ✅ Admin-only routes and pages
- ✅ Role hierarchy enforcement
- ✅ Dynamic UI based on user role

#### 3. **User Management (Admin Only)**
- ✅ View all registered users
- ✅ Assign and change user roles
- ✅ Search users by name, email, or role
- ✅ Visual role indicators with icons
- ✅ Inline role editing

## 📁 Project Structure

```
keyTurn-Rental/
├── package.json
├── vite.config.js
├── index.html
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx                    # App entry point with AuthProvider
    ├── App.jsx                     # Routes configuration
    ├── index.css
    ├── auth/                       # Authentication module
    │   ├── AuthContext.jsx         # Authentication context & logic
    │   ├── ProtectedRoute.jsx     # Route protection component
    │   └── roles.js               # Role definitions & utilities
    ├── api/                        # Database layer
    │   ├── db.js                  # LocalStorage database
    │   └── seed.js                # Initial data seeding
    ├── layouts/
    │   └── AppShell.jsx           # Main app layout
    ├── pages/
    │   ├── auth/                   # Authentication pages
    │   │   ├── Login.jsx          # Login page
    │   │   └── Register.jsx     # Registration page
    │   ├── Dashboard.jsx
    │   ├── Fleet.jsx
    │   ├── Reservations.jsx
    │   ├── Customers.jsx
    │   ├── Agents.jsx
    │   ├── Users.jsx               # User management (Admin only)
    │   ├── RatePlans.jsx
    │   ├── DamageReports.jsx
    │   ├── Invoices.jsx
    │   ├── Analytics.jsx
    │   └── Settings.jsx
    ├── ui/
    │   ├── TopHeader.jsx           # Header with user info & logout
    │   ├── Sidebar.jsx            # Navigation sidebar
    │   ├── FleetFilters.jsx
    │   ├── VehicleCard.jsx
    │   ├── StatusBadge.jsx
    │   ├── AddVehicleModal.jsx
    │   ├── PageScaffold.jsx
    │   ├── TableShell.jsx
    │   ├── SearchBar.jsx
    │   └── Pill.jsx
    ├── redux/
    │   ├── store.js
    │   └── slices/
    │       ├── fleetSlice.js
    │       ├── reservationsSlice.js
    │       ├── ratePlansSlice.js
    │       ├── damageReportsSlice.js
    │       ├── customersSlice.js
    │       ├── agentsSlice.js
    │       └── invoicesSlice.js
    └── utils/
        ├── format.js
        └── uid.js
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd keyTurn-Rental
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 👤 Default Test Accounts

The application automatically seeds the following test accounts on first load:

| Role | Email | Password |
|------|-------|----------|
| **Admin** | `admin@keyturn.dev` | `1234` |
| **Agent** | `agent@keyturn.dev` | `1234` |
| **Customer** | `customer@keyturn.dev` | `1234` |

## 🔑 Authentication Flow

### Registration

1. Navigate to `/auth/register`
2. Fill in the registration form:
   - Full Name
   - Email address
   - Password (minimum 4 characters)
   - Confirm Password
   - Account Type (Customer or Agent)
3. Click "Create Account"
4. You'll be automatically logged in and redirected to the dashboard

**Note:** Admin role can only be assigned by existing administrators through the User Management page.

### Login

1. Navigate to `/auth/login`
2. Enter your email and password
3. Click "Sign In"
4. You'll be redirected to the dashboard (or the page you were trying to access)

### Logout

Click the logout icon (🚪) in the top-right corner of the header.

## 🛡️ Role-Based Access Control

### Role Hierarchy

```
Admin (Level 3)
  └── Agent (Level 2)
      └── Customer (Level 1)
```

### Role Permissions

#### **Admin**
- Full access to all features
- User Management page (`/users`)
- Can assign any role to users
- Can view and manage all data

#### **Agent**
- Access to most features
- Cannot access User Management
- Can manage customers, reservations, and fleet

#### **Customer**
- Limited access
- Can view their own reservations and invoices
- Cannot access administrative features

### Protected Routes

All routes except `/auth/login` and `/auth/register` are protected and require authentication.

The `/users` route is additionally protected and only accessible to Admins.

## 📝 Implementation Details

### Authentication Context (`src/auth/AuthContext.jsx`)

The `AuthContext` provides:
- `user`: Current user object with id, name, email, and role
- `token`: Authentication token
- `isAuthed`: Boolean indicating authentication status
- `login(email, password)`: Login function
- `register(name, email, password, role)`: Registration function
- `logout()`: Logout function

### Protected Route Component (`src/auth/ProtectedRoute.jsx`)

The `ProtectedRoute` component:
- Checks if user is authenticated
- Redirects to login if not authenticated
- Supports `allowedRoles` prop for role-specific routes
- Supports `minRole` prop for hierarchical access control

**Usage:**
```jsx
// Protect route for any authenticated user
<Route element={<ProtectedRoute />}>
  <Route path="/dashboard" element={<Dashboard />} />
</Route>

// Protect route for Admin only
<Route element={<ProtectedRoute allowedRoles={[ROLES.ADMIN]} />}>
  <Route path="/users" element={<Users />} />
</Route>

// Protect route for Agent or Admin
<Route element={<ProtectedRoute minRole={ROLES.AGENT} />}>
  <Route path="/agents" element={<Agents />} />
</Route>
```

### Database Layer (`src/api/db.js`)

The application uses localStorage as a database for demo purposes. The `db` object provides:

- `users.list()`: Get all users
- `users.findByEmail(email)`: Find user by email
- `users.create({name, email, password, role})`: Create new user
- `users.updateRole(id, role)`: Update user role

### User Management Page (`src/pages/Users.jsx`)

Admin-only page for managing users:
- View all registered users
- Search by name, email, or role
- Edit user roles inline
- Visual role indicators
- Prevents self-role modification

## 🎨 UI Components

### Login Page (`src/pages/auth/Login.jsx`)
- Clean, modern design
- Email and password inputs
- Error message display
- Loading states
- Link to registration page

### Register Page (`src/pages/auth/Register.jsx`)
- Full name, email, password fields
- Password confirmation
- Account type selection (Customer/Agent)
- Form validation
- Error handling

### Top Header (`src/ui/TopHeader.jsx`)
- Displays current user name and role
- Logout button
- Notification bell (placeholder)

### Sidebar (`src/ui/Sidebar.jsx`)
- Dynamic navigation based on user role
- "User Management" link only visible to Admins
- Active route highlighting

## 🔒 Security Considerations

### Current Implementation (Demo)
- Passwords stored in plain text in localStorage
- Simple token generation
- No password hashing
- No API calls (all client-side)

### Production Recommendations
- ✅ Use password hashing (bcrypt, Argon2, etc.)
- ✅ Implement JWT tokens with expiration
- ✅ Add HTTPS
- ✅ Implement rate limiting
- ✅ Add CSRF protection
- ✅ Use secure HTTP-only cookies for tokens
- ✅ Implement password strength requirements
- ✅ Add email verification
- ✅ Implement password reset functionality
- ✅ Add two-factor authentication (2FA)
- ✅ Use a proper backend API with database
- ✅ Implement proper session management

## 🧪 Testing the Authentication

1. **Test Login:**
   - Use `admin@keyturn.dev` / `1234`
   - Should redirect to dashboard
   - Header should show "John Admin" and "Admin"

2. **Test Registration:**
   - Navigate to `/auth/register`
   - Create a new account
   - Should auto-login and redirect

3. **Test Role-Based Access:**
   - Login as Customer
   - Try to access `/users` - should be redirected
   - Login as Admin
   - Should see "User Management" in sidebar
   - Can access `/users` page

4. **Test Logout:**
   - Click logout icon
   - Should redirect to login page
   - Cannot access protected routes

5. **Test User Management (Admin):**
   - Login as Admin
   - Go to `/users`
   - Search for users
   - Change a user's role
   - Verify role change persists

## 📚 Key Files Modified/Created

### Created Files
- `src/auth/AuthContext.jsx` - Authentication context
- `src/auth/ProtectedRoute.jsx` - Route protection
- `src/auth/roles.js` - Role definitions
- `src/pages/auth/Login.jsx` - Login page
- `src/pages/auth/Register.jsx` - Registration page
- `src/pages/Users.jsx` - User management page

### Modified Files
- `src/main.jsx` - Added AuthProvider wrapper
- `src/App.jsx` - Added auth routes and protection
- `src/ui/TopHeader.jsx` - Added user info and logout
- `src/ui/Sidebar.jsx` - Added role-based navigation
- `src/api/db.js` - Already had user management methods

## 🐛 Troubleshooting

### Issue: Cannot login with default accounts
**Solution:** Clear localStorage and refresh the page. The seed function will recreate default accounts.

### Issue: Redirect loop on login
**Solution:** Check that `AuthProvider` is properly wrapping the app in `main.jsx`.

### Issue: User Management page not visible
**Solution:** Ensure you're logged in as an Admin. Check the user role in the header.

### Issue: Cannot access protected routes
**Solution:** Make sure you're logged in. Check browser console for errors.

## 📖 Additional Resources

- [React Router Documentation](https://reactrouter.com/)
- [React Context API](https://react.dev/reference/react/useContext)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 📄 License

This project is part of a car rental management system demonstration.

## 👨‍💻 Development Notes

- The authentication system uses localStorage for persistence
- All data is stored client-side (localStorage)
- The database is automatically seeded on first load
- Session persists across page refreshes
- Logout clears the session from localStorage

---

**Built with ❤️ for KeyTurn Car Rental Management**
