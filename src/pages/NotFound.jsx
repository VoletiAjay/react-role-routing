import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="center-page">
      <h1>404</h1>
      <p className="muted">Page not found.</p>
      <Link className="button-link" to="/login">Go to Login</Link>
    </section>
  );
}
