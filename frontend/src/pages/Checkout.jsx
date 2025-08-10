import { useState } from "react";
import { useCart } from "../context/CartContext";
import { Link, useNavigate } from "react-router-dom";
import "../styles/pages/Checkout.css";

/** Checkout page with Bootstrap layout and external SCSS (no inline styles). */
export default function Checkout() {
  const { items, totals, clear } = useCart();
  const navigate = useNavigate();

  // Basic form state
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    zip: "",
    notes: "",
  });
  const [errors, setErrors] = useState({});

  if (!items.length) {
    return (
      <div className="text-center py-5">
        <h2>Your cart is empty</h2>
        <Link to="/" className="btn btn-outline-primary mt-2">
          Back to catalog
        </Link>
      </div>
    );
  }

  const onChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // Minimal client-side validation
  const validate = () => {
    const e = {};
    if (!form.fullName.trim()) e.fullName = "Full name is required";
    if (!/^\+?\d[\d\s\-]{6,}$/.test(form.phone))
      e.phone = "Valid phone is required";
    if (!form.address.trim()) e.address = "Address is required";
    if (!form.city.trim()) e.city = "City is required";
    if (!form.zip.trim()) e.zip = "ZIP/Postal code is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (evt) => {
    evt.preventDefault();
    if (!validate()) return;

    // Later: send to backend (create order → payment)
    // For now: simulate success, clear cart, navigate
    clear();
    navigate("/checkout/success", { state: { name: form.fullName } });
  };

  return (
    <div className="checkout-page">
      <div className="row g-4">
        {/* Form */}
        <div className="col-12 col-lg-8">
          <form className="card" onSubmit={handleSubmit}>
            <div className="card-body">
              <h2 className="h4 mb-3">Checkout</h2>

              <div className="mb-3">
                <label className="form-label">Full name</label>
                <input
                  className={`form-control ${
                    errors.fullName ? "is-invalid" : ""
                  }`}
                  name="fullName"
                  value={form.fullName}
                  onChange={onChange}
                />
                {errors.fullName && (
                  <div className="invalid-feedback">{errors.fullName}</div>
                )}
              </div>

              <div className="mb-3">
                <label className="form-label">Phone</label>
                <input
                  className={`form-control ${errors.phone ? "is-invalid" : ""}`}
                  name="phone"
                  placeholder="+972 5X-XXXXXXX"
                  value={form.phone}
                  onChange={onChange}
                />
                {errors.phone && (
                  <div className="invalid-feedback">{errors.phone}</div>
                )}
              </div>

              <div className="mb-3">
                <label className="form-label">Address</label>
                <input
                  className={`form-control ${
                    errors.address ? "is-invalid" : ""
                  }`}
                  name="address"
                  value={form.address}
                  onChange={onChange}
                />
                {errors.address && (
                  <div className="invalid-feedback">{errors.address}</div>
                )}
              </div>

              <div className="row g-3">
                <div className="col-12 col-md-6">
                  <label className="form-label">City</label>
                  <input
                    className={`form-control ${
                      errors.city ? "is-invalid" : ""
                    }`}
                    name="city"
                    value={form.city}
                    onChange={onChange}
                  />
                  {errors.city && (
                    <div className="invalid-feedback">{errors.city}</div>
                  )}
                </div>
                <div className="col-12 col-md-6">
                  <label className="form-label">ZIP</label>
                  <input
                    className={`form-control ${errors.zip ? "is-invalid" : ""}`}
                    name="zip"
                    value={form.zip}
                    onChange={onChange}
                  />
                  {errors.zip && (
                    <div className="invalid-feedback">{errors.zip}</div>
                  )}
                </div>
              </div>

              <div className="mt-3">
                <label className="form-label">Notes</label>
                <textarea
                  className="form-control"
                  name="notes"
                  rows={3}
                  value={form.notes}
                  onChange={onChange}
                />
              </div>

              <button type="submit" className="btn btn-primary mt-3">
                Place Order
              </button>
            </div>
          </form>
        </div>

        {/* Summary */}
        <div className="col-12 col-lg-4">
          <aside className="card">
            <div className="card-body">
              <h3 className="h5">Order Summary</h3>
              <div className="checkout-summary-list">
                {items.map((x) => (
                  <div
                    key={x.productId + x.variantId}
                    className="d-flex justify-content-between"
                  >
                    <span>
                      {x.title} × {x.qty}
                    </span>
                    <span>{x.price * x.qty} ₪</span>
                  </div>
                ))}
              </div>
              <hr />
              <div className="d-flex justify-content-between fw-semibold">
                <span>Subtotal</span>
                <span>{totals.subtotal} ₪</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
