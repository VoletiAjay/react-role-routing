import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function MainLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <Link to="/" className="brand">RoleRouter</Link>

        <div className="topbar-actions">
          {user ? (
            <>
              <span className="user-chip">{user.name} · {user.role}</span>
              <button onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <Link className="button-link" to="/login">Login</Link>
          )}
        </div>
      </header>

      <main className="page-wrap">
        <Outlet />
      </main>
    </div>
  );
}
