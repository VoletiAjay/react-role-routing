import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Loader from './components/Loader.jsx';
import ProtectedRoute from './routes/ProtectedRoute.jsx';

const MainLayout = lazy(() => import('./layouts/MainLayout.jsx'));
const AdminLayout = lazy(() => import('./layouts/AdminLayout.jsx'));
const UserLayout = lazy(() => import('./layouts/UserLayout.jsx'));
const Login = lazy(() => import('./pages/auth/Login.jsx'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard.jsx'));
const AdminUsers = lazy(() => import('./pages/admin/AdminUsers.jsx'));
const AdminUserDetails = lazy(() => import('./pages/admin/AdminUserDetails.jsx'));
const AdminSettings = lazy(() => import('./pages/admin/AdminSettings.jsx'));
const UserHome = lazy(() => import('./pages/user/UserHome.jsx'));
const UserProfile = lazy(() => import('./pages/user/UserProfile.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));

export default function App() {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Navigate to="/login" replace />} />
          <Route path="login" element={<Login />} />

          <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
            <Route path="admin" element={<AdminLayout />}>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="users" element={<AdminUsers />} />
              <Route path="users/:userId" element={<AdminUserDetails />} />
              <Route path="settings" element={<AdminSettings />} />
            </Route>
          </Route>

          <Route element={<ProtectedRoute allowedRoles={['user']} />}>
            <Route path="user" element={<UserLayout />}>
              <Route index element={<Navigate to="home" replace />} />
              <Route path="home" element={<UserHome />} />
              <Route path="profile/:userId" element={<UserProfile />} />
            </Route>
          </Route>

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
