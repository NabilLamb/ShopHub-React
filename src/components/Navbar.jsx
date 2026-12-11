import { Link } from "react-router-dom";

export default function Navbar() {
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
              <Link to="/auth" className="nav-auth-link">
                Login
              </Link>
              <Link to="/auth" className="nav-auth-link">
                Signup
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
