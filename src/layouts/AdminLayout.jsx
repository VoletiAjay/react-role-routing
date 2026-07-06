import { NavLink, Outlet } from 'react-router-dom';

export default function AdminLayout() {
  return (
    <section className="dashboard-layout">
      <aside className="sidebar admin-sidebar">
        <h2>Admin Panel</h2>
        <NavLink to="dashboard">Dashboard</NavLink>
        <NavLink to="users">Users</NavLink>
        <NavLink to="settings">Settings</NavLink>
      </aside>

      <div className="dashboard-content">
        <Outlet />
      </div>
    </section>
  );
}
