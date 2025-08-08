import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductBySlug } from "../api/mockApi";
import { useCart } from "../context/CartContext";

/** Product details page with image, variants, and add-to-cart. */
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

  if (!product) return <div>Loading…</div>;
  const activeVariant = product.variants.find((v) => v.id === variantId);
  const price = activeVariant?.price ?? product.price;
  const img =
    product.images?.[0] || "https://via.placeholder.com/800x500?text=Candle";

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
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
      <img
        src={img}
        alt={product.title}
        style={{ width: "100%", borderRadius: 8 }}
      />
      <div>
        <h2>{product.title}</h2>
        <div style={{ opacity: 0.8, marginBottom: 8 }}>
          {product.description}
        </div>

        {product.variants?.length > 0 && (
          <select
            value={variantId}
            onChange={(e) => setVariantId(e.target.value)}
            style={{ marginBottom: 8 }}
          >
            {product.variants.map((v) => (
              <option key={v.id} value={v.id}>
                {v.label}
              </option>
            ))}
          </select>
        )}

        <div style={{ fontWeight: 700, fontSize: 20, margin: "8px 0" }}>
          {price} ₪
        </div>

        <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
          <input
            type="number"
            min={1}
            value={qty}
            onChange={(e) => setQty(Number(e.target.value))}
            style={{ width: 80 }}
          />
          <button onClick={handleAdd}>Add to cart</button>
        </div>
      </div>
    </div>
  );
}
