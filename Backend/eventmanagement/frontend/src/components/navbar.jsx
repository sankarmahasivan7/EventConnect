import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">

        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">◆</span>
          EventConnect
        </Link>

        {/* Navigation */}
        <div className="navbar-links">

          <Link to="/" className="nav-link">
            Home
          </Link>

          <Link to="/dashboard" className="nav-link">
            Dashboard
          </Link>

          <Link to="/events" className="nav-link">
            Events
          </Link>

        </div>

        {/* User section */}
        <div className="navbar-user">

          {user ? (
            <>
              <div className="user-info">
                <span className="user-name">
                  Hi, {user.name}
                </span>

                <span className="user-role">
                  {user.role}
                </span>
              </div>

              <button
                className="logout-button"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-login">
                Login
              </Link>

              <Link to="/register" className="nav-register">
                Register
              </Link>
            </>
          )}

        </div>

      </div>
    </nav>
  );
}

export default Navbar;