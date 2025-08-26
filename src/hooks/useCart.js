import { useEffect, useMemo, useState } from "react";

const KEY = "fizzmart:cart:v1";
// item: { id, qty }

export default function useCart() {
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; }
    catch { return []; }
  });

  useEffect(() => localStorage.setItem(KEY, JSON.stringify(cart)), [cart]);

  const add = (id, qty = 1) =>
    setCart(prev => {
      const i = prev.findIndex(x => x.id === id);
      if (i >= 0) { const next = prev.slice(); next[i].qty += qty; return next; }
      return [...prev, { id, qty }];
    });

  const setQty = (id, qty) =>
    setCart(prev => prev.map(x => x.id === id ? { ...x, qty } : x).filter(x => x.qty > 0));

  const remove = (id) => setCart(prev => prev.filter(x => x.id !== id));
  const clear = () => setCart([]);

  const cartCount = useMemo(() => cart.reduce((a, x) => a + x.qty, 0), [cart]);

  return { cart, add, setQty, remove, clear, cartCount };
}
