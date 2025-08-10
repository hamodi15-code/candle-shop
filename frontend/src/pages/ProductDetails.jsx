import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductBySlug } from "../api/mockApi";
import { useCart } from "../context/CartContext";
import "../styles/pages/ProductDetails.css";
/** Product details with responsive layout, Bootstrap form controls, and external SCSS. */
export default function ProductDetails() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [variantId, setVariantId] = useState("");
  const [qty, setQty] = useState(1);
  const { addItem } = useCart();

  useEffect(() => {
    getProductBySlug(slug).then((p) => {
      setProduct(p);
      setVariantId(p.variants?.[0]?.id || "");
    });
  }, [slug]);

  if (!product) return <div className="text-center py-5">Loading…</div>;

  const activeVariant = product.variants?.find((v) => v.id === variantId);
  const price = activeVariant?.price ?? product.price;
  const img = product.images?.[0] || "https://placehold.co/800x500?text=Candle";

  const handleAdd = () => {
    addItem({
      productId: product.id,
      variantId,
      title: product.title,
      variantLabel: activeVariant?.label || "Default",
      price,
      qty,
      image: img,
    });
    alert("Added to cart");
  };

  return (
    <div className="product-page">
      <div className="row g-4">
        {/* Image */}
        <div className="col-12 col-md-6">
          <div className="ratio ratio-4x3 rounded overflow-hidden border product-hero">
            <img className="object-fit-cover" src={img} alt={product.title} />
          </div>
        </div>

        {/* Details */}
        <div className="col-12 col-md-6">
          <h2 className="mb-1">{product.title}</h2>
          <p className="text-muted">{product.description}</p>

          {product.variants?.length > 0 && (
            <div className="mb-3">
              <label className="form-label">Variant</label>
              <select
                className="form-select"
                value={variantId}
                onChange={(e) => setVariantId(e.target.value)}
              >
                {product.variants.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.label}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="h5 fw-bold mb-3">{price} ₪</div>

          <div className="d-flex align-items-center gap-2 mb-3">
            <input
              type="number"
              min={1}
              className="form-control qty-input"
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
            />
            <button className="btn btn-primary" onClick={handleAdd}>
              Add to cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
