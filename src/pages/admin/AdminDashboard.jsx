import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';

export default function AdminDashboard() {
  const { user } = useAuth();

  return (
    <section>
      <p className="eyebrow">Admin Route</p>
      <h1>Welcome, {user.name}</h1>
      <p className="muted">
        This page is protected. Only users with the admin role can open it.
      </p>

      <div className="card-grid">
        <article className="stat-card">
          <span>Total Users</span>
          <strong>24</strong>
        </article>
        <article className="stat-card">
          <span>Active Sessions</span>
          <strong>08</strong>
        </article>
        <article className="stat-card">
          <span>Pending Reviews</span>
          <strong>03</strong>
        </article>
      </div>

      <div className="info-card">
        <h2>Use Case</h2>
        <p>
          Admin can view dashboard metrics, check users, open dynamic user detail pages,
          and update settings using nested routing.
        </p>
        <Link className="button-link" to="/admin/users">Go to Users</Link>
      </div>
    </section>
  );
}
