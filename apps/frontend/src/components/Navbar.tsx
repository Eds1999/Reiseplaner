import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          ✈️ Reiseplaner
        </Link>
        <div className="navbar-right">
          {user ? (
            <>
              <span className="navbar-user">{user.name}</span>
              <button onClick={logout} className="btn btn-outline btn-sm">
                Abmelden
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline btn-sm">
                Anmelden
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                Registrieren
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
