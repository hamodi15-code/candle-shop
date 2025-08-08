import { Link } from "react-router-dom";

/** Simple product card for catalog grid. */
export default function ProductCard({ product }) {
  const img =
    product.images?.[0] || "https://via.placeholder.com/400x300?text=Candle";
  return (
    <div
      style={{ border: "1px solid #eee", borderRadius: 8, overflow: "hidden" }}
    >
      <Link to={`/product/${product.slug}`}>
        <img
          src={img}
          alt={product.title}
          style={{ width: "100%", height: 200, objectFit: "cover" }}
        />
      </Link>
      <div style={{ padding: 12 }}>
        <div style={{ fontWeight: 600 }}>{product.title}</div>
        <div style={{ opacity: 0.8, margin: "6px 0" }}>
          {product.description}
        </div>
        <div style={{ fontWeight: 700 }}>{product.price} ₪</div>
        <Link
          to={`/product/${product.slug}`}
          style={{ display: "inline-block", marginTop: 8 }}
        >
          View
        </Link>
      </div>
    </div>
  );
}
