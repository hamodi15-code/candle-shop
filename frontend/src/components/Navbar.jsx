import { NavLink, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "../styles/components/Navbar.css";

/** Site-wide top navigation adapted to current project (Bootstrap only). */
export default function Navbar() {
  const { totals } = useCart(); // shows cart item count badge

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom sticky-top shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/" onClick={() => {}}>
          Candle Shop
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
          aria-controls="mainNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div id="mainNav" className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
            <li className="nav-item">
              <NavLink end to="/" className="nav-link">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/catalog" className="nav-link">
                Catalog
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/cart" className="nav-link position-relative">
                Cart
                {totals.count ? (
                  <span className="badge text-bg-primary ms-1">
                    {totals.count}
                  </span>
                ) : null}
              </NavLink>
            </li>

            {/* Auth placeholders for later */}
            <li className="nav-item d-none d-lg-block">
              <NavLink
                to="/login"
                className="btn btn-sm btn-outline-secondary ms-lg-2"
              >
                Sign in
              </NavLink>
            </li>
            <li className="nav-item d-none d-lg-block">
              <NavLink
                to="/register"
                className="btn btn-sm btn-outline-secondary ms-lg-2"
              >
                Register
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
