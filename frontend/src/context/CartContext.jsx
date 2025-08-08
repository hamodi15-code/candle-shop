import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const CartContext = createContext(null)
const LS_KEY = 'candle_cart_v1'

/** Cart provider for add/update/remove items and totals. Persists to localStorage. */
export function CartProvider({ children }) {
  // Load initial items from localStorage
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem(LS_KEY)
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })

  // Persist to localStorage on change
  useEffect(() => {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(items))
    } catch {
      // ignore quota errors
    }
  }, [items])

  const addItem = (entry) => {
    setItems(prev => {
      const i = prev.findIndex(x => x.productId === entry.productId && x.variantId === entry.variantId)
      if (i >= 0) {
        const copy = [...prev]
        copy[i] = { ...copy[i], qty: copy[i].qty + entry.qty }
        return copy
      }
      return [...prev, entry]
    })
  }

  const updateQty = (productId, variantId, qty) => {
    setItems(prev => prev.map(x => (x.productId===productId && x.variantId===variantId) ? {...x, qty} : x))
  }

  const removeItem = (productId, variantId) => {
    setItems(prev => prev.filter(x => !(x.productId===productId && x.variantId===variantId)))
  }

  const clear = () => setItems([])

  const totals = useMemo(() => {
    const subtotal = items.reduce((s,x)=> s + x.price * x.qty, 0)
    return { subtotal, count: items.reduce((s,x)=> s + x.qty, 0) }
  }, [items])

  const value = { items, addItem, updateQty, removeItem, clear, totals }
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
