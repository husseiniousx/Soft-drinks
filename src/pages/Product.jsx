import { useParams, Link } from "react-router-dom";
import { DRINKS } from "../data/drinks";
import useCart from "../hooks/useCart";
import { useState } from "react";

export default function Product() {
  const { id } = useParams();
  const drink = DRINKS.find(d => d.id === id);
  const { add } = useCart();
  const [qty, setQty] = useState(1);

  if (!drink) return <p>Not found.</p>;

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <img src={drink.image} alt={drink.name} className="w-full rounded-2xl border bg-white"/>
      <div>
        <Link to="/" className="text-sm text-slate-600">&larr; Back to shop</Link>
        <h1 className="text-3xl font-bold mt-2">{drink.name}</h1>
        <p className="text-slate-600">{drink.brand} • {drink.category} • {drink.volumeMl}ml</p>
        <p className="mt-2">{drink.sugarFree ? "Sugar-free formula." : "Original recipe with sugar."}</p>
        <p className="text-3xl font-extrabold mt-4">${drink.price.toFixed(2)}</p>

        <div className="flex items-center gap-3 mt-4">
          <input
            type="number" min={1} value={qty}
            onChange={e=>setQty(Math.max(1, Number(e.target.value)||1))}
            className="w-20 border rounded px-3 py-2"
          />
          <button onClick={()=>add(drink.id, qty)} className="bg-slate-900 text-white rounded px-5 py-2">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
