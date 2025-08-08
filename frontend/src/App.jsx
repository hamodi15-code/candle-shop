import { Routes, Route, Link, NavLink } from "react-router-dom";
import Catalog from "./pages/Catalog";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import { useCart } from "./context/CartContext";

export default function App() {
  const { totals } = useCart();

  return (
    <div className="site-wrapper">
      {/* Top navbar */}
      <nav className="navbar navbar-expand-lg bg-white border-bottom sticky-top">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/">
            Candle Shop
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div id="mainNav" className="collapse navbar-collapse">
            <ul className="navbar-nav ms-auto gap-2">
              <li className="nav-item">
                <NavLink className="nav-link" to="/" end>
                  Catalog
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link position-relative" to="/cart">
                  Cart
                  {totals.count ? (
                    <span className="badge text-bg-primary ms-1">
                      {totals.count}
                    </span>
                  ) : null}
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Page container */}
      <main className="container py-4">
        <Routes>
          <Route path="/" element={<Catalog />} />
          <Route path="/product/:slug" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </main>

      <footer className="site-footer border-top py-4 mt-auto">
        <div className="container text-center text-muted small">
          © {new Date().getFullYear()} Candle Shop
        </div>
      </footer>
    </div>
  );
}
