import { useParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';

export default function UserProfile() {
  const { userId } = useParams();
  const { user } = useAuth();

  return (
    <section>
      <p className="eyebrow">Dynamic User Profile</p>
      <h1>My Profile</h1>

      <div className="info-card">
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Role:</strong> {user.role}</p>
        <p><strong>Route User ID:</strong> {userId}</p>
      </div>
    </section>
  );
}
