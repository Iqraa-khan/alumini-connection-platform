import { Link } from 'react-router-dom';
import { useAuthStore } from '../stores/auth';

export function DashboardPage() {
  const { isAuthenticated, user, logout } = useAuthStore();
  return (
    <div>
      <h1>Alumni Connect</h1>
      {isAuthenticated ? (
        <div>
          <p>Welcome, {user?.name || user?.email}</p>
          <button onClick={logout}>Logout</button>
        </div>
      ) : (
        <div>
          <Link to="/login">Login</Link> | <Link to="/signup">Signup</Link>
        </div>
      )}

      <nav>
        <ul>
          <li>Users</li>
          <li>Hackathons</li>
          <li>Projects</li>
          <li>Forum</li>
          <li>Jobs</li>
          <li>Messaging</li>
          <li>Mentorship</li>
          <li>Admin</li>
        </ul>
      </nav>
    </div>
  );
}
