import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';

export default function UserHome() {
  const { user } = useAuth();

  return (
    <section>
      <p className="eyebrow">User Route</p>
      <h1>Hello, {user.name}</h1>
      <p className="muted">
        This page is protected. Only normal users can open this user area.
      </p>

      <div className="info-card">
        <h2>User Home Page</h2>
        <p>
          User can access their home page and profile. Admin-only routes are blocked.
        </p>
        <Link className="button-link" to={`/user/profile/${user.id}`}>Open My Profile</Link>
      </div>
    </section>
  );
}
