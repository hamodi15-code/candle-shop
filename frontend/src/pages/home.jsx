import { Link } from "react-router-dom";
import "../styles/pages/Home.css";

/** Landing page for the shop. Keep it lightweight; wire auth later. */
export default function Home() {
  return (
    <div className="home-page">
      {/* Hero */}
      <section className="hero py-5">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-12 col-lg-6">
              <h1 className="display-5 fw-bold mb-2">
                Handmade Candles, Made with Love
              </h1>
              <p className="lead text-muted mb-4">
                Discover scented, decorative, and personalized candles crafted
                by hand.
              </p>
              <div className="d-flex gap-2">
                <Link to="/catalog" className="btn btn-primary btn-lg">
                  Shop now
                </Link>
                <Link
                  to="/register"
                  className="btn btn-outline-secondary btn-lg"
                >
                  Create account
                </Link>
              </div>
            </div>
            <div className="col-12 col-lg-6">
              <div className="ratio ratio-4x3 hero-media rounded">
                <img
                  className="object-fit-cover rounded"
                  src="https://placehold.co/1000x750?text=Handmade+Candles"
                  alt="Handmade candles"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features strip */}
      <section className="py-4 bg-white border-top border-bottom">
        <div className="container">
          <div className="row row-cols-1 row-cols-md-3 g-3">
            <div className="col">
              <div className="feature-card d-flex align-items-center gap-3 p-3 rounded">
                <i className="bi bi-box-seam fs-3"></i>
                <div>
                  <div className="fw-semibold">Free delivery over 200₪</div>
                  <div className="text-muted small">
                    Across Israel, 2–5 business days
                  </div>
                </div>
              </div>
            </div>
            <div className="col">
              <div className="feature-card d-flex align-items-center gap-3 p-3 rounded">
                <i className="bi bi-heart fs-3"></i>
                <div>
                  <div className="fw-semibold">Handmade & local</div>
                  <div className="text-muted small">
                    Crafted fresh for each order
                  </div>
                </div>
              </div>
            </div>
            <div className="col">
              <div className="feature-card d-flex align-items-center gap-3 p-3 rounded">
                <i className="bi bi-shield-check fs-3"></i>
                <div>
                  <div className="fw-semibold">Secure payments</div>
                  <div className="text-muted small">Credit card & receipts</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
