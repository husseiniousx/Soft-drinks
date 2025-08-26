import { Link } from "react-router-dom";
import { DRINKS } from "../data/drinks";
import useCart from "../hooks/useCart";
import { useMemo } from "react";

export default function Cart() {
  const { cart, setQty, remove, clear } = useCart();

  const items = cart.map(item => {
    const d = DRINKS.find(x => x.id === item.id);
    return { ...item, drink: d, lineTotal: (d?.price || 0) * item.qty };
  });

  const subtotal = useMemo(() => items.reduce((a,x)=>a+x.lineTotal,0), [items]);
  const shipping = subtotal > 25 ? 0 : (subtotal === 0 ? 0 : 3.99);
  const total = subtotal + shipping;

  if (items.length === 0)
    return (
      <div className="text-center bg-white border rounded-xl p-10">
        <p>Your cart is empty.</p>
        <Link to="/" className="mt-3 inline-block bg-slate-900 text-white rounded px-4 py-2">Shop drinks</Link>
      </div>
    );

  return (
    <div className="grid lg:grid-cols-[2fr,1fr] gap-6">
      <div className="bg-white border rounded-xl p-4">
        <h2 className="text-xl font-bold mb-4">Your Cart</h2>
        <ul className="space-y-3">
          {items.map(({ id, qty, drink, lineTotal }) => (
            <li key={id} className="flex items-center gap-3 border rounded-lg p-3">
              <img src={drink.image} alt={drink.name} className="w-20 h-20 rounded object-cover border"/>
              <div className="flex-1">
                <p className="font-semibold">{drink.name}</p>
                <p className="text-sm text-slate-600">{drink.brand} • {drink.volumeMl}ml</p>
                <p className="text-sm font-medium mt-0.5">${drink.price.toFixed(2)} each</p>
              </div>
              <input
                type="number" min={1} value={qty}
                onChange={e=>setQty(id, Math.max(1, Number(e.target.value)||1))}
                className="w-20 border rounded px-2 py-1"
              />
              <div className="w-24 text-right font-semibold">${lineTotal.toFixed(2)}</div>
              <button onClick={()=>remove(id)} className="border rounded px-3 py-1 hover:bg-slate-50">Remove</button>
            </li>
          ))}
        </ul>
        <button onClick={clear} className="mt-4 border rounded px-4 py-2">Clear cart</button>
      </div>

      <aside className="bg-white border rounded-xl p-4 h-fit">
        <h3 className="text-lg font-bold mb-3">Summary</h3>
        <div className="flex justify-between py-1"><span>Subtotal</span><b>${subtotal.toFixed(2)}</b></div>
        <div className="flex justify-between py-1"><span>Shipping</span><b>{shipping ? `$${shipping.toFixed(2)}` : "Free"}</b></div>
        <hr className="my-2"/>
        <div className="flex justify-between py-1 text-xl"><span>Total</span><b>${total.toFixed(2)}</b></div>
        <button className="mt-4 w-full bg-yellow-400 rounded px-4 py-2 font-semibold">Checkout (demo)</button>
        <p className="text-xs text-slate-500 mt-2">Free shipping over $25.</p>
        <Link to="/" className="mt-2 inline-block text-sm text-slate-700 underline">Continue shopping</Link>
      </aside>
    </div>
  );
}
