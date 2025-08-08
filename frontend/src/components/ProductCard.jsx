import { Link } from "react-router-dom";

/** Product card for the catalog grid (Bootstrap + external SCSS). */
export default function ProductCard({ product }) {
  const img =
    product.images?.[0] || "https://placehold.co/400x300?text=Candle";

  return (
    <div className="card h-100 shadow-sm product-card">
      <Link to={`/product/${product.slug}`} className="ratio ratio-4x3">
        <img
          src={img}
          alt={product.title}
          className="card-img-top object-fit-cover"
        />
      </Link>

      <div className="card-body d-flex flex-column">
        <h6 className="card-title mb-1">{product.title}</h6>

        <p className="card-text text-muted small flex-grow-1 line-clamp-2">
          {product.description}
        </p>

        <div className="d-flex justify-content-between align-items-center">
          <span className="fw-semibold">{product.price} ₪</span>
          <Link to={`/product/${product.slug}`} className="btn btn-sm btn-outline-primary">
            View
          </Link>
        </div>
      </div>
    </div>
  );
}
