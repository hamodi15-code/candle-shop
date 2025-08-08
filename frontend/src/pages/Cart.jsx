import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

/** Cart page with line items and totals. */
export default function Cart() {
  const { items, updateQty, removeItem, totals } = useCart();

  if (!items.length) {
    return (
      <div>
        <h2>Your cart is empty</h2>
        <Link to="/">Go to catalog</Link>
      </div>
    );
  }

  return (
    <div>
      <h2>Cart</h2>
      <div style={{ display: "grid", gap: 12 }}>
        {items.map((x) => (
          <div
            key={x.productId + x.variantId}
            style={{
              display: "grid",
              gridTemplateColumns: "80px 1fr 160px 100px 80px",
              gap: 12,
              alignItems: "center",
              borderBottom: "1px solid #eee",
              paddingBottom: 8,
            }}
          >
            <img
              src={x.image}
              alt={x.title}
              style={{
                width: 80,
                height: 80,
                objectFit: "cover",
                borderRadius: 6,
              }}
            />
            <div>
              <div style={{ fontWeight: 600 }}>{x.title}</div>
              <div style={{ opacity: 0.7, fontSize: 13 }}>{x.variantLabel}</div>
            </div>
            <div>{x.price} ₪</div>
            <input
              type="number"
              min={1}
              value={x.qty}
              onChange={(e) =>
                updateQty(x.productId, x.variantId, Number(e.target.value))
              }
            />
            <button onClick={() => removeItem(x.productId, x.variantId)}>
              Remove
            </button>
          </div>
        ))}
      </div>

      <div style={{ textAlign: "right", marginTop: 16, fontWeight: 700 }}>
        Subtotal: {totals.subtotal} ₪
      </div>

      <div style={{ textAlign: "right", marginTop: 12 }}>
        <Link to="/">Continue shopping</Link>
        {/* Checkout page will be added next */}
      </div>
    </div>
  );
}
