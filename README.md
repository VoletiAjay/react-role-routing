# React Role Based Routing Project

A Vite + React project that demonstrates:

- Login page for Admin and User
- `useState` in login/settings/auth flow
- Programmatic routing using `useNavigate`
- Browser routing using `BrowserRouter`
- Protected routes by role
- Nested routing for Admin and User sections
- Dynamic routing using URL params like `/admin/users/:userId`
- Lazy loading using `React.lazy` and `Suspense`
- LocalStorage based demo authentication

## Demo Login

### Admin

```txt
Email: admin@example.com
Password: admin123
```

Redirects to:

```txt
/admin/dashboard
```

### User

```txt
Email: user@example.com
Password: user123
```

Redirects to:

```txt
/user/home
```

## Run Project

```bash
npm install
npm run dev
```

Then open the local URL shown by Vite, usually:

```txt
http://localhost:5173
```

## Main Files

```txt
src/App.jsx                         Routes, lazy loading, nested routes
src/context/AuthContext.jsx          Auth state using useState + localStorage
src/routes/ProtectedRoute.jsx        Role based route protection
src/pages/auth/Login.jsx             Admin/User login + programmatic routing
src/layouts/AdminLayout.jsx          Admin nested layout
src/layouts/UserLayout.jsx           User nested layout
```
