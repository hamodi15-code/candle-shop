import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import "../styles/pages/Cart.css";

/** Cart page using Bootstrap table and external SCSS (no inline styles). */
export default function Cart() {
  const { items, updateQty, removeItem, totals } = useCart();

  if (!items.length) {
    return (
      <div className="text-center py-5">
        <h2>Your cart is empty</h2>
        <Link to="/Catalog" className="btn btn-outline-primary mt-2">
          Go to catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h2 className="mb-3">Cart</h2>

      <div className="table-responsive">
        <table className="table align-middle">
          <thead>
            <tr>
              <th className="col-img">Image</th>
              <th>Product</th>
              <th className="col-price">Price</th>
              <th className="col-qty">Qty</th>
              <th className="col-total">Total</th>
              <th className="col-actions"></th>
            </tr>
          </thead>
          <tbody>
            {items.map((x) => (
              <tr key={x.productId + x.variantId}>
                <td>
                  <img src={x.image} alt={x.title} className="cart-img" />
                </td>
                <td>
                  <div className="fw-semibold">{x.title}</div>
                  <div className="text-muted small">{x.variantLabel}</div>
                </td>
                <td>{x.price} ₪</td>
                <td>
                  <input
                    type="number"
                    min={1}
                    className="form-control cart-qty"
                    value={x.qty}
                    onChange={(e) =>
                      updateQty(
                        x.productId,
                        x.variantId,
                        Number(e.target.value)
                      )
                    }
                  />
                </td>
                <td className="fw-semibold">{x.price * x.qty} ₪</td>
                <td>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => removeItem(x.productId, x.variantId)}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="d-flex flex-column flex-md-row gap-2 justify-content-between align-items-md-center mt-3">
        <Link to="/" className="btn btn-outline-secondary">
          Continue shopping
        </Link>
        <div className="h5 mb-0">Subtotal: {totals.subtotal} ₪</div>
        <Link to="/checkout" className="btn btn-primary">
          Checkout
        </Link>
      </div>
    </div>
  );
}
