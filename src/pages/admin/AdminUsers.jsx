import { Link } from 'react-router-dom';

const users = [
  { id: 'user-101', name: 'Normal User', email: 'user@example.com', status: 'Active' },
  { id: 'user-102', name: 'Ravi Kumar', email: 'ravi@example.com', status: 'Offline' },
  { id: 'user-103', name: 'Sneha Reddy', email: 'sneha@example.com', status: 'Active' },
];

export default function AdminUsers() {
  return (
    <section>
      <p className="eyebrow">Nested + Dynamic Routing</p>
      <h1>Users</h1>
      <p className="muted">Click View Details to open /admin/users/:userId.</p>

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.email}</td>
                <td>{item.status}</td>
                <td>
                  <Link to={`/admin/users/${item.id}`}>View Details</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
