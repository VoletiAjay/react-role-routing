import { Link, useParams } from 'react-router-dom';

export default function AdminUserDetails() {
  const { userId } = useParams();

  return (
    <section>
      <p className="eyebrow">Dynamic Route Param</p>
      <h1>User Details</h1>

      <div className="info-card">
        <p><strong>User ID from URL:</strong> {userId}</p>
        <p>
          This page reads the dynamic value using <code>useParams()</code> from React Router.
        </p>
        <Link className="button-link" to="/admin/users">Back to Users</Link>
      </div>
    </section>
  );
}
