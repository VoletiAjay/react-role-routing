import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';

function getHomePath(role) {
  return role === 'admin' ? '/admin/dashboard' : '/user/home';
}

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, user } = useAuth();

  const [role, setRole] = useState('admin');
  const [email, setEmail] = useState('admin@example.com');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      navigate(getHomePath(user.role), { replace: true });
    }
  }, [navigate, user]);

  const handleRoleChange = (selectedRole) => {
    setRole(selectedRole);
    setError('');

    if (selectedRole === 'admin') {
      setEmail('admin@example.com');
      setPassword('admin123');
    } else {
      setEmail('user@example.com');
      setPassword('user123');
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');

    const result = login({ email, password, role });

    if (!result.ok) {
      setError(result.message);
      return;
    }

    const redirectPath = location.state?.from || getHomePath(result.user.role);
    navigate(redirectPath, { replace: true });
  };

  return (
    <section className="login-page">
      <div className="login-card">
        <p className="eyebrow">React Router Role Login</p>
        <h1>Login as Admin or User</h1>
        <p className="muted">Choose a role. Successful login uses programmatic routing.</p>

        <div className="role-tabs">
          <button
            type="button"
            className={role === 'admin' ? 'active' : ''}
            onClick={() => handleRoleChange('admin')}
          >
            Admin Login
          </button>
          <button
            type="button"
            className={role === 'user' ? 'active' : ''}
            onClick={() => handleRoleChange('user')}
          >
            User Login
          </button>
        </div>

        <form onSubmit={handleSubmit} className="form-stack">
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter email"
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter password"
              required
            />
          </label>

          {error && <p className="error-box">{error}</p>}

          <button className="primary-btn" type="submit">
            Login as {role}
          </button>
        </form>

        <div className="demo-box">
          <strong>Demo Accounts</strong>
          <p>Admin: admin@example.com / admin123</p>
          <p>User: user@example.com / user123</p>
        </div>
      </div>
    </section>
  );
}
