import { Routes, Route, Link, NavLink } from 'react-router-dom'
import Catalog from './pages/Catalog'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'      // <-- new
import { useCart } from './context/CartContext'

export default function App() {
  const { totals } = useCart()

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: 16 }}>
      {/* Simple header */}
      <header style={{ display:'flex', gap:16, alignItems:'center', marginBottom:24 }}>
        <Link to="/" style={{ fontWeight: 700, fontSize: 20 }}>Candle Shop</Link>
        <nav style={{ display:'flex', gap:12 }}>
          <NavLink to="/" end>Catalog</NavLink>
          <NavLink to="/cart">
            Cart{totals.count ? ` (${totals.count})` : ''}
          </NavLink>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Catalog />} />
        <Route path="/product/:slug" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} /> 
      </Routes>
    </div>
  )
}