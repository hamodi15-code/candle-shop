import { useState } from 'react'
import { useCart } from '../context/CartContext'
import { Link, useNavigate } from 'react-router-dom'

/** Simple checkout form that validates input and shows a success screen.
 *  Later we will replace the submit with a real API call.
 */
export default function Checkout() {
  const { items, totals, clear } = useCart()
  const navigate = useNavigate()

  // Basic form state
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    zip: '',
    notes: ''
  })
  const [errors, setErrors] = useState({})

  if (!items.length) {
    return (
      <div>
        <h2>Your cart is empty</h2>
        <Link to="/">Back to catalog</Link>
      </div>
    )
  }

  const onChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  // Minimal client-side validation
  const validate = () => {
    const e = {}
    if (!form.fullName.trim()) e.fullName = 'Full name is required'
    if (!/^\+?\d[\d\s\-]{6,}$/.test(form.phone)) e.phone = 'Valid phone is required'
    if (!form.address.trim()) e.address = 'Address is required'
    if (!form.city.trim()) e.city = 'City is required'
    if (!form.zip.trim()) e.zip = 'ZIP/Postal code is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    // Later: send to backend (create order → payment)
    // For now: simulate success, clear cart, navigate
    clear()
    navigate('/checkout/success', { state: { name: form.fullName } })
  }

  return (
    <div style={{ display:'grid', gridTemplateColumns:'2fr 1fr', gap:24 }}>
      {/* Form */}
      <form onSubmit={handleSubmit}>
        <h2>Checkout</h2>

        <label>Full name</label>
        <input name="fullName" value={form.fullName} onChange={onChange} />
        {errors.fullName && <div style={{ color:'crimson' }}>{errors.fullName}</div>}

        <label style={{ marginTop:8 }}>Phone</label>
        <input name="phone" value={form.phone} onChange={onChange} placeholder="+972 5X-XXXXXXX" />
        {errors.phone && <div style={{ color:'crimson' }}>{errors.phone}</div>}

        <label style={{ marginTop:8 }}>Address</label>
        <input name="address" value={form.address} onChange={onChange} />
        {errors.address && <div style={{ color:'crimson' }}>{errors.address}</div>}

        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginTop:8 }}>
          <div>
            <label>City</label>
            <input name="city" value={form.city} onChange={onChange} />
            {errors.city && <div style={{ color:'crimson' }}>{errors.city}</div>}
          </div>
          <div>
            <label>ZIP</label>
            <input name="zip" value={form.zip} onChange={onChange} />
            {errors.zip && <div style={{ color:'crimson' }}>{errors.zip}</div>}
          </div>
        </div>

        <label style={{ marginTop:8 }}>Notes</label>
        <textarea name="notes" value={form.notes} onChange={onChange} rows={3} />

        <button type="submit" style={{ marginTop:12 }}>Place Order</button>
      </form>

      {/* Summary */}
      <aside>
        <h3>Order Summary</h3>
        <div style={{ display:'grid', gap:8 }}>
          {items.map(x => (
            <div key={x.productId + x.variantId} style={{ display:'flex', justifyContent:'space-between' }}>
              <span>{x.title} × {x.qty}</span>
              <span>{x.price * x.qty} ₪</span>
            </div>
          ))}
        </div>
        <hr style={{ margin:'12px 0' }} />
        <div style={{ display:'flex', justifyContent:'space-between', fontWeight:700 }}>
          <span>Subtotal</span>
          <span>{totals.subtotal} ₪</span>
        </div>
      </aside>
    </div>
  )
}
