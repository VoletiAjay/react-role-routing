import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function UserLayout() {
  const { user } = useAuth();

  return (
    <section className="dashboard-layout">
      <aside className="sidebar user-sidebar">
        <h2>User Area</h2>
        <NavLink to="home">Home</NavLink>
        <NavLink to={`profile/${user?.id}`}>My Profile</NavLink>
      </aside>

      <div className="dashboard-content">
        <Outlet />
      </div>
    </section>
  );
}
