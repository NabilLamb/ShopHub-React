import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  return (
    <div className="nav">
      <div className="nav-container">
        <Link to="/" className="logo">
          ShopHub
        </Link>
        <div className="nav-links">
          <Link to="/" className="nav-link">
            Home
          </Link>
          <Link to="/checkout" className="nav-link">
            Cart
          </Link>
          <div className="nav-auth">
            <div className="nav-auth-links">
              {!user ? (
                <>
                  <Link to="/auth?mode=login" className="nav-auth-link">
                    Login
                  </Link>
                  <Link to="/auth?mode=signup" className="nav-auth-link">
                    Signup
                  </Link>{" "}
                </>
              ) : (
                <div className="nav-user">
                  <span className="nav-greeting">Hello, {user.username}</span>
                  <button className="nav-auth-link" onClick={logout}>Logout</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
